import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/db";
import { blogPostSchema } from "@/lib/validators/admin";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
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
    const { id } = await context.params;
    const body = await request.json();
    const parsed = blogPostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog data." },
        { status: 400 }
      );
    }

    const post = await prisma.blogPost.update({
      where: { id },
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

    return NextResponse.json({ post });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update blog post.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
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
    const { id } = await context.params;
    const deleted = await prisma.blogPost.delete({ where: { id } });

    revalidatePath("/blog");
    revalidatePath(`/blog/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete blog post." },
      { status: 400 }
    );
  }
}
