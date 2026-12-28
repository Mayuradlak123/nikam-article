import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in required", guestFallback: true }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured", guestFallback: true },
      { status: 503 }
    );
  }

  const { slug } = await context.params;
  const body = await request.json().catch(() => ({}));
  const action = body?.action;

  if (action !== "bookmark" && action !== "like") {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  const article = await prisma.article.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  if (action === "bookmark") {
    const existing = await prisma.bookmark.findUnique({
      where: { userId_articleId: { userId: session.userId, articleId: article.id } },
    });
    if (existing) {
      await prisma.bookmark.delete({ where: { id: existing.id } });
      return NextResponse.json({ active: false });
    }
    await prisma.bookmark.create({
      data: { userId: session.userId, articleId: article.id },
    });
    return NextResponse.json({ active: true });
  }

  const existing = await prisma.like.findUnique({
    where: { userId_articleId: { userId: session.userId, articleId: article.id } },
  });
  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    const count = await prisma.like.count({ where: { articleId: article.id } });
    return NextResponse.json({ active: false, count });
  }
  await prisma.like.create({
    data: { userId: session.userId, articleId: article.id },
  });
  const count = await prisma.like.count({ where: { articleId: article.id } });
  return NextResponse.json({ active: true, count });
}
