"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import {
  type FieldErrors,
  readContactFields,
  validateContact,
} from "@/lib/contact-schema";
import { Section } from "./section";

type Status = {
  tone: "neutral" | "error" | "success";
  text: string;
};

const empty = { name: "", email: "", subject: "", message: "", company: "" };

export function ContactForm() {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status | null>(null);
  const [configured, setConfigured] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact")
      .then((response) => response.json())
      .then((body: { configured?: boolean }) => {
        if (!cancelled) setConfigured(Boolean(body.configured));
      })
      .catch(() => {
        if (!cancelled) setConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function update(name: keyof typeof empty, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const nextFields = readContactFields(fields);
    const nextErrors = validateContact(nextFields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextFields),
      });
      const body = (await response.json().catch(() => null)) as {
        code?: string;
        fieldErrors?: FieldErrors;
      } | null;
      if (body?.fieldErrors) setErrors(body.fieldErrors);
      if (response.ok && body?.code === "SENT") {
        setFields(empty);
        setStatus({ tone: "success", text: site.contact.sent });
      } else if (body?.code === "NOT_CONFIGURED") {
        setStatus({ tone: "error", text: site.contact.notConfigured });
      } else if (body?.code === "NOT_DELIVERED") {
        setStatus({ tone: "error", text: site.contact.notDelivered });
      } else if (body?.code === "RATE_LIMITED") {
        setStatus({ tone: "error", text: site.contact.rateLimited });
      } else if (response.status === 400 && body?.fieldErrors) {
        setStatus(null);
      } else {
        setStatus({ tone: "error", text: site.contact.rejected });
      }
    } catch {
      setStatus({ tone: "error", text: site.contact.unconfirmed });
    } finally {
      setPending(false);
    }
  }

  return (
    <Section id={site.contact.id} index={site.contact.index} title={site.contact.title} band>
      <p className="note">{configured ? site.contact.available : site.contact.unavailable}</p>
      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <div className="honeypot">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </div>
        <Field
          id="name"
          label="Name"
          type="text"
          autoComplete="name"
          value={fields.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={fields.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />
        <Field
          id="subject"
          label="Subject"
          type="text"
          autoComplete="off"
          value={fields.subject}
          error={errors.subject}
          onChange={(value) => update("subject", value)}
        />
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={fields.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={(event) => update("message", event.target.value)}
          />
          {errors.message ? (
            <p id="message-error" className="field-error" role="alert">
              {errors.message}
            </p>
          ) : null}
        </div>
        <button className="button button-primary" type="submit" disabled={pending}>
          {pending ? "Sending" : "Send message"}
        </button>
        <p className={status ? `form-status ${status.tone}` : "form-status"} aria-live="polite">
          {status?.text ?? ""}
        </p>
      </form>
    </Section>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
