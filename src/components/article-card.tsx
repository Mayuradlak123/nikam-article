import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ArticleListItem } from "@/lib/sample-data";
import { formatArticleDate } from "@/lib/utils";

interface ArticleCardProps {
  article: ArticleListItem;
  variant?: "default" | "compact" | "featured";
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const cover = article.coverImage || "/images/hero-desk.jpg";

  if (variant === "featured") {
    return (
      <article className="group grid gap-6 border-b border-rule pb-8 md:grid-cols-12 md:items-center">
        <Link
          href={`/articles/${article.slug}`}
          className="relative aspect-[16/10] overflow-hidden bg-elevated md:col-span-6"
        >
          <img
            src={cover}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>
        <div className="space-y-3 md:col-span-6 md:pl-4">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
            <Link
              href={`/articles?category=${article.category.slug}`}
              className="text-accent hover:underline"
            >
              {article.category.name}
            </Link>
            <span className="text-rule-strong">&bull;</span>
            <span className="text-ink-muted">Featured Brief</span>
          </div>
          <h3 className="font-serif text-2xl font-medium leading-tight tracking-tight text-ink sm:text-3xl">
            <Link href={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
              {article.title}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-ink-muted">
            <span>{article.author.name}</span>
            <span>&middot;</span>
            <span>{formatArticleDate(article.publishedAt ?? article.createdAt)}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readingTimeMinutes} min read
            </span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex flex-col justify-between border-b border-rule py-5 last:border-b-0">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span className="text-accent">{article.category.name}</span>
            <span className="font-normal text-ink-muted">
              {formatArticleDate(article.publishedAt ?? article.createdAt)}
            </span>
          </div>
          <h3 className="font-serif text-lg font-medium leading-snug text-ink">
            <Link href={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
              {article.title}
            </Link>
          </h3>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-ink-muted">
          <span>{article.readingTimeMinutes} min read</span>
          <Link
            href={`/articles/${article.slug}`}
            className="inline-flex items-center gap-0.5 font-medium text-ink-secondary transition-colors group-hover:text-accent"
          >
            Read <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border-b border-rule pb-6">
      <Link
        href={`/articles/${article.slug}`}
        className="relative mb-4 block aspect-[16/10] overflow-hidden bg-elevated"
      >
        <img
          src={cover}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col">
        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
          <Link
            href={`/articles?category=${article.category.slug}`}
            className="text-accent hover:underline"
          >
            {article.category.name}
          </Link>
          <span className="font-normal tracking-normal text-ink-muted">
            {article.readingTimeMinutes} min read
          </span>
        </div>
        <h3 className="font-serif text-xl font-medium leading-snug tracking-tight text-ink">
          <Link href={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between pt-2 text-xs text-ink-muted">
          <span>{formatArticleDate(article.publishedAt ?? article.createdAt)}</span>
          <Link
            href={`/articles/${article.slug}`}
            className="inline-flex items-center gap-1 font-medium text-ink transition-colors group-hover:text-accent"
          >
            Read brief <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
