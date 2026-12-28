import { Suspense } from "react";
import { AdminInquiriesManager } from "@/components/admin-inquiries-manager";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

async function InquiriesLoader() {
  if (!isDatabaseConfigured()) {
    return (
      <p className="border border-rule bg-surface p-6 text-sm text-ink-secondary">
        Connect Neon DB to review contact inquiries.
      </p>
    );
  }
  const inquiries = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <AdminInquiriesManager
      initial={inquiries.map((i) => ({
        id: i.id,
        name: i.name,
        email: i.email,
        subject: i.subject,
        message: i.message,
        status: i.status,
        createdAt: i.createdAt.toISOString(),
      }))}
    />
  );
}

export default function AdminInquiriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">Inbox</p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Contact Inquiries</h1>
      </div>
      <Suspense fallback={<div className="h-48 animate-pulse bg-elevated" />}>
        <InquiriesLoader />
      </Suspense>
    </div>
  );
}
