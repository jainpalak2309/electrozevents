import Link from "next/link";
import { ADMIN_SECTIONS } from "../../../lib/admin-sections";

const GROUPS = ["Site-wide", "Collections", "Pages"];

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <h1>Content Backend</h1>
      <p className="admin-lede">
        Everything below reflects on the live site immediately after you save — no code changes, no deploy needed.
      </p>
      <section className="admin-dashboard-group">
        <h2>Inbox</h2>
        <div className="admin-card-grid">
          <Link href="/admin/enquiries" className="admin-card">
            <h3>Enquiries</h3>
            <p>Every contact form submission, with a backup record independent of email delivery.</p>
          </Link>
        </div>
      </section>
      {GROUPS.map((group) => (
        <section key={group} className="admin-dashboard-group">
          <h2>{group}</h2>
          <div className="admin-card-grid">
            {ADMIN_SECTIONS.filter((s) => s.group === group).map((s) => (
              <Link key={s.slug} href={`/admin/edit/${s.slug}`} className="admin-card">
                <h3>{s.label}</h3>
                <p>{s.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
