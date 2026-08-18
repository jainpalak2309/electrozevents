"use client";

import { useEffect, useState } from "react";

const IMAGE_KEY_PATTERN = /image|avatar|img/i;
// Structural identifiers that control routing/rendering rather than display
// content — editable in code, not here, so a slug edit can't silently 404
// a page that still exists as a file at the old URL.
const READ_ONLY_KEYS = new Set(["slug", "key"]);

function prettifyKey(key) {
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
  return spaced;
}

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function looksLikeLongText(v) {
  return typeof v === "string" && (v.length > 60 || v.includes("\n") || v.includes("<"));
}

function blankLikeTemplate(sample) {
  // Deep-clone an existing item as the starting point for a new one — the
  // simplest reliable way to give "Add" a correctly-shaped item without a
  // separate schema definition per collection.
  return JSON.parse(JSON.stringify(sample));
}

function ArrayField({ value, onChange, fieldPath }) {
  const isPrimitiveList = value.every((v) => typeof v === "string" || typeof v === "number");

  if (value.length === 0) {
    return (
      <div className="admin-empty-list">
        <p className="muted">No items yet.</p>
        <button type="button" className="btn-ghost" onClick={() => onChange([""])}>
          + Add first item
        </button>
      </div>
    );
  }

  if (isPrimitiveList) {
    return (
      <div className="admin-primitive-list">
        {value.map((item, i) => (
          <div key={i} className="admin-primitive-row">
            <input
              type={typeof item === "number" ? "number" : "text"}
              value={item}
              onChange={(e) => {
                const next = [...value];
                next[i] = typeof item === "number" ? Number(e.target.value) : e.target.value;
                onChange(next);
              }}
            />
            <button
              type="button"
              className="admin-remove-btn"
              aria-label="Remove item"
              onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-ghost admin-add-btn"
          onClick={() => onChange([...value, typeof value[0] === "number" ? 0 : ""])}
        >
          + Add item
        </button>
      </div>
    );
  }

  // Array of objects — repeatable cards.
  return (
    <div className="admin-object-list">
      {value.map((item, i) => (
        <div key={i} className="admin-item-card">
          <div className="admin-item-card-head">
            <span>Item {i + 1}</span>
            <button
              type="button"
              className="admin-remove-btn"
              onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            >
              Remove
            </button>
          </div>
          <FieldGroup
            value={item}
            onChange={(next) => {
              const updated = [...value];
              updated[i] = next;
              onChange(updated);
            }}
            fieldPath={`${fieldPath}[${i}]`}
          />
        </div>
      ))}
      <button
        type="button"
        className="btn-ghost admin-add-btn"
        onClick={() => onChange([...value, blankLikeTemplate(value[value.length - 1])])}
      >
        + Add item
      </button>
    </div>
  );
}

function ImageField({ label, value, onChange }) {
  return (
    <div className="admin-field admin-image-field">
      <label>{label}</label>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="admin-image-preview" />
      ) : (
        <div className="admin-image-preview admin-image-preview--empty">No image</div>
      )}
      <input type="text" value={value || ""} placeholder="https://…" onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Field({ label, keyName, value, onChange, fieldPath }) {
  if (Array.isArray(value)) {
    return (
      <fieldset className="admin-fieldset">
        <legend>{label}</legend>
        <ArrayField value={value} onChange={onChange} fieldPath={fieldPath} />
      </fieldset>
    );
  }

  if (isPlainObject(value)) {
    return (
      <fieldset className="admin-fieldset">
        <legend>{label}</legend>
        <FieldGroup value={value} onChange={onChange} fieldPath={fieldPath} />
      </fieldset>
    );
  }

  if (IMAGE_KEY_PATTERN.test(keyName) && typeof value === "string") {
    return <ImageField label={label} value={value} onChange={onChange} />;
  }

  if (typeof value === "number") {
    return (
      <div className="admin-field">
        <label>{label}</label>
        <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <div className="admin-field admin-field--checkbox">
        <label>
          <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}
        </label>
      </div>
    );
  }

  if (looksLikeLongText(String(value ?? ""))) {
    return (
      <div className="admin-field">
        <label>{label}</label>
        <textarea rows={String(value ?? "").length > 200 ? 6 : 3} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
        {String(value ?? "").includes("<") && (
          <p className="admin-field-hint">
            Supports basic HTML — <code>&lt;br&gt;</code> for a line break, <code>&lt;span class="accent-text"&gt;…&lt;/span&gt;</code> to
            highlight text in orange.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="admin-field">
      <label>{label}</label>
      <input type="text" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function FieldGroup({ value, onChange, fieldPath }) {
  const keys = Object.keys(value);
  return (
    <div className="admin-field-group">
      {keys.map((key) => {
        const readOnly = READ_ONLY_KEYS.has(key);
        if (readOnly) {
          return (
            <div className="admin-field admin-field--readonly" key={key}>
              <label>{prettifyKey(key)} (structural, not editable)</label>
              <input type="text" value={String(value[key])} disabled />
            </div>
          );
        }
        return (
          <Field
            key={key}
            label={prettifyKey(key)}
            keyName={key}
            value={value[key]}
            fieldPath={`${fieldPath}.${key}`}
            onChange={(next) => onChange({ ...value, [key]: next })}
          />
        );
      })}
    </div>
  );
}

export default function SectionEditor({ section }) {
  const [value, setValue] = useState(undefined);
  const [status, setStatus] = useState("loading"); // loading | ready | saving | saved | error
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (!data.ok) throw new Error(data.error || "Failed to load content.");
        const subtree = section.path.split(".").reduce((acc, k) => acc?.[k], data.content);
        setValue(subtree);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [section.path]);

  async function handleSave() {
    setStatus("saving");
    setError("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: section.path, value }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to save.");
      setStatus("saved");
      setTimeout(() => setStatus("ready"), 2000);
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  if (status === "loading") return <p className="muted">Loading…</p>;
  if (status === "error" && value === undefined) return <p className="admin-error">{error}</p>;

  return (
    <div className="admin-editor">
      <Field label={section.label} keyName={section.slug} value={value} fieldPath={section.path} onChange={setValue} />
      <div className="admin-save-bar">
        <button type="button" className="btn" onClick={handleSave} disabled={status === "saving"}>
          {status === "saving" ? "Saving…" : "Save Changes"}
        </button>
        {status === "saved" && <span className="admin-saved-msg">✓ Saved — live on the site now.</span>}
        {status === "error" && <span className="admin-error">{error}</span>}
      </div>
    </div>
  );
}
