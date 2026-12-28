import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { isHtmlContent, sanitizeRichHtml } from "@/lib/sanitize";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { articleSchema } from "@/lib/validation";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const articles = await prisma.article.findMany({
    orderBy: [{ updatedAt: "desc" }],
    include: {
      category: true,
      author: { select: { id: true, name: true, email: true } },
      tags: true,
      _count: { select: { likes: true, bookmarks: true } },
    },
  });

  return NextResponse.json({ articles });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Connect Neon DB via DATABASE_URL before publishing articles." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = articleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid article fields" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const baseSlug = slugify(data.slug || data.title);
    if (!baseSlug) {
      return NextResponse.json({ error: "Could not derive valid slug" }, { status: 400 });
    }

    let finalSlug = baseSlug;
    let suffix = 1;
    while (await prisma.article.findUnique({ where: { slug: finalSlug }, select: { id: true } })) {
      suffix += 1;
      finalSlug = `${baseSlug}-${suffix}`;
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
    const readingTimeMinutes = estimateReadingTime(safeContent);
    const article = await prisma.article.create({
      data: {
        title: data.title,
        slug: finalSlug,
        excerpt: data.excerpt,
        content: safeContent,
        coverImage: data.coverImage || null,
        categoryId: data.categoryId,
        authorId: admin.userId,
        status: data.status,
        featured: data.featured,
        readingTimeMinutes,
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        tags: { connect: tagConnects },
      },
      include: { category: true, tags: true },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    console.error("Create article error:", err);
    return NextResponse.json({ error: "Unable to create article." }, { status: 500 });
  }
}
