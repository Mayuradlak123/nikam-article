"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import type { ArticleListItem, CategorySummary } from "@/lib/sample-data";

interface ArticlesBrowserProps {
  initialArticles: ArticleListItem[];
  categories: CategorySummary[];
  initialCategory?: string;
  initialSort?: "latest" | "popular";
}

export function ArticlesBrowser({
  initialArticles,
  categories,
  initialCategory = "",
  initialSort = "latest",
}: ArticlesBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"latest" | "popular">(initialSort);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialArticles.filter((article) => {
      if (activeCategory && article.category.slug !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.name.toLowerCase().includes(q) ||
        article.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "popular") return b.viewsCount - a.viewsCount;
      return (
        new Date(b.publishedAt ?? b.createdAt).getTime() -
        new Date(a.publishedAt ?? a.createdAt).getTime()
      );
    });
  }, [initialArticles, activeCategory, query, sortBy]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 space-y-5 border-b border-rule pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-lg">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tax sections, GST, CARO, Ind AS, keywords..."
              className="w-full border border-rule-strong bg-surface py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-ink-muted" />
            <span className="font-medium text-ink-secondary">Sort:</span>
            <button
              type="button"
              onClick={() => setSortBy("latest")}
              className={`border px-3 py-1.5 font-medium transition-colors ${
                sortBy === "latest"
                  ? "border-accent bg-accent text-white"
                  : "border-rule text-ink-secondary hover:text-ink"
              }`}
            >
              Latest
            </button>
            <button
              type="button"
              onClick={() => setSortBy("popular")}
              className={`border px-3 py-1.5 font-medium transition-colors ${
                sortBy === "popular"
                  ? "border-accent bg-accent text-white"
                  : "border-rule text-ink-secondary hover:text-ink"
              }`}
            >
              Most Read
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("")}
            className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeCategory === ""
                ? "border-ink bg-ink text-canvas"
                : "border-rule text-ink-secondary hover:border-rule-strong hover:text-ink"
            }`}
          >
            All Topics ({initialArticles.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "border-accent bg-accent text-white"
                  : "border-rule text-ink-secondary hover:border-rule-strong hover:text-ink"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="border border-rule bg-elevated px-6 py-16 text-center">
          <p className="font-serif text-xl text-ink">No matching articles found</p>
          <p className="mt-2 text-sm text-ink-secondary">
            Try clearing your search term or selecting another CA practice area.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("");
            }}
            className="mt-5 border border-rule-strong bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-ink"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
