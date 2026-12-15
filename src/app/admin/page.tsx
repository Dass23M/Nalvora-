import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getDashboardStats,
  getSubmissionsAdmin,
} from "@/lib/services/submission.service";
import { services } from "@/data/services";
import { Database, FileText, Inbox, Settings } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Overview",
  robots: { index: false, follow: false },
};

async function DashboardContent() {
  await connection();
  const [stats, recentSubmissions] = await Promise.all([
    getDashboardStats(),
    getSubmissionsAdmin(),
  ]);

  const recent = recentSubmissions.slice(0, 6);

  return (
    <>
      {!stats.dbConnected && (
        <div className="mb-8 bg-[#FCE1D6] border-l-4 border-[#F17C53] p-5 text-sm text-[#1E3536]">
          <div className="flex items-center gap-2 font-semibold">
            <Database className="w-4 h-4 text-[#F17C53]" />
            <span>Neon PostgreSQL Connection Pending</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#465152]">
            Add your Neon <code>DATABASE_URL</code>, <code>AUTH_SECRET</code>,{" "}
            <code>ADMIN_EMAIL</code>, and <code>ADMIN_PASSWORD</code> in{" "}
            <code>.env.local</code> (and Vercel Environment Variables), then run{" "}
            <code>npm run db:push</code> and <code>npm run db:seed</code> to
            enable persistent saving.
          </p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 border border-black/10">
          <p className="text-xs uppercase tracking-wider text-[#526162]">
            Total Inquiries
          </p>
          <p className="mt-2 font-serif text-4xl text-[#1E3536]">
            {stats.totalSubmissions}
          </p>
        </div>
        <div className="bg-white p-6 border border-black/10">
          <p className="text-xs uppercase tracking-wider text-[#F17C53]">
            New / Unread
          </p>
          <p className="mt-2 font-serif text-4xl text-[#1E3536]">
            {stats.newSubmissions}
          </p>
        </div>
        <div className="bg-white p-6 border border-black/10">
          <p className="text-xs uppercase tracking-wider text-[#526162]">
            Published Blogs
          </p>
          <p className="mt-2 font-serif text-4xl text-[#1E3536]">
            {stats.publishedBlogs}
          </p>
        </div>
        <div className="bg-white p-6 border border-black/10">
          <p className="text-xs uppercase tracking-wider text-[#526162]">
            Active Services
          </p>
          <p className="mt-2 font-serif text-4xl text-[#1E3536]">
            {services.length}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/admin/messages"
          className="bg-white p-6 border border-black/10 hover:border-[#F17C53] transition-colors flex items-start gap-4"
        >
          <Inbox className="w-6 h-6 text-[#F17C53] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-lg text-[#1E3536] uppercase">
              Messages &amp; Bookings
            </h2>
            <p className="mt-1 text-xs text-[#526162]">
              Review client inquiries, update appointment status, and add notes.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/blogs"
          className="bg-white p-6 border border-black/10 hover:border-[#F17C53] transition-colors flex items-start gap-4"
        >
          <FileText className="w-6 h-6 text-[#F17C53] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-lg text-[#1E3536] uppercase">
              Blog &amp; SEO Manager
            </h2>
            <p className="mt-1 text-xs text-[#526162]">
              Publish articles with live Google SERP preview &amp; AEO takeaways.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/settings"
          className="bg-white p-6 border border-black/10 hover:border-[#F17C53] transition-colors flex items-start gap-4"
        >
          <Settings className="w-6 h-6 text-[#F17C53] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-lg text-[#1E3536] uppercase">
              Website Settings
            </h2>
            <p className="mt-1 text-xs text-[#526162]">
              Edit phone, email, hours, LKR/USD pricing, and SEO defaults.
            </p>
          </div>
        </Link>
      </div>

      {/* Recent Inquiries */}
      <div className="mt-8 bg-white border border-black/10">
        <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between">
          <h2 className="font-serif text-lg text-[#1E3536] uppercase">
            Recent Client Inquiries
          </h2>
          <Link
            href="/admin/messages"
            className="text-xs text-[#F17C53] hover:underline"
          >
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="p-6 text-sm text-[#526162]">
            No client submissions yet. When someone submits the Contact or Book
            an Appointment form, it will appear here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF5DC]/60 text-xs uppercase text-[#526162]">
                <tr>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Service</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {recent.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-[#1E3536]">
                        {item.fullName}
                      </p>
                      <p className="text-xs text-[#526162]">{item.email}</p>
                    </td>
                    <td className="px-6 py-3.5 text-xs uppercase">
                      {item.mode}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#526162]">
                      {item.service || "General Inquiry"}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-block text-[11px] px-2.5 py-0.5 bg-[#FAF5DC] text-[#1E3536] font-medium">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export const instant = false;

export default function AdminDashboardPage() {
  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Monitor client inquiries, blog articles, and live website settings."
    >
      <Suspense fallback={<p className="text-sm text-[#526162]">Loading dashboard...</p>}>
        <DashboardContent />
      </Suspense>
    </AdminShell>
  );
}
