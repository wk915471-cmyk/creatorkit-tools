"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`CreatorKit Tools — message from ${name || "visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-zinc-200">Name</span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-zinc-200">Email</span>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-zinc-200">Message</span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      <button
        type="submit"
        className="h-11 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-zinc-950 hover:bg-cyan-300"
      >
        Open email draft
      </button>
      {sent && (
        <p className="text-sm text-zinc-400">
          Your mail app should open a draft to {SITE.email}. If nothing happened, email us directly.
        </p>
      )}
    </form>
  );
}
