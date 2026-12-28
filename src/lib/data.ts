import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import {
  ArticleDetail,
  ArticleListItem,
  CategorySummary,
  SAMPLE_ARTICLES,
  SAMPLE_CATEGORIES,
} from "@/lib/sample-data";

export interface ArticleQueryOptions {
  categorySlug?: string;
  search?: string;
  featuredOnly?: boolean;
  sort?: "latest" | "popular";
  limit?: number;
  includeDrafts?: boolean;
}

function serializeArticle(article: {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  publishedAt: Date | null;
  createdAt: Date;
  category: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    accentColor: string;
    displayOrder: number;
  };
  author: {
    id: string;
    name: string;
    designation: string | null;
    bio: string | null;
    avatarUrl: string | null;
  };
  tags: { id: string; name: string; slug: string }[];
  _count?: { likes: number; bookmarks: number };
}): ArticleListItem {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    coverImage: article.coverImage,
    status: article.status,
    featured: article.featured,
    readingTimeMinutes: article.readingTimeMinutes,
    viewsCount: article.viewsCount,
    publishedAt: article.publishedAt ? article.publishedAt.toISOString() : null,
    createdAt: article.createdAt.toISOString(),
    category: article.category,
    author: article.author,
    tags: article.tags,
    _count: article._count,
  };
}

export async function getPublishedCategories(): Promise<CategorySummary[]> {
  if (!isDatabaseConfigured()) {
    return SAMPLE_CATEGORIES.map((cat) => ({
      ...cat,
      _count: {
        articles: SAMPLE_ARTICLES.filter((a) => a.category.slug === cat.slug).length,
      },
    }));
  }

  try {
    const categories = await prisma.category.findMany({
      orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: {
            articles: { where: { status: "PUBLISHED" } },
          },
        },
      },
    });
    return categories;
  } catch (err) {
    console.warn("Falling back to sample categories:", err);
    return SAMPLE_CATEGORIES;
  }
}

export async function getArticles(
  options: ArticleQueryOptions = {}
): Promise<ArticleListItem[]> {
  const { categorySlug, search, featuredOnly, sort = "latest", limit, includeDrafts = false } = options;

  if (!isDatabaseConfigured()) {
    let items = SAMPLE_ARTICLES.filter((a) => includeDrafts || a.status === "PUBLISHED");
    if (categorySlug) {
      items = items.filter((a) => a.category.slug === categorySlug);
    }
    if (featuredOnly) {
      items = items.filter((a) => a.featured);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.name.toLowerCase().includes(q) ||
          a.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }
    items = [...items].sort((a, b) => {
      if (sort === "popular") return b.viewsCount - a.viewsCount;
      return new Date(b.publishedAt ?? b.createdAt).getTime() - new Date(a.publishedAt ?? a.createdAt).getTime();
    });
    return limit ? items.slice(0, limit) : items;
  }

  try {
    const where: Record<string, unknown> = includeDrafts ? {} : { status: "PUBLISHED" };
    if (categorySlug) {
      where.category = { slug: categorySlug };
    }
    if (featuredOnly) {
      where.featured = true;
    }
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { excerpt: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    const articles = await prisma.article.findMany({
      where,
      take: limit,
      orderBy:
        sort === "popular"
          ? [{ viewsCount: "desc" }, { publishedAt: "desc" }]
          : [{ publishedAt: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverImage: true,
        status: true,
        featured: true,
        readingTimeMinutes: true,
        viewsCount: true,
        publishedAt: true,
        createdAt: true,
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            designation: true,
            bio: true,
            avatarUrl: true,
          },
        },
        tags: true,
        _count: {
          select: { likes: true, bookmarks: true },
        },
      },
    });

    return articles.map(serializeArticle);
  } catch (err) {
    console.warn("Falling back to sample articles:", err);
    return SAMPLE_ARTICLES.slice(0, limit ?? SAMPLE_ARTICLES.length);
  }
}

export async function getArticleBySlug(slug: string): Promise<ArticleDetail | null> {
  if (!isDatabaseConfigured()) {
    return SAMPLE_ARTICLES.find((a) => a.slug === slug) ?? null;
  }

  try {
    const article = await prisma.article.findUnique({
      where: { slug },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            designation: true,
            bio: true,
            avatarUrl: true,
          },
        },
        tags: true,
        _count: {
          select: { likes: true, bookmarks: true },
        },
      },
    });

    if (!article) return null;
    return {
      ...serializeArticle(article),
      content: article.content,
    };
  } catch (err) {
    console.warn("Falling back to sample article lookup:", err);
    return SAMPLE_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
}

export async function getRelatedArticles(
  currentSlug: string,
  categorySlug: string,
  limit = 3
): Promise<ArticleListItem[]> {
  const sameCategory = await getArticles({ categorySlug, limit: limit + 1 });
  const filtered = sameCategory.filter((a) => a.slug !== currentSlug);
  if (filtered.length >= limit) return filtered.slice(0, limit);

  const others = await getArticles({ limit: limit + 3 });
  const combined = [...filtered];
  for (const candidate of others) {
    if (
      candidate.slug !== currentSlug &&
      !combined.some((item) => item.slug === candidate.slug)
    ) {
      combined.push(candidate);
    }
    if (combined.length >= limit) break;
  }
  return combined;
}
