import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { isHtmlContent, sanitizeRichHtml } from "@/lib/sanitize";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { articleSchema } from "@/lib/validation";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await context.params;
  const article = await prisma.article.findUnique({
    where: { id },
    include: { category: true, tags: true },
  });
  if (!article) return NextResponse.json({ error: "Article not found" }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await context.params;
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Article not found" }, { status: 404 });

  try {
    const body = await request.json();

    // Fast status or featured toggle support
    if (Object.keys(body).every((k) => k === "status" || k === "featured")) {
      const nextStatus = body.status ?? existing.status;
      const updated = await prisma.article.update({
        where: { id },
        data: {
          status: nextStatus,
          featured: typeof body.featured === "boolean" ? body.featured : existing.featured,
          publishedAt:
            nextStatus === "PUBLISHED" && !existing.publishedAt
              ? new Date()
              : existing.publishedAt,
        },
      });
      return NextResponse.json({ article: updated });
    }

    const parsed = articleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid article fields" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const requestedSlug = slugify(data.slug || data.title);
    let finalSlug = existing.slug;
    if (requestedSlug && requestedSlug !== existing.slug) {
      const conflict = await prisma.article.findUnique({
        where: { slug: requestedSlug },
        select: { id: true },
      });
      if (!conflict || conflict.id === id) {
        finalSlug = requestedSlug;
      } else {
        return NextResponse.json({ error: "That slug is already used by another article." }, { status: 409 });
      }
    }

    const tagConnects = [];
    for (const rawTag of data.tags ?? []) {
      const name = rawTag.trim();
      const tagSlug = slugify(name);
      if (!name || !tagSlug) continue;
      const tag = await prisma.tag.upsert({
        where: { slug: tagSlug },
        update: {},
        create: { name, slug: tagSlug },
      });
      tagConnects.push({ id: tag.id });
    }

    const safeContent = isHtmlContent(data.content)
      ? sanitizeRichHtml(data.content)
      : data.content;

    const updated = await prisma.article.update({
      where: { id },
      data: {
        title: data.title,
        slug: finalSlug,
        excerpt: data.excerpt,
        content: safeContent,
        coverImage: data.coverImage || null,
        categoryId: data.categoryId,
        status: data.status,
        featured: data.featured,
        readingTimeMinutes: estimateReadingTime(safeContent),
        publishedAt:
          data.status === "PUBLISHED"
            ? existing.publishedAt ?? new Date()
            : existing.publishedAt,
        tags: {
          set: [],
          connect: tagConnects,
        },
      },
      include: { category: true, tags: true },
    });

    return NextResponse.json({ article: updated });
  } catch (err) {
    console.error("Update article error:", err);
    return NextResponse.json({ error: "Unable to update article." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await context.params;
  await prisma.article.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
