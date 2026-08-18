import { NextResponse } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "../../../../lib/auth";
import { getEnquiries, updateEnquiry, deleteEnquiry } from "../../../../lib/enquiries";

function requireSession(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function GET(request) {
  if (!requireSession(request)) {
    return NextResponse.json({ ok: false, error: "Not authenticated." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, enquiries: getEnquiries() });
}

// Body: { id, status } — e.g. mark an enquiry as "contacted".
export async function PATCH(request) {
  if (!requireSession(request)) {
    return NextResponse.json({ ok: false, error: "Not authenticated." }, { status: 401 });
  }
  const { id, status } = await request.json().catch(() => ({}));
  if (!id) return NextResponse.json({ ok: false, error: "Missing 'id'." }, { status: 400 });

  const updated = updateEnquiry(id, { status });
  if (!updated) return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
  return NextResponse.json({ ok: true, enquiry: updated });
}

export async function DELETE(request) {
  if (!requireSession(request)) {
    return NextResponse.json({ ok: false, error: "Not authenticated." }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "Missing 'id'." }, { status: 400 });

  const removed = deleteEnquiry(id);
  if (!removed) return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
