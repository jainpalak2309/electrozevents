import EnquiriesList from "../../../../components/admin/EnquiriesList";

export default function EnquiriesPage() {
  return (
    <div className="admin-page">
      <h1>Enquiries</h1>
      <p className="admin-lede">Every contact form submission, newest first. Emails are still sent to your inbox as normal — this is a backup record that never depends on email working.</p>
      <EnquiriesList />
    </div>
  );
}
