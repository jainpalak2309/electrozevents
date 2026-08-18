"use client";

import { useEffect, useState } from "react";

const FIELD_LABELS = [
  ["company", "Company"],
  ["eventType", "Event Type"],
  ["eventDate", "Event Date"],
  ["location", "Location"],
  ["guests", "Expected Guests"],
  ["budget", "Budget Range"],
];

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function EnquiriesList() {
  const [enquiries, setEnquiries] = useState(null);
  const [error, setError] = useState("");

  function load() {
    fetch("/api/admin/enquiries")
      .then((res) => res.json())
      .then((data) => {
        if (!data.ok) throw new Error(data.error || "Failed to load enquiries.");
        setEnquiries(data.enquiries);
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function toggleStatus(enquiry) {
    const nextStatus = enquiry.status === "contacted" ? "new" : "contacted";
    setEnquiries((list) => list.map((e) => (e.id === enquiry.id ? { ...e, status: nextStatus } : e)));
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: enquiry.id, status: nextStatus }),
    });
  }

  async function remove(enquiry) {
    if (!confirm(`Delete the enquiry from ${enquiry.name || "this person"}? This can't be undone.`)) return;
    setEnquiries((list) => list.filter((e) => e.id !== enquiry.id));
    await fetch(`/api/admin/enquiries?id=${encodeURIComponent(enquiry.id)}`, { method: "DELETE" });
  }

  if (error) return <p className="admin-error">{error}</p>;
  if (enquiries === null) return <p className="muted">Loading…</p>;
  if (enquiries.length === 0) return <p className="muted">No enquiries yet — they'll show up here as soon as someone submits the contact form.</p>;

  return (
    <div className="admin-enquiries">
      {enquiries.map((e) => (
        <div key={e.id} className={`admin-enquiry-card${e.status === "contacted" ? " is-contacted" : ""}`}>
          <div className="admin-enquiry-head">
            <div>
              <h3>{e.name || "(no name)"}</h3>
              <span className="admin-enquiry-date">{formatDate(e.receivedAt)}</span>
            </div>
            <span className={`admin-status-badge admin-status-badge--${e.status}`}>
              {e.status === "contacted" ? "Contacted" : "New"}
            </span>
          </div>

          <div className="admin-enquiry-contact">
            <a href={`mailto:${e.email}`}>{e.email}</a>
            <a href={`tel:${e.phone}`}>{e.phone}</a>
          </div>

          <div className="admin-enquiry-fields">
            {FIELD_LABELS.map(([key, label]) =>
              e[key] ? (
                <div key={key} className="admin-enquiry-field">
                  <span className="k">{label}</span>
                  <span className="v">{e[key]}</span>
                </div>
              ) : null
            )}
          </div>

          {e.details && <p className="admin-enquiry-details">{e.details}</p>}

          <div className="admin-enquiry-actions">
            <button type="button" className="admin-remove-btn admin-toggle-btn" onClick={() => toggleStatus(e)}>
              Mark as {e.status === "contacted" ? "new" : "contacted"}
            </button>
            <button type="button" className="admin-remove-btn" onClick={() => remove(e)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
