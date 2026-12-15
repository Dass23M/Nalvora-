import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogsManager } from "@/components/admin/BlogsManager";
import { getAllBlogPostsAdmin } from "@/lib/services/blog.service";

export const metadata: Metadata = {
  title: "Blog & SEO Manager | Nalvora Admin",
  robots: { index: false, follow: false },
};

async function BlogsContent() {
  await connection();
  const posts = await getAllBlogPostsAdmin();
  return <BlogsManager initialPosts={posts} />;
}

export const instant = false;

export default function AdminBlogsPage() {
  return (
    <AdminShell
      title="Blog & SEO Manager"
      subtitle="Create, edit, and optimize counseling articles for Google Search and AI engines."
    >
      <Suspense fallback={<p className="text-sm text-[#526162]">Loading articles...</p>}>
        <BlogsContent />
      </Suspense>
    </AdminShell>
  );
}
