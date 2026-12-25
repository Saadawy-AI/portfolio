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

async function invoke(method, body) {
  const req = { method, body };
  const res = responseMock();
  await handler(req, res);
  return res;
}

const originalEnv = {
  key: process.env.RESEND_API_KEY,
  to: process.env.CONTACT_TO_EMAIL,
  from: process.env.CONTACT_FROM_EMAIL,
};
const originalFetch = globalThis.fetch;

try {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;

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
  });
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

  console.log("Contact API tests passed: method, validation, honeypot, configuration, delivery, and provider failure.");
} finally {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries({
    RESEND_API_KEY: originalEnv.key,
    CONTACT_TO_EMAIL: originalEnv.to,
    CONTACT_FROM_EMAIL: originalEnv.from,
  })) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}
