import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlesBrowser } from "@/components/articles-browser";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getArticles, getPublishedCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "CA Articles Library",
  description:
    "Browse curated Chartered Accountancy articles covering Direct Tax, GST, Statutory Audit, Corporate Law, and Financial Reporting.",
};

async function ArticlesCatalog({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const [articles, categories] = await Promise.all([
    getArticles({ limit: 100 }),
    getPublishedCategories(),
  ]);

  const initialSort = params.sort === "popular" ? "popular" : "latest";

  return (
    <ArticlesBrowser
      initialArticles={articles}
      categories={categories}
      initialCategory={params.category || ""}
      initialSort={initialSort}
    />
  );
}

export default function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
            Knowledge Library
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Chartered Accountancy Articles
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Practical frameworks, statutory calendars, reconciliation playbooks, and analytical
            briefs written for practitioners, CFOs, and CA students.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 animate-pulse bg-elevated" />
              ))}
            </div>
          }
        >
          <ArticlesCatalog searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
