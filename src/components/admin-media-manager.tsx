"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Check, Copy, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { formatArticleDate } from "@/lib/utils";

interface BlobAsset {
  url: string;
  pathname: string;
  size: number;
  uploadedAt: string;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function AdminMediaManager() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [blobs, setBlobs] = useState<BlobAsset[]>([]);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadMedia() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      setConfigured(data.configured !== false);
      setBlobs(data.blobs ?? []);
      if (data.message) setMessage(data.message);
    } catch {
      setError("Failed to fetch Vercel Blob media library.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedia();
  }, []);

  async function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "media");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return;
      }

      setBlobs((prev) => [
        {
          url: data.url,
          pathname: data.pathname,
          size: data.size,
          uploadedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setConfigured(true);
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleDelete(url: string) {
    if (!confirm("Delete this image from Vercel Blob storage?")) return;
    const res = await fetch("/api/admin/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    if (res.ok) {
      setBlobs((prev) => prev.filter((b) => b.url !== url));
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Unable to delete image.");
    }
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url).catch(() => {});
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(""), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-rule bg-surface p-5">
        <div className="space-y-1">
          <h2 className="font-serif text-xl font-medium text-ink">Vercel Blob Storage</h2>
          <p className="text-xs text-ink-secondary">
            Upload JPG, PNG, WebP, GIF, or AVIF images (up to 5 MB each) for covers and inline article media.
          </p>
        </div>

        <div>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 bg-accent px-4 py-2 text-xs font-medium text-white hover:bg-accent-hover disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImagePlus className="h-4 w-4" />
            )}
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            onChange={handleUpload}
            className="hidden"
          />
        </div>
      </div>

      {!configured && message && (
        <div className="border border-brass/50 bg-brass-soft px-4 py-3 text-xs text-ink-secondary">
          {message}
        </div>
      )}

      {error && (
        <div className="border border-danger/30 bg-danger/10 px-4 py-3 text-xs text-danger">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-52 animate-pulse bg-elevated" />
          ))}
        </div>
      ) : blobs.length === 0 ? (
        <div className="border border-rule bg-surface px-6 py-16 text-center text-sm text-ink-muted">
          No images uploaded to Vercel Blob yet.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blobs.map((asset) => (
            <div key={asset.url} className="flex flex-col border border-rule bg-surface">
              <div className="aspect-[16/10] overflow-hidden bg-elevated">
                <img
                  src={asset.url}
                  alt={asset.pathname}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                <div className="min-w-0">
                  <p className="truncate font-mono text-[11px] text-ink">
                    {asset.pathname.split("/").pop()}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {formatBytes(asset.size)} &middot; {formatArticleDate(asset.uploadedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(asset.url)}
                    className="inline-flex flex-1 items-center justify-center gap-1 border border-rule px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent"
                  >
                    {copiedUrl === asset.url ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(asset.url)}
                    aria-label="Delete asset"
                    className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink-muted hover:border-danger hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
