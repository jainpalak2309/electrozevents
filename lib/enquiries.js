// Server-only storage for contact-form submissions ("enquiries"). Separate
// from content/site-content.json since this is data the site *receives*,
// not content an admin authors — but the same JSON-file approach keeps the
// whole backend dependency-free. Never import from a "use client" file.
const fs = require("fs");
const path = require("path");

const ENQUIRIES_PATH = path.join(process.cwd(), "data", "enquiries.json");

function ensureFile() {
  if (!fs.existsSync(ENQUIRIES_PATH)) {
    fs.mkdirSync(path.dirname(ENQUIRIES_PATH), { recursive: true });
    fs.writeFileSync(ENQUIRIES_PATH, "[]\n", "utf8");
  }
}

function getEnquiries() {
  ensureFile();
  const raw = fs.readFileSync(ENQUIRIES_PATH, "utf8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveEnquiries(list) {
  ensureFile();
  const tmpPath = `${ENQUIRIES_PATH}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmpPath, JSON.stringify(list, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, ENQUIRIES_PATH);
}

// `fields` is the raw submitted brief (name/company/email/phone/etc).
function addEnquiry(fields) {
  const list = getEnquiries();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: new Date().toISOString(),
    status: "new", // new | contacted
    ...fields,
  };
  list.unshift(entry); // newest first
  saveEnquiries(list);
  return entry;
}

function updateEnquiry(id, patch) {
  const list = getEnquiries();
  const idx = list.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch };
  saveEnquiries(list);
  return list[idx];
}

function deleteEnquiry(id) {
  const list = getEnquiries();
  const next = list.filter((e) => e.id !== id);
  saveEnquiries(next);
  return next.length !== list.length;
}

module.exports = { ENQUIRIES_PATH, getEnquiries, addEnquiry, updateEnquiry, deleteEnquiry };
