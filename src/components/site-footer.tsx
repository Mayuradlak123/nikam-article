import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-elevated">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-accent font-serif text-lg font-semibold text-white">
                N
              </span>
              <span className="font-serif text-xl font-medium tracking-tight text-ink">
                Nikam Articles
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Independent Chartered Accountancy commentary on Direct Taxation, GST compliance,
              Statutory Audit, Corporate Law, and Financial Reporting for finance leaders and practitioners.
            </p>
            <p className="text-xs text-ink-muted">
              Educational publication only. Not a substitute for formal professional or legal advice.
            </p>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Topics
            </h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li><Link href="/articles?category=direct-tax" className="hover:text-accent">Direct Tax</Link></li>
              <li><Link href="/articles?category=gst-indirect-tax" className="hover:text-accent">GST &amp; Indirect Tax</Link></li>
              <li><Link href="/articles?category=audit-assurance" className="hover:text-accent">Audit &amp; Assurance</Link></li>
              <li><Link href="/articles?category=corporate-law" className="hover:text-accent">Corporate Law</Link></li>
              <li><Link href="/articles?category=financial-reporting" className="hover:text-accent">Financial Reporting</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Publication
            </h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li><Link href="/articles" className="hover:text-accent">All Articles</Link></li>
              <li><Link href="/bookmarks" className="hover:text-accent">Reading List</Link></li>
              <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact Desk</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Portals
            </h3>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li><Link href="/login" className="hover:text-accent">Reader Sign In</Link></li>
              <li><Link href="/register" className="hover:text-accent">Create Reader Account</Link></li>
              <li><Link href="/admin" className="hover:text-accent">Admin Editorial Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 Nikam Articles. All rights reserved.</p>
          <p>Installable Progressive Web App &middot; Crafted for focused reading</p>
        </div>
      </div>
    </footer>
  );
}
