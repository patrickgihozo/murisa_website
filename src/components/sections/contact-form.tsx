"use client";
import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); event.currentTarget.reset(); }
  return <form className="grid gap-5" onSubmit={submit}><div><label className="form-label" htmlFor="name">Full name</label><input className="form-input" id="name" name="name" required autoComplete="name" /></div><div><label className="form-label" htmlFor="email">Email address</label><input className="form-input" id="email" name="email" type="email" required autoComplete="email" /></div><div><label className="form-label" htmlFor="subject">Subject</label><input className="form-input" id="subject" name="subject" required /></div><div><label className="form-label" htmlFor="message">Message</label><textarea className="form-input min-h-36 resize-y" id="message" name="message" required /></div><button className="button button-primary w-fit" type="submit">Send message</button>{sent && <p className="rounded-lg bg-primary-muted p-4 text-sm font-semibold text-primary" role="status">Thank you. This demo form is ready to connect to the future CMS or email service.</p>}</form>;
}
