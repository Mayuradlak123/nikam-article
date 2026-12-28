"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Edit, ExternalLink, Star, Trash2 } from "lucide-react";
import { formatArticleDate, formatCompactNumber } from "@/lib/utils";

export interface AdminArticleRow {
  id: string;
  title: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  viewsCount: number;
  updatedAt: string;
  categoryName: string;
}

export function AdminArticlesTable({ initialRows }: { initialRows: AdminArticleRow[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");
  const [search, setSearch] = useState("");

  const visible = rows.filter((row) => {
    if (filter !== "ALL" && row.status !== filter) return false;
    if (search.trim() && !row.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  async function toggleStatus(row: AdminArticleRow) {
    const nextStatus = row.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/articles/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setRows((prev) =>
        prev.map((r) => (r.id === row.id ? { ...r, status: nextStatus } : r))
      );
      router.refresh();
    }
  }

  async function toggleFeatured(row: AdminArticleRow) {
    const next = !row.featured;
    const res = await fetch(`/api/admin/articles/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: next }),
    });
    if (res.ok) {
      setRows((prev) =>
        prev.map((r) => (r.id === row.id ? { ...r, featured: next } : r))
      );
    }
  }

  async function removeArticle(row: AdminArticleRow) {
    if (!confirm(`Delete "${row.title}"?`)) return;
    const res = await fetch(`/api/admin/articles/${row.id}`, { method: "DELETE" });
    if (res.ok) {
      setRows((prev) => prev.filter((r) => r.id !== row.id));
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by title..."
          className="max-w-xs border border-rule-strong bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
        />
        <div className="flex items-center gap-1.5 text-xs">
          {(["ALL", "PUBLISHED", "DRAFT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`border px-3 py-1.5 font-medium ${
                filter === tab
                  ? "border-accent bg-accent text-white"
                  : "border-rule bg-surface text-ink-secondary hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-rule bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rule bg-elevated text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Reads</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-ink-muted">
                  No articles match this filter.
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={row.id} className="hover:bg-canvas/60">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/articles/${row.id}/edit`}
                      className="font-medium text-ink hover:text-accent"
                    >
                      {row.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-secondary">{row.categoryName}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(row)}
                      title="Click to toggle Published/Draft"
                      className={`px-2 py-0.5 text-[11px] font-semibold uppercase ${
                        row.status === "PUBLISHED"
                          ? "bg-accent-soft text-accent"
                          : "bg-elevated text-ink-secondary"
                      }`}
                    >
                      {row.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink-secondary">
                    {formatCompactNumber(row.viewsCount)}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-muted">
                    {formatArticleDate(row.updatedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(row)}
                        title="Toggle featured"
                        className={row.featured ? "text-brass" : "text-ink-muted hover:text-brass"}
                      >
                        <Star className={`h-4 w-4 ${row.featured ? "fill-current" : ""}`} />
                      </button>
                      {row.status === "PUBLISHED" && (
                        <Link
                          href={`/articles/${row.slug}`}
                          target="_blank"
                          title="View live"
                          className="text-ink-muted hover:text-accent"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/articles/${row.id}/edit`}
                        title="Edit article"
                        className="text-ink-muted hover:text-accent"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeArticle(row)}
                        title="Delete article"
                        className="text-ink-muted hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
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
