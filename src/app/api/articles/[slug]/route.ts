import { NextResponse } from "next/server";
import { getArticleBySlug } from "@/lib/data";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const article = await getArticleBySlug(slug);

  if (!article || article.status !== "PUBLISHED") {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  if (isDatabaseConfigured()) {
    prisma.article
      .update({
        where: { id: article.id },
        data: { viewsCount: { increment: 1 } },
      })
      .catch(() => {});
  }

  return NextResponse.json({ article });
}
