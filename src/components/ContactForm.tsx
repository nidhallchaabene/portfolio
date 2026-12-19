"use client";

import type { FormEvent } from "react";

/** Opens the visitor's email app with the message filled in, so no server is needed. */
export function ContactForm({ email }: { email: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Hello from ${form.get("name")}`;
    const body = `${form.get("message")}\n\n— ${form.get("name")} (${form.get("email")})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="full">
        Message
        <textarea name="message" required />
      </label>
      <button className="btn btn-primary full" type="submit" style={{ justifySelf: "center" }}>
        Send message →
      </button>
    </form>
  );
}
