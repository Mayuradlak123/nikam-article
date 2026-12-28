import { NextRequest, NextResponse } from "next/server";
import { getArticles } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const categorySlug = searchParams.get("category") || undefined;
  const search = searchParams.get("q") || undefined;
  const sort = searchParams.get("sort") === "popular" ? "popular" : "latest";
  const featuredOnly = searchParams.get("featured") === "true";
  const limitParam = searchParams.get("limit");
  const limit = limitParam ? Math.min(50, Math.max(1, Number(limitParam) || 12)) : undefined;

  const articles = await getArticles({
    categorySlug,
    search,
    featuredOnly,
    sort,
    limit,
  });

  return NextResponse.json({ articles });
}
