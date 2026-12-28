"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  PlusSquare,
  Users,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/articles", label: "Articles", icon: FileText, exact: false },
  { href: "/admin/articles/new", label: "New Article", icon: PlusSquare, exact: true },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon, exact: false },
  { href: "/admin/categories", label: "Categories", icon: FolderTree, exact: false },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare, exact: false },
  { href: "/admin/subscribers", label: "Subscribers", icon: Mail, exact: false },
  { href: "/admin/users", label: "Users", icon: Users, exact: false },
];

export function AdminShell({
  adminName,
  children,
}: {
  adminName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-rule bg-surface md:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-rule px-5">
          <span className="flex h-8 w-8 items-center justify-center bg-accent font-serif text-lg font-semibold text-white">
            N
          </span>
          <div className="leading-none">
            <p className="font-serif text-base font-medium text-ink">Nikam Admin</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-brass">Editorial CMS</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href) &&
                !(item.href === "/admin/articles" && pathname === "/admin/articles/new");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:bg-elevated hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-rule p-4">
          <p className="truncate text-xs font-medium text-ink">{adminName}</p>
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-ink-secondary hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-xs text-danger hover:underline"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-rule bg-surface px-5 md:px-8">
          <div className="flex items-center gap-3 overflow-x-auto md:hidden">
            <Link href="/admin" className="font-serif text-base font-semibold text-accent">
              Admin
            </Link>
            <Link href="/admin/articles" className="text-xs text-ink-secondary">
              Articles
            </Link>
            <Link href="/admin/articles/new" className="text-xs text-ink-secondary">
              New
            </Link>
            <Link href="/admin/inquiries" className="text-xs text-ink-secondary">
              Inquiries
            </Link>
          </div>
          <p className="hidden text-xs font-medium uppercase tracking-[0.14em] text-ink-muted md:block">
            Nikam Articles &middot; Management Console
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/articles/new"
              className="bg-accent px-3 py-1.5 text-xs font-medium text-white hover:bg-accent-hover"
            >
              + Write Article
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
