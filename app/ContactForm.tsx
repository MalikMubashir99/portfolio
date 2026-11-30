"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: "5a644fbb-1136-40bf-b775-4ba63096a66c",
        name: data.name,
        email: data.email,
        subject: data.subject || "Portfolio message",
        message: data.body,
      }),
    });
    const result = await res.json();
    if (result.success) { setState("sent"); form.reset(); return; }
    setError("Couldn't send your message. Email me directly instead.");
    setState("error");
  }

  if (state === "sent") return <p className="sent" role="status">Message sent. I'll reply within a day or two.</p>;

  return (
    <form onSubmit={onSubmit} className="form">
      <label>Name<input name="name" required minLength={2} autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Subject<input name="subject" maxLength={120} placeholder="What's this about?" /></label>
      <label>Message<textarea name="body" required minLength={10} rows={5} /></label>
      {state === "error" && <p className="err" role="alert">{error}</p>}
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
