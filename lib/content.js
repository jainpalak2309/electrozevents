// Server-only data access for the site's editable content. Backed by a
// single JSON file so the whole CMS needs no external service/database —
// everything ships inside this repo. Never import this from a "use client"
// component (it uses Node's fs); server components and route handlers only.
const fs = require("fs");
const path = require("path");

const CONTENT_PATH = path.join(process.cwd(), "content", "site-content.json");

// Re-read from disk on every call rather than caching in memory, so admin
// edits show up on the very next request — no rebuild, no restart.
function getContent() {
  const raw = fs.readFileSync(CONTENT_PATH, "utf8");
  return JSON.parse(raw);
}

// Atomic-ish write: write to a temp file then rename over the real one, so a
// crash mid-write can't leave content.json half-written/corrupt.
function saveContent(next) {
  const tmpPath = `${CONTENT_PATH}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmpPath, JSON.stringify(next, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, CONTENT_PATH);
}

function getByPath(obj, dotPath) {
  return dotPath.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

function setByPath(obj, dotPath, value) {
  const keys = dotPath.split(".");
  const last = keys.pop();
  let cursor = obj;
  for (const key of keys) {
    if (cursor[key] == null || typeof cursor[key] !== "object") cursor[key] = {};
    cursor = cursor[key];
  }
  cursor[last] = value;
  return obj;
}

// Updates just the subtree at `dotPath` and persists the whole file.
function updateContentAtPath(dotPath, value) {
  const content = getContent();
  setByPath(content, dotPath, value);
  saveContent(content);
  return content;
}

module.exports = { CONTENT_PATH, getContent, saveContent, getByPath, setByPath, updateContentAtPath };
