import { Suspense } from "react";
import { AdminUsersTable } from "@/components/admin-users-table";
import { requireAdmin } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function UsersLoader() {
  const admin = await requireAdmin();
  if (!admin || !isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to manage registered users.
      </p>
    );
  }
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { articles: true } } },
  });
  return (
    <AdminUsersTable
      currentAdminId={admin.userId}
      initial={users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        designation: u.designation,
        createdAt: u.createdAt.toISOString(),
        articlesCount: u._count.articles,
      }))}
    />
  );
}

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          Access Control
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Users &amp; Roles</h1>
      </div>
      <Suspense fallback={<div className="h-48 animate-pulse bg-elevated" />}>
        <UsersLoader />
      </Suspense>
    </div>
  );
}
