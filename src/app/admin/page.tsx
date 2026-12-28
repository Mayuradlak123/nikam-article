import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Database,
  Eye,
  FileText,
  Mail,
  MessageSquare,
  Users,
} from "lucide-react";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { formatArticleDate, formatCompactNumber } from "@/lib/utils";

async function AdminOverviewContent() {
  if (!isDatabaseConfigured()) {
    return (
      <div className="border border-brass/50 bg-brass-soft p-6">
        <div className="flex items-start gap-3">
          <Database className="mt-0.5 h-5 w-5 text-brass" />
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-medium text-ink">
              Connect Neon PostgreSQL to activate CMS
            </h1>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Add your Neon pooled <code className="font-mono text-xs">DATABASE_URL</code> and{" "}
              <code className="font-mono text-xs">DIRECT_URL</code> to <code className="font-mono text-xs">.env</code>,
              then run <code className="font-mono text-xs">npm run db:migrate:deploy &amp;&amp; npm run db:seed</code>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const [
    publishedCount,
    draftCount,
    viewsAgg,
    usersCount,
    subscribersCount,
    unreadInquiriesCount,
    recentArticles,
    recentInquiries,
  ] = await Promise.all([
    prisma.article.count({ where: { status: "PUBLISHED" } }),
    prisma.article.count({ where: { status: "DRAFT" } }),
    prisma.article.aggregate({ _sum: { viewsCount: true } }),
    prisma.user.count(),
    prisma.newsletterSubscriber.count({ where: { active: true } }),
    prisma.contactInquiry.count({ where: { status: "NEW" } }),
    prisma.article.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: { category: { select: { name: true } } },
    }),
    prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
  ]);

  const stats = [
    { label: "Published Articles", value: publishedCount, icon: FileText, sub: `${draftCount} drafts` },
    { label: "Total Reads", value: formatCompactNumber(viewsAgg._sum.viewsCount ?? 0), icon: Eye, sub: "All-time views" },
    { label: "Registered Users", value: usersCount, icon: Users, sub: "Admins & readers" },
    { label: "Subscribers", value: subscribersCount, icon: Mail, sub: "Weekly briefing" },
    { label: "New Inquiries", value: unreadInquiriesCount, icon: MessageSquare, sub: "Awaiting reply" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
            Dashboard
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Editorial Overview</h1>
        </div>
        <div className="inline-flex items-center gap-2 border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
          <Database className="h-3.5 w-3.5" />
          Neon DB Connected
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(({ label, value, icon: Icon, sub }) => (
          <div key={label} className="border border-rule bg-surface p-4">
            <div className="flex items-center justify-between text-ink-muted">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">{label}</span>
              <Icon className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-serif text-3xl font-medium text-ink">{value}</p>
            <p className="mt-1 text-xs text-ink-muted">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Recent Articles */}
        <section className="border border-rule bg-surface lg:col-span-7">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="font-serif text-xl font-medium text-ink">Recently Updated Articles</h2>
            <Link href="/admin/articles" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-rule">
            {recentArticles.length === 0 ? (
              <p className="px-5 py-8 text-sm text-ink-muted">No articles yet. Create your first CA brief!</p>
            ) : (
              recentArticles.map((article) => (
                <div key={article.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/articles/${article.id}/edit`}
                      className="block truncate font-medium text-ink hover:text-accent"
                    >
                      {article.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {article.category.name} &middot; {formatArticleDate(article.updatedAt)} &middot;{" "}
                      {formatCompactNumber(article.viewsCount)} views
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                      article.status === "PUBLISHED"
                        ? "bg-accent-soft text-accent"
                        : "bg-elevated text-ink-secondary"
                    }`}
                  >
                    {article.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Recent Inquiries */}
        <section className="border border-rule bg-surface lg:col-span-5">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="font-serif text-xl font-medium text-ink">Recent Inquiries</h2>
            <Link href="/admin/inquiries" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
              Open inbox <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-rule">
            {recentInquiries.length === 0 ? (
              <p className="px-5 py-8 text-sm text-ink-muted">No inquiries received yet.</p>
            ) : (
              recentInquiries.map((inq) => (
                <div key={inq.id} className="space-y-1 px-5 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-ink">{inq.subject}</p>
                    {inq.status === "NEW" && (
                      <span className="shrink-0 bg-brass-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase text-brass">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-ink-muted">
                    {inq.name} &middot; {formatArticleDate(inq.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse bg-elevated" />}>
      <AdminOverviewContent />
    </Suspense>
  );
}
