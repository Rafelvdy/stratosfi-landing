"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { needs } from "@/data/enquiry";
import { HONEYPOT_FIELD, hasErrors, limits, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";
import styles from "./ContactForm.module.css";

type Status = { state: "idle" | "sending" | "sent" | "failed"; message?: string };

/** Sends the enquiry to /api/enquiry, which emails it to Rafe. If sending fails, it offers the email address instead. */
export function ContactForm({ email, replyTime }: { email: string; replyTime: string }) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    const { errors: found } = validateEnquiry(fields);
    setErrors(found);
    if (hasErrors(found)) {
      setStatus({ state: "idle" });
      const first = (["name", "email", "message"] as const).find((key) => found[key]);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending", message: "Sending your message…" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fields, startedAt: startedAt.current }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: EnquiryErrors };

      if (response.ok && result.ok) {
        form.reset();
        setStatus({ state: "sent", message: `Thanks, your message is with me. I'll reply within ${replyTime}.` });
      } else if (result.errors) {
        setErrors(result.errors);
        setStatus({ state: "idle" });
      } else {
        setStatus({ state: "failed", message: result.error });
      }
    } catch {
      setStatus({ state: "failed" });
    }
  }

  const sending = status.state === "sending";

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Project enquiry">
      <Field id="f-name" label="Your name" error={errors.name}>
        <input
          id="f-name"
          name="name"
          autoComplete="name"
          maxLength={limits.name}
          className={styles.input}
          {...aria("f-name", errors.name)}
        />
      </Field>
      <Field id="f-email" label="Email" error={errors.email}>
        <input
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={limits.email}
          className={styles.input}
          {...aria("f-email", errors.email)}
        />
      </Field>
      <Field id="f-need" label="What do you need?">
        <select id="f-need" name="need" className={`${styles.input} ${styles.select}`} defaultValue={needs[0]}>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </Field>
      <Field id="f-msg" label="About your business" error={errors.message}>
        <textarea
          id="f-msg"
          name="message"
          rows={4}
          maxLength={limits.message}
          className={`${styles.input} ${styles.textarea}`}
          {...aria("f-msg", errors.message)}
        />
      </Field>

      {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" className={styles.submit} busy={sending} disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"}
      </Button>
      <p
        className={[styles.status, status.state === "sent" && styles.sent, status.state === "failed" && styles.failed]
          .filter(Boolean)
          .join(" ")}
        role="status"
        aria-live="polite"
      >
        {status.state === "failed" ? (
          <>
            {status.message ?? "Your message didn't send."} Please email me at <a href={`mailto:${email}`}>{email}</a>{" "}
            instead.
          </>
        ) : (
          status.message
        )}
      </p>
    </form>
  );
}

function aria(id: string, error?: string) {
  return { "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined };
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
