"use client";

import { useEffect, useState } from "react";
import { Bookmark, Heart, Share2, Check } from "lucide-react";

const STORAGE_KEY = "nikam_saved_slugs";
const LIKED_KEY = "nikam_liked_slugs";

export function readLocalBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeLocalBookmarks(slugs: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(new Set(slugs))));
  } catch {}
}

function readLikedSlugs(): string[] {
  try {
    const raw = localStorage.getItem(LIKED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLikedSlugs(slugs: string[]) {
  try {
    localStorage.setItem(LIKED_KEY, JSON.stringify(Array.from(new Set(slugs))));
  } catch {}
}

interface ArticleEngagementProps {
  slug: string;
  title: string;
  initialLikes: number;
}

export function ArticleEngagement({ slug, title, initialLikes }: ArticleEngagementProps) {
  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(initialLikes);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSaved(readLocalBookmarks().includes(slug));
    const alreadyLiked = readLikedSlugs().includes(slug);
    setLiked(alreadyLiked);
    if (alreadyLiked) {
      setLikesCount(initialLikes + 1);
    }
  }, [slug, initialLikes]);

  function toggleBookmark() {
    const next = !saved;
    setSaved(next);

    const local = readLocalBookmarks();
    if (next) {
      writeLocalBookmarks([slug, ...local]);
    } else {
      writeLocalBookmarks(local.filter((s) => s !== slug));
    }
  }

  function toggleLike() {
    const next = !liked;
    setLiked(next);
    setLikesCount((c) => (next ? c + 1 : Math.max(0, c - 1)));

    const list = readLikedSlugs();
    if (next) {
      writeLikedSlugs([slug, ...list]);
    } else {
      writeLikedSlugs(list.filter((s) => s !== slug));
    }
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggleBookmark}
        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
          saved
            ? "border-accent bg-accent-soft text-accent"
            : "border-rule text-ink-secondary hover:border-rule-strong hover:text-ink"
        }`}
      >
        <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
        {saved ? "Saved" : "Save"}
      </button>

      <button
        type="button"
        onClick={toggleLike}
        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
          liked
            ? "border-brass bg-brass-soft text-brass"
            : "border-rule text-ink-secondary hover:border-rule-strong hover:text-ink"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
        {likesCount}
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 border border-rule px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Share2 className="h-3.5 w-3.5" />}
        {copied ? "Copied link" : "Share"}
      </button>
    </div>
  );
}
