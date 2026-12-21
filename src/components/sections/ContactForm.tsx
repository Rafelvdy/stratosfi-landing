"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.css";

const needs = [
  "One page website",
  "Multi page website",
  "Shop, logins or bookings",
  "Hosting for an existing site",
  "Not sure yet",
] as const;

type Errors = Partial<Record<"name" | "email", string>>;

/**
 * Validates, then opens the visitor's email app with the enquiry written out.
 * No third-party form service or server needed. Swap for an API route if enquiries should be stored.
 */
export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Add your name so I know who to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) next.email = "Add an email address like name@business.co.uk.";
    setErrors(next);
    if (next.name || next.email) {
      setStatus("");
      form.querySelector<HTMLInputElement>(next.name ? "#f-name" : "#f-email")?.focus();
      return;
    }

    const subject = `Website enquiry: ${need}`;
    const body = `Name: ${name}\nEmail: ${from}\nNeed: ${need}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with your message ready to send. If it doesn't, email ${email}.`);
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Project enquiry">
      <Field id="f-name" label="Your name" error={errors.name}>
        <input id="f-name" name="name" autoComplete="name" className={styles.input} {...aria("f-name", errors.name)} />
      </Field>
      <Field id="f-email" label="Email" error={errors.email}>
        <input
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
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
      <Field id="f-msg" label="About your business">
        <textarea id="f-msg" name="message" rows={4} className={`${styles.input} ${styles.textarea}`} />
      </Field>
      <Button type="submit" className={styles.submit}>
        Send enquiry
      </Button>
      <p className={styles.status} role="status" aria-live="polite">
        {status}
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
