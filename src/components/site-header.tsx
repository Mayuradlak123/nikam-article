"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  Bookmark,
  Download,
  Menu,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { usePwa } from "@/components/pwa-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { href: "/articles", label: "Articles" },
  { href: "/articles?category=direct-tax", label: "Direct Tax" },
  { href: "/articles?category=gst-indirect-tax", label: "GST" },
  { href: "/articles?category=audit-assurance", label: "Audit" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function SiteHeaderInner() {
  const pathname = usePathname();
  const { canInstall, promptInstall } = usePwa();
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (active) setIsAdmin(data.user?.role === "ADMIN");
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Editorial Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink"
          aria-label="Nikam Articles home"
        >
          <span className="flex h-8 w-8 items-center justify-center bg-accent font-serif text-lg font-semibold text-white">
            N
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-medium tracking-tight text-ink">
              Nikam Articles
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-brass">
              CA Journal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/articles"
                ? pathname === "/articles"
                : pathname.startsWith(link.href.split("?")[0]) && link.href !== "/articles";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium transition-colors ${
                  isActive ? "text-accent" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Utility Actions (Open Reader — No Sign In Required) */}
        <div className="flex items-center gap-2">
          <Link
            href="/articles"
            aria-label="Search articles"
            className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/bookmarks"
            aria-label="Saved reading list"
            title="Reading list (saved on this device)"
            className="hidden h-8 w-8 items-center justify-center border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink sm:inline-flex"
          >
            <Bookmark className="h-3.5 w-3.5" />
          </Link>
          <ThemeToggle />

          {canInstall && (
            <button
              type="button"
              onClick={promptInstall}
              className="hidden items-center gap-1.5 border border-accent bg-accent-soft px-2.5 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white xl:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </button>
          )}

          {isAdmin && (
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 bg-accent px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-rule bg-surface px-5 py-4 lg:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-rule pb-2.5 text-sm font-medium text-ink-secondary hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/bookmarks"
              onClick={() => setMobileOpen(false)}
              className="border-b border-rule pb-2.5 text-sm font-medium text-ink-secondary hover:text-ink"
            >
              Reading List
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Dashboard
              </Link>
            )}
            {canInstall && (
              <button
                type="button"
                onClick={promptInstall}
                className="inline-flex w-fit items-center gap-1.5 bg-accent px-3 py-2 text-xs font-medium text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Install App
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteHeader() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-30 border-b border-rule bg-canvas/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-accent font-serif text-lg font-semibold text-white">
                N
              </span>
              <span className="font-serif text-lg font-medium tracking-tight text-ink">
                Nikam Articles
              </span>
            </div>
          </div>
        </header>
      }
    >
      <SiteHeaderInner />
    </Suspense>
  );
}
