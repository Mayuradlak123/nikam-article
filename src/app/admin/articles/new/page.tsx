import { Suspense } from "react";
import { ArticleEditor } from "@/components/article-editor";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function NewArticleLoader() {
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB in <code className="font-mono text-xs">.env</code> before creating articles.
      </p>
    );
  }
  const categories = await prisma.category.findMany({
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true },
  });
  return <ArticleEditor mode="create" categories={categories} />;
}

export default function NewArticlePage() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse bg-elevated" />}>
      <NewArticleLoader />
    </Suspense>
  );
}
