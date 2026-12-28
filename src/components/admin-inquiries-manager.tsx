"use client";

import { useState } from "react";
import { Check, Trash2 } from "lucide-react";
import { formatArticleDate } from "@/lib/utils";

export interface InquiryRow {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "RESOLVED";
  createdAt: string;
}

export function AdminInquiriesManager({ initial }: { initial: InquiryRow[] }) {
  const [rows, setRows] = useState(initial);

  async function updateStatus(id: string, status: "NEW" | "READ" | "RESOLVED") {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    }
  }

  async function removeInquiry(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
    }
  }

  if (rows.length === 0) {
    return (
      <div className="border border-rule bg-surface p-10 text-center text-sm text-ink-muted">
        No contact inquiries yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {rows.map((inq) => (
        <article key={inq.id} className="border border-rule bg-surface p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3">
            <div>
              <h2 className="font-serif text-xl font-medium text-ink">{inq.subject}</h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                {inq.name} &lt;{inq.email}&gt; &middot; {formatArticleDate(inq.createdAt)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  inq.status === "NEW"
                    ? "bg-brass-soft text-brass"
                    : inq.status === "RESOLVED"
                    ? "bg-accent-soft text-accent"
                    : "bg-elevated text-ink-secondary"
                }`}
              >
                {inq.status}
              </span>
              {inq.status !== "RESOLVED" && (
                <button
                  type="button"
                  onClick={() => updateStatus(inq.id, "RESOLVED")}
                  className="inline-flex items-center gap-1 border border-rule px-2.5 py-1 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent"
                >
                  <Check className="h-3.5 w-3.5" />
                  Mark resolved
                </button>
              )}
              <button
                type="button"
                onClick={() => removeInquiry(inq.id)}
                aria-label="Delete inquiry"
                className="text-ink-muted hover:text-danger"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-secondary">
            {inq.message}
          </p>
        </article>
      ))}
    </div>
  );
}
