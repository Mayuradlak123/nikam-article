"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify, type TocHeading } from "@/lib/utils";

interface ArticleReaderProps {
  content: string;
  isHtml?: boolean;
  headings: TocHeading[];
}

function nodeToText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: React.ReactNode } }).props;
    return nodeToText(props?.children);
  }
  return "";
}

export function ArticleReader({ content, isHtml = false, headings }: ArticleReaderProps) {
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sizeClass =
    fontSize === "sm" ? "prose-sm" : fontSize === "lg" ? "prose-lg" : "";

  return (
    <>
      {/* Reading progress hairline */}
      <div className="fixed left-0 right-0 top-16 z-30 h-[2px] bg-transparent">
        <div
          className="h-full bg-accent transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        {/* Main Editorial Body */}
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-center justify-between border-b border-rule pb-3 text-xs text-ink-muted">
            <span>Reading view</span>
            <div className="flex items-center gap-1">
              <span className="mr-1.5">Text size</span>
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  aria-label={`Set text size ${sz}`}
                  className={`border px-2 py-0.5 font-serif transition-colors ${
                    fontSize === sz
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-rule text-ink-secondary hover:text-ink"
                  } ${sz === "sm" ? "text-xs" : sz === "lg" ? "text-base" : "text-sm"}`}
                >
                  A
                </button>
              ))}
            </div>
          </div>

          {isHtml ? (
            <div
              className={`article-prose ${sizeClass}`}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <div className={`article-prose ${sizeClass}`}>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ children }) => {
                    const id = slugify(nodeToText(children));
                    return <h2 id={id}>{children}</h2>;
                  },
                  h3: ({ children }) => {
                    const id = slugify(nodeToText(children));
                    return <h3 id={id}>{children}</h3>;
                  },
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {/* Sticky Table of Contents */}
        <aside className="hidden lg:col-span-4 lg:block">
          {headings.length > 0 && (
            <div className="sticky top-24 border-l border-rule pl-6">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                In This Article
              </p>
              <nav className="space-y-2.5" aria-label="Table of contents">
                {headings.map((h) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    className={`block text-[13px] leading-snug transition-colors hover:text-accent ${
                      h.level === 3
                        ? "pl-3 text-ink-muted"
                        : "font-medium text-ink-secondary"
                    }`}
                  >
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
