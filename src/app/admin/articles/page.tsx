import Link from "next/link";
import { Suspense } from "react";
import { AdminArticlesTable } from "@/components/admin-articles-table";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function ArticlesList() {
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to manage articles.
      </p>
    );
  }

  const articles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
    include: { category: { select: { name: true } } },
  });

  const rows = articles.map((a) => ({
    id: a.id,
    title: a.title,
    slug: a.slug,
    status: a.status,
    featured: a.featured,
    viewsCount: a.viewsCount,
    updatedAt: a.updatedAt.toISOString(),
    categoryName: a.category.name,
  }));

  return <AdminArticlesTable initialRows={rows} />;
}

export default function AdminArticlesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
            Content Library
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Manage Articles</h1>
        </div>
        <Link
          href="/admin/articles/new"
          className="bg-accent px-4 py-2 text-xs font-medium text-white hover:bg-accent-hover"
        >
          + New Article
        </Link>
      </div>
      <Suspense fallback={<div className="h-64 animate-pulse bg-elevated" />}>
        <ArticlesList />
      </Suspense>
    </div>
  );
}
