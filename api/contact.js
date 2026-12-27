import process from "node:process";
import { createHash } from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("PEXPIRE", KEYS[1], ARGV[1])
end
local ttl = redis.call("PTTL", KEYS[1])
return {current, ttl}
`;

function isAllowedContactOrigin(req) {
  const origin = req.headers?.origin;
  if (origin === undefined || origin === null || origin === "") return true;
  if (typeof origin !== "string") return false;

  const configuredOrigins = (process.env.CONTACT_ALLOWED_ORIGINS || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const allowedOrigins = configuredOrigins.length
    ? configuredOrigins
    : ["https://saadawy-portfolio.vercel.app"];

  return allowedOrigins.includes(origin);
}

async function enforceRateLimit(req) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Rate limiting is explicitly disabled only when neither credential is configured.
  if (!redisUrl && !redisToken) return { configured: false, limited: false };
  if (!redisUrl || !redisToken) {
    throw new Error("Both Upstash Redis REST credentials must be configured.");
  }

  let endpoint;
  try {
    endpoint = new URL(redisUrl);
  } catch {
    throw new Error("Invalid Upstash Redis REST URL.");
  }
  if (endpoint.protocol !== "https:") {
    throw new Error("Upstash Redis REST URL must use HTTPS.");
  }

  const forwardedFor = req.headers?.["x-forwarded-for"];
  const rawIp = typeof forwardedFor === "string"
    ? forwardedFor.split(",")[0].trim()
    : "";
  const identity = rawIp || "unknown";
  const digest = createHash("sha256").update(identity).digest("hex");
  const key = `portfolio:contact:rate:${digest}`;

  const response = await fetch(`${endpoint.origin}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([[
      "EVAL",
      RATE_LIMIT_SCRIPT,
      "1",
      key,
      String(RATE_LIMIT_WINDOW_MS),
    ]]),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) throw new Error("Rate-limit service request failed.");
  const payload = await response.json();
  const result = payload?.[0]?.result;
  if (!Array.isArray(result) || !Number.isFinite(Number(result[0]))) {
    throw new Error("Rate-limit service returned an invalid response.");
  }

  return {
    configured: true,
    limited: Number(result[0]) > RATE_LIMIT_MAX,
    retryAfter: Math.max(1, Math.ceil(Number(result[1]) / 1000)),
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!isAllowedContactOrigin(req)) {
    return res.status(403).json({ error: "Requests from this origin are not allowed." });
  }

  const { name, email, message, company } = req.body || {};

  // Quietly accept honeypot submissions without sending email.
  if (typeof company === "string" && company.trim()) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (!cleanName || cleanName.length > 100 || !cleanEmail || cleanEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      !cleanMessage || cleanMessage.length > 5000) {
    return res.status(400).json({ error: "Please check the name, email, and message fields." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return res.status(503).json({ error: "Contact email service is not configured." });
  }

  try {
    const rateLimit = await enforceRateLimit(req);
    if (rateLimit.limited) {
      res.setHeader("Retry-After", String(rateLimit.retryAfter));
      return res.status(429).json({ error: "Too many messages. Please try again later." });
    }
  } catch {
    // Fail closed when rate limiting has been configured but its service is unavailable.
    if (process.env.UPSTASH_REDIS_REST_URL || process.env.UPSTASH_REDIS_REST_TOKEN) {
      return res.status(503).json({ error: "The contact service is temporarily unavailable." });
    }
  }

  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: cleanEmail,
        subject: `Portfolio enquiry from ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: "The email provider could not accept your message. Please try again later." });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "The email service is temporarily unavailable." });
  }
}
