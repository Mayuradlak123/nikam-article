"use client";

import { Download } from "lucide-react";
import { formatArticleDate } from "@/lib/utils";

interface SubscriberRow {
  id: string;
  email: string;
  name: string | null;
  active: boolean;
  createdAt: string;
}

export function AdminSubscribersTable({ rows }: { rows: SubscriberRow[] }) {
  function exportCsv() {
    const header = "email,name,active,subscribed_at\n";
    const body = rows
      .map(
        (r) =>
          `"${r.email}","${(r.name ?? "").replace(/"/g, '""')}",${r.active},"${r.createdAt}"`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nikam-articles-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={exportCsv}
          disabled={rows.length === 0}
          className="inline-flex items-center gap-1.5 border border-rule-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-ink disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>
      <div className="overflow-x-auto border border-rule bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rule bg-elevated text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Subscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-ink-muted">
                  No newsletter subscribers yet.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-medium text-ink">{r.email}</td>
                  <td className="px-4 py-3 text-ink-secondary">{r.name || "—"}</td>
                  <td className="px-4 py-3 text-xs">
                    <span className="bg-accent-soft px-2 py-0.5 font-semibold uppercase text-accent">
                      {r.active ? "Active" : "Paused"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-muted">
                    {formatArticleDate(r.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
