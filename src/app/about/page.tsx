import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Landmark, Scale, ShieldCheck, TrendingUp } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Nikam Articles — an independent Chartered Accountancy knowledge platform focused on Indian taxation, GST, audit assurance, and corporate compliance.",
};

const PRACTICE_AREAS = [
  {
    icon: Landmark,
    title: "Direct Taxation",
    description:
      "Income Tax Act strategy, corporate tax assessments, Form 3CD tax audits, TDS compliance, and capital gains restructuring.",
  },
  {
    icon: FileText,
    title: "GST & Indirect Tax",
    description:
      "Monthly GSTR-2B reconciliation, Input Tax Credit safeguards, e-invoicing workflows, and annual GSTR-9 / 9C reviews.",
  },
  {
    icon: ShieldCheck,
    title: "Audit & Assurance",
    description:
      "Statutory audit preparedness, CARO 2020 documentation, Rule 11(g) edit-log readiness, and internal financial controls.",
  },
  {
    icon: Scale,
    title: "Corporate Law & MCA",
    description:
      "Companies Act 2013 governance calendars, board procedures, statutory registers, and annual MCA filing guidance.",
  },
  {
    icon: TrendingUp,
    title: "Financial Reporting",
    description:
      "Ind AS transition playbooks, Schedule III disclosures, lease accounting, and CFO-grade management reporting.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-rule">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                About Nikam Articles
              </p>
              <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
                Clarity over jargon in Indian finance &amp; compliance.
              </h1>
              <p className="text-base leading-relaxed text-ink-secondary">
                Statutory circulars and accounting standards are often dense and fragmented.
                Nikam Articles was built as a calm, dependable digital journal where Chartered
                Accountants, founders, finance controllers, and students can find structured
                checklists, reconciliation frameworks, and timely commentary.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
                >
                  Read the Journal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-ink"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="overflow-hidden bg-elevated lg:col-span-6">
              <img
                src="/images/corporate-law.jpg"
                alt="Minimalist Chartered Accountancy advisory boardroom"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
              Core Coverage
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Five pillars of modern CA practice
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="border-t border-rule-strong pt-6">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-4 font-serif text-xl font-medium text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
