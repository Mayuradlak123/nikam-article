"use client";

import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { ImagePlus, Loader2, Save, Send, Trash2 } from "lucide-react";
import { RichTextEditor } from "@/components/rich-text-editor";
import { CURATED_COVERS, estimateReadingTime, slugify } from "@/lib/utils";

interface CategoryOption {
  id: string;
  name: string;
}

interface ArticleEditorProps {
  categories: CategoryOption[];
  mode: "create" | "edit";
  initial?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    categoryId: string;
    tags: string[];
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
    featured: boolean;
  };
}

export function ArticleEditor({ categories, mode, initial }: ArticleEditorProps) {
  const router = useRouter();
  const coverFileRef = useRef<HTMLInputElement | null>(null);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(
    initial?.content ??
      `<h2>Introduction</h2><p>Summarize the statutory update, notification, or practical CA issue here.</p><h3>Key Takeaways</h3><ul><li>Point one</li><li>Point two</li></ul><blockquote><p>Practical compliance tip for finance teams.</p></blockquote>`
  );
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "/images/hero-desk.jpg");
  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverError, setCoverError] = useState("");
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? categories[0]?.id ?? "");
  const [tagsInput, setTagsInput] = useState((initial?.tags ?? []).join(", "));
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED" | "ARCHIVED">(
    initial?.status ?? "DRAFT"
  );
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleCoverUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setCoverError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "covers");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setCoverError(data.error || "Cover upload failed.");
        return;
      }
      setCoverImage(data.url);
    } catch {
      setCoverError("Network error uploading cover image.");
    } finally {
      setUploadingCover(false);
      if (coverFileRef.current) coverFileRef.current.value = "";
    }
  }

  async function submitArticle(targetStatus?: "DRAFT" | "PUBLISHED" | "ARCHIVED") {
    setSaving(true);
    setError("");
    const finalStatus = targetStatus ?? status;
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const endpoint =
        mode === "edit" && initial
          ? `/api/admin/articles/${initial.id}`
          : "/api/admin/articles";
      const method = mode === "edit" ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: slug || slugify(title),
          excerpt,
          content,
          coverImage: coverImage || null,
          categoryId,
          tags,
          status: finalStatus,
          featured,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save article.");
        return;
      }
      router.push("/admin/articles");
      router.refresh();
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial || !confirm("Delete this article permanently?")) return;
    setSaving(true);
    const res = await fetch(`/api/admin/articles/${initial.id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin/articles");
      router.refresh();
    } else {
      setError("Unable to delete article.");
      setSaving(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    submitArticle();
  }

  const readMins = estimateReadingTime(content);

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
        <div>
          <h1 className="font-serif text-3xl font-medium text-ink">
            {mode === "edit" ? "Edit Article" : "Compose New Article"}
          </h1>
          <p className="mt-1 text-xs text-ink-muted">
            Rich WYSIWYG Editor &middot; {readMins} min read &middot; Images upload to Vercel Blob
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === "edit" && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={saving}
              className="inline-flex items-center gap-1.5 border border-danger/40 px-3 py-2 text-xs font-medium text-danger hover:bg-danger/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
          <button
            type="button"
            onClick={() => submitArticle("DRAFT")}
            disabled={saving}
            className="inline-flex items-center gap-1.5 border border-rule-strong bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-ink disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => submitArticle("PUBLISHED")}
            disabled={saving}
            className="inline-flex items-center gap-1.5 bg-accent px-4 py-2 text-xs font-medium text-white hover:bg-accent-hover disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div className="border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Composer Column */}
        <div className="space-y-5 lg:col-span-8">
          <div>
            <label htmlFor="art-title" className="mb-1.5 block text-xs font-medium text-ink">
              Article Title
            </label>
            <input
              id="art-title"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (mode === "create") setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Section 43B(h) MSME Payment Compliance Guide"
              className="w-full border border-rule-strong bg-surface px-4 py-2.5 font-serif text-xl text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="art-excerpt" className="mb-1.5 block text-xs font-medium text-ink">
              Summary / Excerpt
            </label>
            <textarea
              id="art-excerpt"
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Concise two-line overview shown on cards and search results..."
              className="w-full border border-rule-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Article Body
            </label>
            <RichTextEditor value={content} onChange={setContent} />
          </div>
        </div>

        {/* Metadata Sidebar */}
        <div className="space-y-5 lg:col-span-4">
          <div className="space-y-4 border border-rule bg-surface p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Publishing Details
            </h2>

            <div>
              <label htmlFor="art-slug" className="mb-1 block text-xs font-medium text-ink">
                URL Slug
              </label>
              <input
                id="art-slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="w-full border border-rule-strong bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="art-category" className="mb-1 block text-xs font-medium text-ink">
                Category
              </label>
              <select
                id="art-category"
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full border border-rule-strong bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="art-status" className="mb-1 block text-xs font-medium text-ink">
                Status
              </label>
              <select
                id="art-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED" | "ARCHIVED")}
                className="w-full border border-rule-strong bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

            <div>
              <label htmlFor="art-tags" className="mb-1 block text-xs font-medium text-ink">
                Tags (comma-separated)
              </label>
              <input
                id="art-tags"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="GSTR-2B, Section 16, ITC"
                className="w-full border border-rule-strong bg-canvas px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 pt-1 text-xs font-medium text-ink">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
              Feature on landing page
            </label>
          </div>

          <div className="space-y-3 border border-rule bg-surface p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Cover Image (Vercel Blob)
            </h2>
            {coverImage && (
              <img
                src={coverImage}
                alt="Cover preview"
                className="aspect-[16/9] w-full object-cover"
              />
            )}

            <button
              type="button"
              disabled={uploadingCover}
              onClick={() => coverFileRef.current?.click()}
              className="inline-flex w-full items-center justify-center gap-2 border border-dashed border-accent bg-accent-soft px-3 py-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
            >
              {uploadingCover ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImagePlus className="h-4 w-4" />
              )}
              {uploadingCover ? "Uploading to Vercel Blob..." : "Upload Cover Image"}
            </button>
            <input
              ref={coverFileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              onChange={handleCoverUpload}
              className="hidden"
            />
            {coverError && (
              <p className="text-xs text-danger">{coverError}</p>
            )}

            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="Or paste image URL..."
              className="w-full border border-rule-strong bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
            />

            <p className="pt-1 text-[11px] font-medium text-ink-muted">Quick editorial presets:</p>
            <div className="grid grid-cols-2 gap-1.5">
              {CURATED_COVERS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setCoverImage(preset.url)}
                  className={`border px-2 py-1 text-[11px] font-medium transition-colors ${
                    coverImage === preset.url
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-rule text-ink-secondary hover:text-ink"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
