import Link from "next/link";
import { WifiOff, Bookmark, Home } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-5 py-16">
      <div className="max-w-md border border-rule-strong bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center bg-accent-soft text-accent">
          <WifiOff className="h-6 w-6" />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-medium text-ink">
          You&rsquo;re currently offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          This page hasn&rsquo;t been cached on your device yet. Reconnect to load new CA
          briefings, or open previously viewed articles from your reading list.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 bg-accent px-4 py-2 text-xs font-medium text-white"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          <Link
            href="/bookmarks"
            className="inline-flex items-center gap-1.5 border border-rule-strong px-4 py-2 text-xs font-medium text-ink"
          >
            <Bookmark className="h-3.5 w-3.5" />
            Reading List
          </Link>
        </div>
      </div>
    </main>
  );
}
