import nodemailer from "nodemailer";
import { Resend } from "resend";
import { getContent } from "../../../lib/content";
import { addEnquiry } from "../../../lib/enquiries";

// Where every submitted brief is delivered. Can be overridden via env
// without touching code (e.g. to route to a shared inbox during testing).
const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "electrozevents@gmail.com";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   Mail channel abstraction — tries providers in order of preference and
   returns a single `sendMail({ from, to, replyTo, subject, text, html })`
   function, or null if nothing is configured.
   ========================================================================== */

function buildResendSender() {
  if (!process.env.RESEND_API_KEY) return null;
  const resend = new Resend(process.env.RESEND_API_KEY);
  return async ({ from, to, replyTo, subject, text, html }) => {
    const { error } = await resend.emails.send({
      from,
      to,
      reply_to: replyTo,
      subject,
      text,
      html,
    });
    if (error) throw new Error(error.message || "Resend API error");
  };
}

function buildNodemailerSender() {
  let transport = null;

  // Any standard SMTP provider (SendGrid, Mailgun, Zoho, your host's SMTP,
  // etc.) configured via generic SMTP_* env vars.
  if (process.env.SMTP_HOST) {
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
  } else if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    // Fallback: send straight from a Gmail account using an App Password.
    // https://myaccount.google.com/apppasswords
    transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER.trim(),
        // Google displays App Passwords as four space-separated groups for
        // readability, but the actual credential is the 16 characters with
        // no spaces — strip whitespace in case it was pasted verbatim.
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, ""),
      },
    });
  }

  if (!transport) return null;
  return ({ from, to, replyTo, subject, text, html }) =>
    transport.sendMail({ from, to, replyTo, subject, text, html });
}

function buildMailSender() {
  // Resend (or another HTTP-API provider) takes priority — no SMTP/2FA
  // friction, and it's what a contact form should run on in production.
  return buildResendSender() || buildNodemailerSender();
}

function defaultFromAddress() {
  return (
    process.env.MAIL_FROM ||
    process.env.RESEND_FROM ||
    process.env.GMAIL_USER ||
    process.env.SMTP_USER ||
    "onboarding@resend.dev"
  );
}

export async function POST(request) {
  const { settings } = getContent();
  const PHONE = settings.phone;
  const EMAIL = settings.email;
  const SITE_FULL = settings.siteFull;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const {
    name = "",
    company = "",
    email = "",
    phone = "",
    eventType = "",
    eventDate = "",
    location = "",
    guests = "",
    budget = "",
    details = "",
    website = "", // honeypot
  } = body || {};

  // Honeypot tripped — pretend success so bots don't learn anything.
  if (website) {
    return Response.json({ ok: true });
  }

  if (!name.trim() || !email.trim() || !phone.trim() || !eventType.trim()) {
    return Response.json(
      { ok: false, error: "Please fill in your name, email, phone and event type." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  // Save to the admin dashboard — this is the durable, primary record of the
  // enquiry (see /admin/enquiries) and does not depend on email at all.
  // Everything below is best-effort on top of that: if email isn't
  // configured, or a send fails, the visitor still gets a success response
  // and the team still has the enquiry.
  addEnquiry({ name, company, email, phone, eventType, eventDate, location, guests, budget, details });

  const sendMail = buildMailSender();
  if (!sendMail) {
    console.warn(
      "[contact] No mail channel configured — enquiry was saved to the dashboard, but no email was sent. Set GMAIL_USER/GMAIL_APP_PASSWORD (or SMTP_*/RESEND_API_KEY) to enable email."
    );
    return Response.json({ ok: true });
  }

  const rows = [
    ["Name", name],
    ["Company / Organisation", company],
    ["Email", email],
    ["Phone", phone],
    ["Event Type", eventType],
    ["Event Date", eventDate],
    ["Location", location],
    ["Expected Guests", guests],
    ["Budget Range", budget],
  ];

  const textBody = [
    ...rows.map(([label, value]) => `${label}: ${value || "—"}`),
    "",
    "Details:",
    details || "—",
  ].join("\n");

  const htmlBody = `
    <h2 style="font-family:sans-serif;">New Event Brief — Electroz Website</h2>
    <table style="font-family:sans-serif; border-collapse:collapse;">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="padding:6px 12px; color:#666; white-space:nowrap;">${escapeHtml(label)}</td>
          <td style="padding:6px 12px; font-weight:600;">${escapeHtml(value || "—")}</td>
        </tr>`
        )
        .join("")}
    </table>
    <p style="font-family:sans-serif;"><strong>Details:</strong><br>${escapeHtml(details || "—").replace(/\n/g, "<br>")}</p>
  `;

  const fromAddress = defaultFromAddress();

  // 1. Notify the team — best-effort. The enquiry is already durably saved
  //    to the dashboard above, so a failed send here is logged, not fatal.
  try {
    await sendMail({
      from: fromAddress,
      to: CONTACT_TO,
      replyTo: email,
      subject: `New Event Brief — ${name} (${eventType})`,
      text: textBody,
      html: htmlBody,
    });
  } catch (err) {
    console.error("[contact] Failed to send notification email (enquiry was still saved to the dashboard):", err);
  }

  // 2. Thank the enquirer — best-effort too, same reasoning.
  const thankYouText = [
    `Hi ${name},`,
    "",
    `Thanks for reaching out to ${SITE_FULL} — we've received your brief and someone from our team will be in touch within one business day.`,
    "",
    "Here's a copy of what you sent us:",
    ...rows.map(([label, value]) => `${label}: ${value || "—"}`),
    "",
    "Details:",
    details || "—",
    "",
    `In the meantime, feel free to reach us directly at ${PHONE} or ${EMAIL}.`,
    "",
    `— The ${SITE_FULL} Team`,
  ].join("\n");

  const thankYouHtml = `
    <div style="font-family:sans-serif; color:#111;">
      <p>Hi ${escapeHtml(name)},</p>
      <p>Thanks for reaching out to <strong>${escapeHtml(SITE_FULL)}</strong> — we've received your brief and someone from our team will be in touch within one business day.</p>
      <p>Here's a copy of what you sent us:</p>
      <table style="border-collapse:collapse;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:6px 12px; color:#666; white-space:nowrap; vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:6px 12px; font-weight:600;">${escapeHtml(value || "—")}</td>
          </tr>`
          )
          .join("")}
      </table>
      <p><strong>Details:</strong><br>${escapeHtml(details || "—").replace(/\n/g, "<br>")}</p>
      <p>In the meantime, feel free to reach us directly at ${escapeHtml(PHONE)} or <a href="mailto:${escapeHtml(EMAIL)}">${escapeHtml(EMAIL)}</a>.</p>
      <p>— The ${escapeHtml(SITE_FULL)} Team</p>
    </div>
  `;

  try {
    await sendMail({
      from: fromAddress,
      to: email,
      replyTo: CONTACT_TO,
      subject: `We've received your brief — ${SITE_FULL}`,
      text: thankYouText,
      html: thankYouHtml,
    });
  } catch (err) {
    console.error("[contact] Failed to send thank-you email to enquirer:", err);
    // Not fatal — the team already has the enquiry.
  }

  return Response.json({ ok: true });
}
