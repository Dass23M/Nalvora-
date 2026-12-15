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
    metaTitle: post.title,
    metaDescription: post.excerpt,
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
  const prisma = getPrisma();
  if (!prisma) return [];

  const rows = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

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
}
