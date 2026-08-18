import { NextResponse } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "../../../../lib/auth";
import { getContent, updateContentAtPath } from "../../../../lib/content";

function requireSession(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function GET(request) {
  if (!requireSession(request)) {
    return NextResponse.json({ ok: false, error: "Not authenticated." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, content: getContent() });
}

// Body: { path: "pages.home", value: {...} } — replaces just that subtree
// and persists the whole content file. `path` is a dot-notation key into
// the content tree (e.g. "nav", "services", "pages.about.hero").
export async function PATCH(request) {
  if (!requireSession(request)) {
    return NextResponse.json({ ok: false, error: "Not authenticated." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { path: dotPath, value } = body || {};
  if (!dotPath || typeof dotPath !== "string") {
    return NextResponse.json({ ok: false, error: "Missing 'path'." }, { status: 400 });
  }

  try {
    const content = updateContentAtPath(dotPath, value);
    return NextResponse.json({ ok: true, content });
  } catch (err) {
    console.error("[admin/content] Failed to save:", err);
    return NextResponse.json({ ok: false, error: "Failed to save changes." }, { status: 500 });
  }
}
