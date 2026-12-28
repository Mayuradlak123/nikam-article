import { Suspense } from "react";
import { AdminSubscribersTable } from "@/components/admin-subscribers-table";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function SubscribersLoader() {
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to view newsletter subscribers.
      </p>
    );
  }
  const rows = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <AdminSubscribersTable
      rows={rows.map((r) => ({
        id: r.id,
        email: r.email,
        name: r.name,
        active: r.active,
        createdAt: r.createdAt.toISOString(),
      }))}
    />
  );
}

export default function AdminSubscribersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">Audience</p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Newsletter Subscribers</h1>
      </div>
      <Suspense fallback={<div className="h-48 animate-pulse bg-elevated" />}>
        <SubscribersLoader />
      </Suspense>
    </div>
  );
}
