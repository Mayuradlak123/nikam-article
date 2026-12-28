import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen, ShieldCheck, Smartphone } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getArticles, getPublishedCategories } from "@/lib/data";
import { formatArticleDate } from "@/lib/utils";

async function HomeContent() {
  const [featuredArticles, latestArticles, categories] = await Promise.all([
    getArticles({ featuredOnly: true, limit: 3 }),
    getArticles({ sort: "latest", limit: 6 }),
    getPublishedCategories(),
  ]);

  const leadArticle = featuredArticles[0] ?? latestArticles[0];
  const sideBriefs = latestArticles
    .filter((a) => a.slug !== leadArticle?.slug)
    .slice(0, 3);
  const spotlightArticle = featuredArticles[1];
  const gridArticles = latestArticles.slice(0, 6);

  return (
    <main>
      {/* Editorial Hero */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Lead Story */}
            <div className="lg:col-span-8">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                Chartered Accountancy Journal &middot; Direct Tax, GST &amp; Audit
              </p>
              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.4rem]">
                Clear, practical commentary for India&rsquo;s finance &amp; tax leaders.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Deep dives on GST reconciliation, Income Tax strategy, statutory audit readiness,
                Ind AS reporting, and corporate compliance — distilled by practitioners.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  Browse All Articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  About the Journal
                </Link>
              </div>

              {leadArticle && (
                <div className="mt-10">
                  <Link
                    href={`/articles/${leadArticle.slug}`}
                    className="group block overflow-hidden bg-elevated"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={leadArticle.coverImage || "/images/hero-desk.jpg"}
                        alt={leadArticle.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <span className="text-accent">{leadArticle.category.name}</span>
                    <span className="text-rule-strong">&bull;</span>
                    <span className="font-normal text-ink-muted">
                      {formatArticleDate(leadArticle.publishedAt ?? leadArticle.createdAt)}
                    </span>
                    <span className="text-rule-strong">&bull;</span>
                    <span className="font-normal text-ink-muted">
                      {leadArticle.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
                    <Link href={`/articles/${leadArticle.slug}`} className="hover:text-accent">
                      {leadArticle.title}
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                    {leadArticle.excerpt}
                  </p>
                </div>
              )}
            </div>

            {/* Right Sidebar Rail: Recent Dispatches */}
            <aside className="border-t border-rule pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="mb-2 flex items-center justify-between border-b border-rule-strong pb-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Latest Dispatches
                </h2>
                <Link
                  href="/articles"
                  className="text-xs font-medium text-accent hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="divide-y divide-rule">
                {sideBriefs.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="compact" />
                ))}
              </div>

              <div className="mt-8 bg-elevated p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                  Reader Experience
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink">
                  Read anywhere, even offline
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Install Nikam Articles as a Progressive Web App on mobile or desktop and bookmark
                  key circulars and checklists for instant offline reference.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
                  <li className="flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-accent" />
                    Distraction-free serif typography
                  </li>
                  <li className="flex items-center gap-2">
                    <Smartphone className="h-3.5 w-3.5 text-accent" />
                    Installable mobile &amp; desktop PWA
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                    Reviewed by Chartered Accountants
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Topic Strip */}
      <section className="border-b border-rule bg-elevated">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Explore Practice Areas
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/articles?category=${cat.slug}`}
                  className="text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  {cat.name}
                  {typeof cat._count?.articles === "number" && (
                    <span className="ml-1.5 font-mono text-[11px] text-ink-muted">
                      {cat._count.articles}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight Featured Article */}
      {spotlightArticle && (
        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-rule-strong pb-3">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
                Editor&rsquo;s Selection
              </h2>
              <Link href="/articles?sort=popular" className="text-xs font-medium text-accent hover:underline">
                Most read &rarr;
              </Link>
            </div>
            <ArticleCard article={spotlightArticle} variant="featured" />
          </div>
        </section>
      )}

      {/* Full Article Grid */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-3 border-b border-rule-strong pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Archive &amp; Briefings
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-ink">
                Recent CA Articles
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              Explore full archive
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Briefing */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 border border-rule-strong bg-canvas p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Weekly Dispatch
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
                Stay ahead of circulars, due dates &amp; rulings
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                One concise briefing every Monday covering Income Tax updates, GST council
                notifications, and audit checklists — zero noise.
              </p>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function HomeSkeleton() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
      <div className="h-10 w-2/3 animate-pulse bg-elevated" />
      <div className="mt-4 h-5 w-1/2 animate-pulse bg-elevated" />
      <div className="mt-8 aspect-[16/9] w-full animate-pulse bg-elevated lg:w-2/3" />
    </main>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="flex-1">
        <Suspense fallback={<HomeSkeleton />}>
          <HomeContent />
        </Suspense>
      </div>
      <SiteFooter />
    </div>
  );
}
