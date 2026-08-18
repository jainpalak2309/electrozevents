import { NextResponse } from "next/server";
import { COOKIE_NAME, SESSION_TTL_MS, createSessionToken, checkPassword } from "../../../../lib/auth";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { password } = body || {};
  const result = checkPassword(password);

  if (result.reason === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The admin backend isn't configured yet. Set ADMIN_PASSWORD in your .env.local file, restart the server, and try again.",
      },
      { status: 500 }
    );
  }

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "Incorrect password." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
  return res;
}
