export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function estimateReadingTime(content: string): number {
  const plain = content
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`~>\-[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plain ? plain.split(" ").filter(Boolean).length : 0;
  return Math.max(1, Math.ceil(words / 210));
}

export function formatArticleDate(input: Date | string | null | undefined): string {
  if (!input) return "Unpublished";
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "Unpublished";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
  return String(num);
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function extractHeadings(content: string): TocHeading[] {
  const headings: TocHeading[] = [];

  // Parse HTML headings (from Tiptap rich editor)
  const htmlMatches = content.matchAll(/<(h[23])\b[^>]*>([\s\S]*?)<\/\1>/gi);
  for (const match of htmlMatches) {
    const level = match[1].toLowerCase() === "h2" ? 2 : 3;
    const text = match[2]
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&nbsp;/g, " ")
      .trim();
    if (text) {
      headings.push({ id: slugify(text), text, level });
    }
  }
  if (headings.length > 0) return headings;

  // Fallback: Parse Markdown headings (seeded articles)
  const lines = content.split("\n");
  for (const rawLine of lines) {
    const line = rawLine.trim();
    const h2 = line.match(/^##\s+(.+)$/);
    const h3 = line.match(/^###\s+(.+)$/);
    if (h2) {
      const text = h2[1].replace(/[`*_]/g, "").trim();
      headings.push({ id: slugify(text), text, level: 2 });
    } else if (h3) {
      const text = h3[1].replace(/[`*_]/g, "").trim();
      headings.push({ id: slugify(text), text, level: 3 });
    }
  }
  return headings;
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export const CURATED_COVERS = [
  { label: "Advisory Desk", url: "/images/hero-desk.jpg" },
  { label: "GST & Compliance", url: "/images/gst-guide.jpg" },
  { label: "Audit & Assurance", url: "/images/audit-assurance.jpg" },
  { label: "Income Tax Library", url: "/images/income-tax.jpg" },
  { label: "Corporate Law", url: "/images/corporate-law.jpg" },
  { label: "Financial Reporting", url: "/images/financial-reporting.jpg" },
] as const;
