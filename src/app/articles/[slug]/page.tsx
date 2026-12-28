import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock, Eye } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { ArticleReader } from "@/components/article-reader";
import { ArticleEngagement } from "@/components/bookmark-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getArticleBySlug, getRelatedArticles } from "@/lib/data";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { addHeadingIds, isHtmlContent, sanitizeRichHtml } from "@/lib/sanitize";
import {
  extractHeadings,
  formatArticleDate,
  formatCompactNumber,
  getInitials,
  slugify,
} from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

async function ArticleBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.status !== "PUBLISHED") {
    notFound();
  }

  if (isDatabaseConfigured()) {
    prisma.article
      .update({
        where: { id: article.id },
        data: { viewsCount: { increment: 1 } },
      })
      .catch(() => {});
  }

  const htmlMode = isHtmlContent(article.content);
  const renderedContent = htmlMode
    ? addHeadingIds(sanitizeRichHtml(article.content), slugify)
    : article.content;
  const headings = extractHeadings(renderedContent);
  const related = await getRelatedArticles(article.slug, article.category.slug, 3);

  return (
    <article className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
      <Link
        href="/articles"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to all articles
      </Link>

      {/* Header */}
      <header className="max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
          <Link
            href={`/articles?category=${article.category.slug}`}
            className="text-accent hover:underline"
          >
            {article.category.name}
          </Link>
          <span className="text-rule-strong">&bull;</span>
          <span className="font-normal text-ink-muted">
            {formatArticleDate(article.publishedAt ?? article.createdAt)}
          </span>
        </div>

        <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-5xl">
          {article.title}
        </h1>

        <p className="text-lg leading-relaxed text-ink-secondary">{article.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-rule py-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-accent font-serif text-xs font-semibold text-white">
                {getInitials(article.author.name)}
              </span>
              <div>
                <p className="font-medium text-ink">{article.author.name}</p>
                {article.author.designation && (
                  <p className="text-[11px] text-ink-muted">{article.author.designation}</p>
                )}
              </div>
            </div>
            <span className="hidden text-rule-strong sm:inline">|</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTimeMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {formatCompactNumber(article.viewsCount)} views
            </span>
          </div>

          <ArticleEngagement
            slug={article.slug}
            title={article.title}
            initialLikes={article._count?.likes ?? 0}
          />
        </div>
      </header>

      {/* Cover Image */}
      {article.coverImage && (
        <figure className="my-10 overflow-hidden bg-elevated">
          <img
            src={article.coverImage}
            alt={article.title}
            className="aspect-[16/8] w-full object-cover"
          />
        </figure>
      )}

      {/* Rich HTML or Markdown Body + Sticky TOC */}
      <div className="mt-10">
        <ArticleReader content={renderedContent} isHtml={htmlMode} headings={headings} />
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-rule pt-6">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Tags
          </span>
          {article.tags.map((tag) => (
            <span
              key={tag.id}
              className="border border-rule bg-elevated px-2.5 py-1 text-xs text-ink-secondary"
            >
              {tag.name}
            </span>
          ))}
        </div>
      )}

      {/* Author Bio Box */}
      <div className="mt-10 border border-rule bg-elevated p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent font-serif text-lg font-semibold text-white">
            {getInitials(article.author.name)}
          </span>
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
              About the Author
            </p>
            <h3 className="font-serif text-xl font-medium text-ink">{article.author.name}</h3>
            {article.author.designation && (
              <p className="text-xs font-medium text-ink-secondary">
                {article.author.designation}
              </p>
            )}
            {article.author.bio && (
              <p className="pt-1 text-sm leading-relaxed text-ink-secondary">
                {article.author.bio}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-rule-strong pt-12">
          <h2 className="mb-8 font-serif text-2xl font-medium tracking-tight text-ink">
            Continue Reading
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-5 py-16">
              <div className="h-10 w-3/4 animate-pulse bg-elevated" />
              <div className="mt-4 h-6 w-1/2 animate-pulse bg-elevated" />
              <div className="mt-8 aspect-[16/8] animate-pulse bg-elevated" />
            </div>
          }
        >
          <ArticleBody params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
