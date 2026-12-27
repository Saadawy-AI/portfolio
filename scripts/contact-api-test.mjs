import assert from "node:assert/strict";
import handler from "../api/contact.js";

function responseMock() {
  return {
    statusCode: null,
    headers: {},
    payload: null,
    setHeader(name, value) {
      this.headers[name] = value;
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    },
  };
}

async function invoke(method, body, headers = {}) {
  const req = { method, body, headers };
  const res = responseMock();
  await handler(req, res);
  return res;
}

const originalEnv = {
  key: process.env.RESEND_API_KEY,
  to: process.env.CONTACT_TO_EMAIL,
  from: process.env.CONTACT_FROM_EMAIL,
  redisUrl: process.env.UPSTASH_REDIS_REST_URL,
  redisToken: process.env.UPSTASH_REDIS_REST_TOKEN,
  allowedOrigins: process.env.CONTACT_ALLOWED_ORIGINS,
};
const originalFetch = globalThis.fetch;

try {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.CONTACT_ALLOWED_ORIGINS;

  const blockedOrigin = await invoke("POST", {
    name: "Test User",
    email: "test@example.com",
    message: "Cross-origin submission",
  }, { origin: "https://attacker.example" });
  assert.equal(blockedOrigin.statusCode, 403);

  process.env.CONTACT_ALLOWED_ORIGINS = "https://preview.example";
  const configuredOrigin = await invoke("POST", {}, { origin: "https://preview.example" });
  assert.equal(configuredOrigin.statusCode, 400, "A configured preview origin should pass the origin gate and reach payload validation.");
  delete process.env.CONTACT_ALLOWED_ORIGINS;

  const method = await invoke("GET");
  assert.equal(method.statusCode, 405);
  assert.equal(method.headers.Allow, "POST");

  const invalid = await invoke("POST", {
    name: "Test User",
    email: "not-an-email",
    message: "Hello",
  });
  assert.equal(invalid.statusCode, 400);

  const honeypot = await invoke("POST", {
    name: "Bot",
    email: "bot@example.com",
    message: "Spam",
    company: "filled-by-bot",
  });
  assert.equal(honeypot.statusCode, 200);
  assert.deepEqual(honeypot.payload, { ok: true });

  const unconfigured = await invoke("POST", {
    name: "Test User",
    email: "test@example.com",
    message: "A genuine enquiry",
  });
  assert.equal(unconfigured.statusCode, 503);

  process.env.RESEND_API_KEY = "test-key-not-a-real-secret";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  process.env.CONTACT_FROM_EMAIL = "Portfolio <portfolio@example.com>";

  // A partial Upstash configuration must fail closed rather than bypass rate limiting.
  process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  const partialRateLimitConfig = await invoke("POST", {
    name: "Test User",
    email: "test@example.com",
    message: "A genuine enquiry",
  });
  assert.equal(partialRateLimitConfig.statusCode, 503);
  delete process.env.UPSTASH_REDIS_REST_URL;

  let sentPayload;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Authorization, "Bearer test-key-not-a-real-secret");
    sentPayload = JSON.parse(options.body);
    return { ok: true, status: 200 };
  };

  const sent = await invoke("POST", {
    name: "Test User",
    email: "test@example.com",
    message: "A genuine enquiry",
    company: "",
  }, { origin: "https://saadawy-portfolio.vercel.app" });
  assert.equal(sent.statusCode, 200);
  assert.deepEqual(sent.payload, { ok: true });
  assert.equal(sentPayload.to[0], "owner@example.com");
  assert.equal(sentPayload.reply_to, "test@example.com");
  assert.match(sentPayload.subject, /Test User/);

  globalThis.fetch = async () => ({ ok: false, status: 429 });
  const rejected = await invoke("POST", {
    name: "Test User",
    email: "test@example.com",
    message: "A genuine enquiry",
  });
  assert.equal(rejected.statusCode, 502);

  // Shared Upstash rate limit: five requests pass; the sixth is rejected before email delivery.
  process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test-upstash-token";
  let rateCount = 0;
  let resendCount = 0;
  globalThis.fetch = async (url, options) => {
    if (url === "https://example.upstash.io/pipeline") {
      assert.equal(options.headers.Authorization, "Bearer test-upstash-token");
      rateCount += 1;
      return {
        ok: true,
        json: async () => [{ result: [rateCount, 600000 - rateCount] }],
      };
    }
    if (url === "https://api.resend.com/emails") {
      resendCount += 1;
      return { ok: true, status: 200 };
    }
    throw new Error("Unexpected URL in rate-limit test.");
  };

  for (let index = 0; index < 5; index += 1) {
    const allowed = await invoke("POST", {
      name: "Rate Test",
      email: "test@example.com",
      message: "Rate limit test",
    });
    assert.equal(allowed.statusCode, 200);
  }
  const limited = await invoke("POST", {
    name: "Rate Test",
    email: "test@example.com",
    message: "Rate limit test",
  });
  assert.equal(limited.statusCode, 429);
  assert.equal(limited.headers["Retry-After"], "600");
  assert.equal(resendCount, 5);

  console.log("Contact API tests passed: method, validation, honeypot, configuration, partial rate-limit configuration, delivery, provider failure, and shared rate limiting.");
} finally {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries({
    RESEND_API_KEY: originalEnv.key,
    CONTACT_TO_EMAIL: originalEnv.to,
    CONTACT_FROM_EMAIL: originalEnv.from,
    UPSTASH_REDIS_REST_URL: originalEnv.redisUrl,
    UPSTASH_REDIS_REST_TOKEN: originalEnv.redisToken,
    CONTACT_ALLOWED_ORIGINS: originalEnv.allowedOrigins,
  })) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}
