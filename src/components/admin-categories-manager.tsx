"use client";

import { FormEvent, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  accentColor: string;
  displayOrder: number;
  articlesCount: number;
}

export function AdminCategoriesManager({ initial }: { initial: CategoryRow[] }) {
  const [categories, setCategories] = useState(initial);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [accentColor, setAccentColor] = useState("#0f4c45");
  const [error, setError] = useState("");

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        description,
        accentColor,
        displayOrder: categories.length + 1,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to create category.");
      return;
    }
    setCategories((prev) => [
      ...prev,
      {
        id: data.category.id,
        name: data.category.name,
        slug: data.category.slug,
        description: data.category.description,
        accentColor: data.category.accentColor,
        displayOrder: data.category.displayOrder,
        articlesCount: 0,
      },
    ]);
    setName("");
    setDescription("");
  }

  async function handleDelete(id: string) {
    setError("");
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Cannot delete category.");
      return;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleCreate}
        className="space-y-4 border border-rule bg-surface p-5 lg:col-span-4 lg:self-start"
      >
        <h2 className="font-serif text-xl font-medium text-ink">Add Category</h2>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. FEMA & International Tax"
            className="w-full border border-rule-strong bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink">Description</label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short summary..."
            className="w-full border border-rule-strong bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink">Accent Color</label>
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="h-9 w-16 cursor-pointer border border-rule-strong bg-canvas p-1"
          />
        </div>
        {error && <p className="text-xs text-danger">{error}</p>}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 bg-accent px-4 py-2 text-xs font-medium text-white hover:bg-accent-hover"
        >
          <Plus className="h-3.5 w-3.5" />
          Create Category
        </button>
      </form>

      <div className="overflow-x-auto border border-rule bg-surface lg:col-span-8">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rule bg-elevated text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Articles</th>
              <th className="px-4 py-3 text-right">Remove</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    <div>
                      <p className="font-medium text-ink">{cat.name}</p>
                      {cat.description && (
                        <p className="text-xs text-ink-muted">{cat.description}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-secondary">{cat.slug}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-secondary">
                  {cat.articlesCount}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    aria-label={`Delete ${cat.name}`}
                    className="text-ink-muted hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
