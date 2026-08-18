import LoginForm from "../../../components/admin/LoginForm";

export const metadata = { title: "Admin Login | Electroz", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>Electroz Admin</h1>
        <p>Sign in to manage the site's content.</p>
        <LoginForm />
      </div>
    </div>
  );
}
