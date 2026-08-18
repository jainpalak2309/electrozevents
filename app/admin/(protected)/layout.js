import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_NAME, verifySessionToken } from "../../../lib/auth";
import AdminShell from "../../../components/admin/AdminShell";

export const metadata = { title: "Admin | Electroz", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

// Everything under this route group requires a valid admin session.
// /admin/login lives OUTSIDE the group (a sibling of it), so it isn't
// wrapped by this guard — otherwise an unauthenticated visit to the login
// page would redirect to itself forever.
export default async function ProtectedAdminLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) redirect("/admin/login");

  return <AdminShell>{children}</AdminShell>;
}
