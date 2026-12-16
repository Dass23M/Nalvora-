import type { Metadata } from "next";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogsManager } from "@/components/admin/BlogsManager";
import { getBlogPostsAdminPaginated } from "@/lib/services/blog.service";

export const metadata: Metadata = {
  title: "Blog & SEO Manager | Nalvora Admin",
  robots: { index: false, follow: false },
};

export default async function AdminBlogsPage() {
  await connection();
  const result = await getBlogPostsAdminPaginated({ page: 1, pageSize: 12 });

  return (
    <AdminShell
      title="Blog & SEO Manager"
      subtitle="Create, edit, and optimize counseling articles for Google Search and AI engines."
    >
      <BlogsManager
        initialPosts={result.items}
        initialTotal={result.total}
        initialTotalPages={result.totalPages}
      />
    </AdminShell>
  );
}
