import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session || !isDatabaseConfigured()) {
    return NextResponse.json({ slugs: [] });
  }

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.userId },
    include: { article: { select: { slug: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    slugs: bookmarks.map((b) => b.article.slug),
  });
}
