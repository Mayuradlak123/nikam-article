"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "You are subscribed to the weekly CA briefing.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-2.5">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.in"
          aria-label="Email address for weekly CA briefing"
          className="flex-1 border border-rule-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-1.5 bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {status === "loading" ? "Joining..." : "Subscribe"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {status === "success" && (
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {message}
        </p>
      )}
      {status === "error" && (
        <p className="text-xs font-medium text-danger">{message}</p>
      )}
    </form>
  );
}
