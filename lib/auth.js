// Minimal, dependency-free admin session auth. No database, no external
// auth provider — a signed, expiring cookie is enough for a single-admin
// content backend. Server-only (Node's crypto); used from route handlers
// and server components, never from "use client" files.
const crypto = require("crypto");

const COOKIE_NAME = "electroz_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret) return secret;
  // Fine for local dev so the feature works out of the box; production
  // deployments should set a real ADMIN_SESSION_SECRET so sessions can't be
  // forged by anyone who reads this source file.
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[auth] ADMIN_SESSION_SECRET is not set — using an insecure fallback. Set a real secret in your environment before going live."
    );
  }
  return "dev-insecure-secret-change-me";
}

function sign(payloadB64) {
  return crypto.createHmac("sha256", getSecret()).update(payloadB64).digest("base64url");
}

function createSessionToken() {
  const payload = { exp: Date.now() + SESSION_TTL_MS };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(payloadB64);
  return `${payloadB64}.${signature}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payloadB64, signature] = token.split(".");
  const expected = sign(payloadB64);
  const a = Buffer.from(signature || "");
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    return typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function checkPassword(candidate) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { ok: false, reason: "not_configured" };
  const a = Buffer.from(String(candidate || ""));
  const b = Buffer.from(expected);
  // Pad to equal length before comparing so timingSafeEqual doesn't throw on
  // a length mismatch (which would itself leak the expected length via the
  // exception path if not handled).
  const len = Math.max(a.length, b.length, 1);
  const aPad = Buffer.concat([a], len);
  const bPad = Buffer.concat([b], len);
  const match = crypto.timingSafeEqual(aPad, bPad) && a.length === b.length;
  return { ok: match };
}

module.exports = {
  COOKIE_NAME,
  SESSION_TTL_MS,
  createSessionToken,
  verifySessionToken,
  checkPassword,
};
