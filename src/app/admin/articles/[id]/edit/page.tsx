import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleEditor } from "@/components/article-editor";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function EditArticleLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to edit articles.
      </p>
    );
  }

  const [article, categories] = await Promise.all([
    prisma.article.findUnique({
      where: { id },
      include: { tags: { select: { name: true } } },
    }),
    prisma.category.findMany({
      orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
      select: { id: true, name: true },
    }),
  ]);

  if (!article) notFound();

  return (
    <ArticleEditor
      mode="edit"
      categories={categories}
      initial={{
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        categoryId: article.categoryId,
        tags: article.tags.map((t) => t.name),
        status: article.status,
        featured: article.featured,
      }}
    />
  );
}

export default function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse bg-elevated" />}>
      <EditArticleLoader params={params} />
    </Suspense>
  );
}
