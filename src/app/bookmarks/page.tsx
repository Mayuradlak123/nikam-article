"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { readLocalBookmarks } from "@/components/bookmark-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { ArticleListItem } from "@/lib/sample-data";

export default function BookmarksPage() {
  const [articles, setArticles] = useState<ArticleListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [allRes, dbBookmarksRes] = await Promise.all([
          fetch("/api/articles?limit=100"),
          fetch("/api/bookmarks"),
        ]);
        const allData = allRes.ok ? await allRes.json() : { articles: [] };
        const dbData = dbBookmarksRes.ok ? await dbBookmarksRes.json() : { slugs: [] };
        const mergedSlugs = new Set<string>([
          ...(dbData.slugs ?? []),
          ...readLocalBookmarks(),
        ]);
        const saved = (allData.articles as ArticleListItem[]).filter((a) =>
          mergedSlugs.has(a.slug)
        );
        setArticles(saved);
      } catch {
        setArticles([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-rule pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
            Personal Library
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-ink">
            Saved Reading List
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            Articles bookmarked on this device or synced to your reader account for quick revision.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-64 animate-pulse bg-elevated" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="border border-rule bg-elevated px-6 py-16 text-center">
            <Bookmark className="mx-auto h-7 w-7 text-ink-muted" />
            <h2 className="mt-4 font-serif text-2xl text-ink">Your reading list is empty</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
              Save any Direct Tax, GST, Audit, or Corporate Law brief while reading to revisit it here anytime.
            </p>
            <Link
              href="/articles"
              className="mt-6 inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Browse Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
