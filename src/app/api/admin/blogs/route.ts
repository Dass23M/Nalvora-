import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import { blogPostSchema } from "@/lib/validators/admin";
import { getBlogPostsAdminPaginated } from "@/lib/services/blog.service";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const pageSize = Number(searchParams.get("pageSize") ?? "12") || 12;

  const result = await getBlogPostsAdminPaginated({ page, pageSize });
  return NextResponse.json({
    posts: result.items,
    total: result.total,
    page: result.page,
    pageSize: result.pageSize,
    totalPages: result.totalPages,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = blogPostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog data." },
        { status: 400 }
      );
    }

    const post = await prisma.blogPost.create({
      data: {
        slug: parsed.data.slug,
        title: parsed.data.title,
        category: parsed.data.category,
        author: parsed.data.author,
        readTime: parsed.data.readTime,
        dateLabel: parsed.data.dateLabel,
        excerpt: parsed.data.excerpt,
        paragraphs: parsed.data.paragraphs,
        thumbnail: parsed.data.thumbnail,
        thumbnailLg: parsed.data.thumbnailLg,
        contentImage: parsed.data.contentImage || null,
        metaTitle: parsed.data.metaTitle || parsed.data.title,
        metaDescription: parsed.data.metaDescription || parsed.data.excerpt,
        focusKeyword: parsed.data.focusKeyword || null,
        quickAnswer: parsed.data.quickAnswer || null,
        published: parsed.data.published,
      },
    });

    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create blog post.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
