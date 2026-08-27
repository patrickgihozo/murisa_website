"use client";

import { useState, type FormEvent } from "react";

type SubmissionState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!accessKey) {
      setStatus("error");
      setMessage("Email delivery has not been configured yet. Please use the public email address instead.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const formData = new FormData(form);
      formData.append("access_key", accessKey);
      formData.append("from_name", "MURISA Website");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) throw new Error(result.message || "Message delivery failed.");

      form.reset();
      setStatus("success");
      setMessage("Thank you. Your message has been sent to the MURISA team.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The message could not be sent. Please try again.");
    }
  }

  return <form className="grid gap-5" onSubmit={submit} aria-describedby="form-note form-status">
    <p id="form-note" className="text-sm text-foreground-muted">Messages are delivered directly to the association email address.</p>
    <input className="hidden" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <div><label className="form-label" htmlFor="name">Full name</label><input className="form-input" id="name" name="name" required autoComplete="name" minLength={2} maxLength={100}/></div>
    <div><label className="form-label" htmlFor="email">Email address</label><input className="form-input" id="email" name="email" type="email" required autoComplete="email" maxLength={254} inputMode="email"/></div>
    <div><label className="form-label" htmlFor="subject">Subject</label><input className="form-input" id="subject" name="subject" required minLength={3} maxLength={150}/></div>
    <div><label className="form-label" htmlFor="message">Message</label><textarea className="form-input min-h-36 resize-y" id="message" name="message" required minLength={10} maxLength={2000}/></div>
    <button className="button button-primary w-fit disabled:cursor-wait disabled:opacity-65" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
    {message && <p id="form-status" className={`rounded-lg p-4 text-base font-semibold ${status === "success" ? "bg-primary-muted text-primary" : "bg-red-50 text-error"}`} role="status" aria-live="polite">{message}</p>}
  </form>;
}
