import { Suspense } from "react";
import { AdminCategoriesManager } from "@/components/admin-categories-manager";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function CategoriesLoader() {
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to manage categories.
      </p>
    );
  }
  const categories = await prisma.category.findMany({
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
    include: { _count: { select: { articles: true } } },
  });
  return (
    <AdminCategoriesManager
      initial={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        accentColor: c.accentColor,
        displayOrder: c.displayOrder,
        articlesCount: c._count.articles,
      }))}
    />
  );
}

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          Taxonomy
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Practice Area Categories</h1>
      </div>
      <Suspense fallback={<div className="h-64 animate-pulse bg-elevated" />}>
        <CategoriesLoader />
      </Suspense>
    </div>
  );
}
