"use client";

import { useState } from "react";
import { formatArticleDate } from "@/lib/utils";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  designation: string | null;
  createdAt: string;
  articlesCount: number;
}

export function AdminUsersTable({
  initial,
  currentAdminId,
}: {
  initial: UserRow[];
  currentAdminId: string;
}) {
  const [rows, setRows] = useState(initial);
  const [error, setError] = useState("");

  async function toggleRole(user: UserRow) {
    setError("");
    const nextRole = user.role === "ADMIN" ? "USER" : "ADMIN";
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to update role.");
      return;
    }
    setRows((prev) =>
      prev.map((r) => (r.id === user.id ? { ...r, role: nextRole } : r))
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p className="border border-danger/30 bg-danger/10 px-4 py-2 text-xs text-danger">
          {error}
        </p>
      )}
      <div className="overflow-x-auto border border-rule bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rule bg-elevated text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Articles</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3 text-right">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {rows.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{u.name}</p>
                  <p className="text-xs text-ink-muted">{u.email}</p>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      u.role === "ADMIN"
                        ? "bg-accent-soft text-accent"
                        : "bg-elevated text-ink-secondary"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-secondary">
                  {u.articlesCount}
                </td>
                <td className="px-4 py-3 text-xs text-ink-muted">
                  {formatArticleDate(u.createdAt)}
                </td>
                <td className="px-4 py-3 text-right">
                  {u.id === currentAdminId ? (
                    <span className="text-xs text-ink-muted">You</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleRole(u)}
                      className="border border-rule px-2.5 py-1 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent"
                    >
                      Make {u.role === "ADMIN" ? "User" : "Admin"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
