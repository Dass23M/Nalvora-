import { getPrisma } from "@/lib/db";
import { blogPosts as staticBlogPosts, type BlogPost } from "@/data/blog";

export interface BlogPostRecord extends BlogPost {
  id?: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeyword?: string | null;
  quickAnswer?: string | null;
  published: boolean;
  updatedAt?: Date;
}

function mapStaticPost(post: BlogPost): BlogPostRecord {
  return {
    ...post,
    metaTitle: post.metaTitle ?? post.title,
    metaDescription: post.metaDescription ?? post.excerpt,
    focusKeyword: post.focusKeyword ?? null,
    quickAnswer: post.quickAnswer ?? null,
    published: true,
  };
}

export async function getPublishedBlogPosts(): Promise<BlogPostRecord[]> {
  const prisma = getPrisma();
  if (!prisma) {
    return staticBlogPosts.map(mapStaticPost);
  }

  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });

    if (rows.length === 0) {
      return staticBlogPosts.map(mapStaticPost);
    }

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      date: row.dateLabel,
      readTime: row.readTime,
      author: row.author,
      excerpt: row.excerpt,
      thumbnail: row.thumbnail,
      thumbnailLg: row.thumbnailLg,
      contentImage: row.contentImage ?? undefined,
      paragraphs: Array.isArray(row.paragraphs)
        ? (row.paragraphs as string[])
        : [],
      metaTitle: row.metaTitle,
      metaDescription: row.metaDescription,
      focusKeyword: row.focusKeyword,
      quickAnswer: row.quickAnswer,
      published: row.published,
      updatedAt: row.updatedAt,
    }));
  } catch {
    return staticBlogPosts.map(mapStaticPost);
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostRecord | null> {
  const prisma = getPrisma();
  if (!prisma) {
    const found = staticBlogPosts.find((p) => p.slug === slug);
    return found ? mapStaticPost(found) : null;
  }

  try {
    const row = await prisma.blogPost.findUnique({ where: { slug } });
    if (!row || !row.published) {
      const fallback = staticBlogPosts.find((p) => p.slug === slug);
      return fallback ? mapStaticPost(fallback) : null;
    }

    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      date: row.dateLabel,
      readTime: row.readTime,
      author: row.author,
      excerpt: row.excerpt,
      thumbnail: row.thumbnail,
      thumbnailLg: row.thumbnailLg,
      contentImage: row.contentImage ?? undefined,
      paragraphs: Array.isArray(row.paragraphs)
        ? (row.paragraphs as string[])
        : [],
      metaTitle: row.metaTitle,
      metaDescription: row.metaDescription,
      focusKeyword: row.focusKeyword,
      quickAnswer: row.quickAnswer,
      published: row.published,
      updatedAt: row.updatedAt,
    };
  } catch {
    const fallback = staticBlogPosts.find((p) => p.slug === slug);
    return fallback ? mapStaticPost(fallback) : null;
  }
}

export async function getAllBlogPostsAdmin(): Promise<BlogPostRecord[]> {
  const { items } = await getBlogPostsAdminPaginated({ page: 1, pageSize: 50 });
  return items;
}

export async function getBlogPostsAdminPaginated(params: {
  page?: number;
  pageSize?: number;
}) {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params.pageSize ?? 12));

  const prisma = getPrisma();
  if (!prisma) {
    return {
      items: [] as BlogPostRecord[],
      total: 0,
      page,
      pageSize,
      totalPages: 1,
    };
  }

  const [rows, total] = await Promise.all([
    prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.blogPost.count(),
  ]);

  const items: BlogPostRecord[] = rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    date: row.dateLabel,
    readTime: row.readTime,
    author: row.author,
    excerpt: row.excerpt,
    thumbnail: row.thumbnail,
    thumbnailLg: row.thumbnailLg,
    contentImage: row.contentImage ?? undefined,
    paragraphs: Array.isArray(row.paragraphs)
      ? (row.paragraphs as string[])
      : [],
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    focusKeyword: row.focusKeyword,
    quickAnswer: row.quickAnswer,
    published: row.published,
    updatedAt: row.updatedAt,
  }));

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}
