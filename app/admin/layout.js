import "../globals.css";

// This is a separate ROOT layout for the whole /admin subtree (note the
// <html>/<body> below) — Next.js supports multiple root layouts as long as
// no single app/layout.js wraps everything. That's what keeps the public
// site's header/footer out of the admin backend entirely, rather than just
// hiding them with CSS.
export const metadata = {
  title: "Admin | Electroz",
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en">
      <body className="admin-root">{children}</body>
    </html>
  );
}
