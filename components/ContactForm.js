"use client";

import { useId, useState } from "react";

const EVENT_TYPES = [
  "Corporate Event",
  "Wedding",
  "Artist Booking",
  "Concert",
  "Music Event",
  "Brand Activation",
  "Private Event",
  "Other",
];

const BUDGET_RANGES = [
  "Under ₹5 Lakh",
  "₹5–15 Lakh",
  "₹15–50 Lakh",
  "₹50 Lakh – 1 Crore",
  "Above ₹1 Crore",
  "Not sure yet",
];

const INITIAL_STATE = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  location: "",
  guests: "",
  budget: "",
  details: "",
  // Honeypot — real visitors never see or fill this field. If it arrives
  // populated the submission is silently treated as spam.
  website: "",
};

export default function ContactForm({ formNote }) {
  const idPrefix = useId();
  const [values, setValues] = useState(INITIAL_STATE);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Once someone starts a fresh entry after a successful send, drop the
    // old thank-you message rather than leaving it lingering below the form.
    if (status === "success") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    if (!values.name.trim() || !values.email.trim() || !values.phone.trim() || !values.eventType) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, phone and event type.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setValues(INITIAL_STATE);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <form id="brief-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${idPrefix}-name`}>Name</label>
          <input
            type="text"
            id={`${idPrefix}-name`}
            name="name"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-company`}>Company / Organisation</label>
          <input
            type="text"
            id={`${idPrefix}-company`}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-email`}>Email</label>
          <input
            type="email"
            id={`${idPrefix}-email`}
            name="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-phone`}>Phone</label>
          <input
            type="tel"
            id={`${idPrefix}-phone`}
            name="phone"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-eventType`}>Event Type</label>
          <select
            id={`${idPrefix}-eventType`}
            name="eventType"
            required
            value={values.eventType}
            onChange={handleChange}
          >
            <option value="">Select one</option>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-eventDate`}>Event Date</label>
          <input
            type="date"
            id={`${idPrefix}-eventDate`}
            name="eventDate"
            value={values.eventDate}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-location`}>Location</label>
          <input
            type="text"
            id={`${idPrefix}-location`}
            name="location"
            value={values.location}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${idPrefix}-guests`}>Expected Guests</label>
          <input
            type="text"
            id={`${idPrefix}-guests`}
            name="guests"
            placeholder="e.g. 200–300"
            value={values.guests}
            onChange={handleChange}
          />
        </div>
        <div className="form-field full">
          <label htmlFor={`${idPrefix}-budget`}>Budget Range</label>
          <select id={`${idPrefix}-budget`} name="budget" value={values.budget} onChange={handleChange}>
            <option value="">Select a range</option>
            {BUDGET_RANGES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="form-field full">
          <label htmlFor={`${idPrefix}-details`}>Tell Us About Your Event</label>
          <textarea
            id={`${idPrefix}-details`}
            name="details"
            placeholder="Vision, vibe, must-haves — anything that helps us understand the brief."
            value={values.details}
            onChange={handleChange}
          />
        </div>

        {/* Honeypot field — hidden from real users via CSS, not via `hidden` (bots skip those). */}
        <div className="form-field" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
          <label htmlFor={`${idPrefix}-website`}>Website</label>
          <input
            type="text"
            id={`${idPrefix}-website`}
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>
      </div>

      {status === "error" && (
        <p style={{ color: "var(--accent)", marginTop: "16px", fontSize: ".92rem" }} role="alert">
          {errorMessage}
        </p>
      )}

      <button type="submit" className="btn btn-block magnetic" style={{ marginTop: "28px" }} disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send the Brief"}{" "}
        <svg width="14" height="14" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2 7.5h11M8 2l5.5 5.5L8 13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {status === "success" && (
        <div className="form-success show" role="status">
          Brief received — thank you. Our team will reach out within one business day to start shaping your event.
        </div>
      )}

      <p className="form-note">{formNote}</p>
    </form>
  );
}
