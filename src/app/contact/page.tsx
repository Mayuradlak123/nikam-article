"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Send, Clock } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit inquiry.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Your message has been sent.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Editorial &amp; Advisory Desk
              </p>
              <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-ink">
                Start a conversation
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Questions about an article, requests for future CA topics, or advisory inquiries —
                send a note directly to our team.
              </p>
            </div>

            <div className="space-y-4 border-t border-rule pt-6 text-sm text-ink-secondary">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-ink">Editorial Desk</p>
                  <p>editor@nikamarticles.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-ink">Office</p>
                  <p>Pune &amp; Mumbai, Maharashtra, India</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-ink">Response Window</p>
                  <p>Mon – Fri, 9:30 AM – 6:30 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-rule bg-surface p-6 sm:p-8 lg:col-span-7">
            <h2 className="mb-6 font-serif text-2xl font-medium text-ink">Send an inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="CA Priya Nair"
                    className="w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-ink">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@firm.in"
                    className="w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-ink">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. GSTR-9C reconciliation inquiry"
                  className="w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your question or topic request..."
                  className="w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "loading" ? "Sending..." : "Submit Inquiry"}
              </button>

              {status === "success" && (
                <p className="flex items-center gap-2 pt-1 text-xs font-medium text-accent">
                  <CheckCircle2 className="h-4 w-4" />
                  {feedback}
                </p>
              )}
              {status === "error" && (
                <p className="pt-1 text-xs font-medium text-danger">{feedback}</p>
              )}
            </form>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
