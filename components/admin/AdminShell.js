import Link from "next/link";
import { ADMIN_SECTIONS } from "../../lib/admin-sections";
import LogoutButton from "./LogoutButton";

const GROUPS = ["Site-wide", "Collections", "Pages"];

export default function AdminShell({ children }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-head">
          <Link href="/admin" className="admin-brand">
            Electroz <span>Admin</span>
          </Link>
          <LogoutButton />
        </div>
        <div className="admin-nav-group">
          <h6>Inbox</h6>
          <ul>
            <li>
              <Link href="/admin/enquiries">Enquiries</Link>
            </li>
          </ul>
        </div>
        {GROUPS.map((group) => (
          <div key={group} className="admin-nav-group">
            <h6>{group}</h6>
            <ul>
              {ADMIN_SECTIONS.filter((s) => s.group === group).map((s) => (
                <li key={s.slug}>
                  <Link href={`/admin/edit/${s.slug}`}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="admin-nav-group">
          <Link href="/" className="admin-view-site" target="_blank" rel="noreferrer">
            View live site ↗
          </Link>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
