"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { BlogPostRecord } from "@/lib/services/blog.service";

interface EditorState {
  id?: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  readTime: string;
  dateLabel: string;
  excerpt: string;
  paragraphsText: string;
  thumbnail: string;
  thumbnailLg: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  quickAnswer: string;
  published: boolean;
}

const emptyEditor = (): EditorState => ({
  title: "",
  slug: "",
  category: "Mental Health",
  author: "Dinesh Pathirana",
  readTime: "5 min read",
  dateLabel: "December 15, 2026",
  excerpt: "",
  paragraphsText: "",
  thumbnail: "/images/home-image-2.jpg",
  thumbnailLg: "/images/home-image-2.jpg",
  metaTitle: "",
  metaDescription: "",
  focusKeyword: "",
  quickAnswer: "",
  published: true,
});

function toSlug(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function BlogsManager({
  initialPosts,
  initialTotal,
  initialTotalPages,
}: {
  initialPosts: BlogPostRecord[];
  initialTotal: number;
  initialTotalPages: number;
}) {
  const [posts, setPosts] = useState<BlogPostRecord[]>(initialPosts);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(initialTotal);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [loadingList, setLoadingList] = useState(false);
  const [editing, setEditing] = useState<EditorState | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchBlogPage = async (nextPage: number) => {
    setLoadingList(true);
    try {
      const res = await fetch(`/api/admin/blogs?page=${nextPage}&pageSize=12`);
      if (!res.ok) return;
      const data = await res.json();
      setPosts(data.posts || []);
      setPage(data.page || 1);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } finally {
      setLoadingList(false);
    }
  };

  const startEdit = (post: BlogPostRecord) => {
    setError("");
    setSuccess("");
    setEditing({
      id: post.id,
      title: post.title,
      slug: post.slug,
      category: post.category,
      author: post.author,
      readTime: post.readTime,
      dateLabel: post.date,
      excerpt: post.excerpt,
      paragraphsText: post.paragraphs.join("\n\n"),
      thumbnail: post.thumbnail,
      thumbnailLg: post.thumbnailLg,
      metaTitle: post.metaTitle || post.title,
      metaDescription: post.metaDescription || post.excerpt,
      focusKeyword: post.focusKeyword || "",
      quickAnswer: post.quickAnswer || "",
      published: post.published,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      title: editing.title,
      slug: editing.slug || toSlug(editing.title),
      category: editing.category,
      author: editing.author,
      readTime: editing.readTime,
      dateLabel: editing.dateLabel,
      excerpt: editing.excerpt,
      paragraphs: editing.paragraphsText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      thumbnail: editing.thumbnail,
      thumbnailLg: editing.thumbnailLg,
      metaTitle: editing.metaTitle || editing.title,
      metaDescription: editing.metaDescription || editing.excerpt,
      focusKeyword: editing.focusKeyword || null,
      quickAnswer: editing.quickAnswer || null,
      published: editing.published,
    };

    try {
      const url = editing.id
        ? `/api/admin/blogs/${editing.id}`
        : "/api/admin/blogs";
      const method = editing.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save blog post.");
        setSaving(false);
        return;
      }

      const savedRow = data.post;
      const mapped: BlogPostRecord = {
        id: savedRow.id,
        slug: savedRow.slug,
        title: savedRow.title,
        category: savedRow.category,
        date: savedRow.dateLabel,
        readTime: savedRow.readTime,
        author: savedRow.author,
        excerpt: savedRow.excerpt,
        paragraphs: savedRow.paragraphs,
        thumbnail: savedRow.thumbnail,
        thumbnailLg: savedRow.thumbnailLg,
        metaTitle: savedRow.metaTitle,
        metaDescription: savedRow.metaDescription,
        focusKeyword: savedRow.focusKeyword,
        quickAnswer: savedRow.quickAnswer,
        published: savedRow.published,
      };

      if (editing.id) {
        setPosts(posts.map((p) => (p.id === editing.id ? mapped : p)));
      } else {
        setPosts([mapped, ...posts]);
      }

      setSuccess("Blog post saved and live sitemap updated.");
      setEditing(null);
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this blog post permanently?")) return;
    const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  if (editing) {
    const previewTitle = editing.metaTitle || editing.title || "Article Title";
    const previewDesc =
      editing.metaDescription ||
      editing.excerpt ||
      "Meta description preview will appear here...";

    return (
      <form
        onSubmit={handleSave}
        className="bg-white border border-black/10 p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-black/10 pb-4">
          <h2 className="font-serif text-2xl text-[#1E3536] uppercase">
            {editing.id ? "Edit Article" : "New Article"}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs text-[#526162] hover:text-[#1E3536] cursor-pointer"
          >
            ← Back to list
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Title*
            </label>
            <input
              type="text"
              required
              value={editing.title}
              onChange={(e) => {
                const title = e.target.value;
                setEditing({
                  ...editing,
                  title,
                  slug: editing.id ? editing.slug : toSlug(title),
                });
              }}
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              URL Slug*
            </label>
            <input
              type="text"
              required
              value={editing.slug}
              onChange={(e) =>
                setEditing({ ...editing, slug: toSlug(e.target.value) })
              }
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Category*
            </label>
            <input
              type="text"
              required
              value={editing.category}
              onChange={(e) =>
                setEditing({ ...editing, category: e.target.value })
              }
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Author*
            </label>
            <input
              type="text"
              required
              value={editing.author}
              onChange={(e) =>
                setEditing({ ...editing, author: e.target.value })
              }
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Date Label*
            </label>
            <input
              type="text"
              required
              value={editing.dateLabel}
              onChange={(e) =>
                setEditing({ ...editing, dateLabel: e.target.value })
              }
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              Read Time
            </label>
            <input
              type="text"
              value={editing.readTime}
              onChange={(e) =>
                setEditing({ ...editing, readTime: e.target.value })
              }
              className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            Excerpt*
          </label>
          <textarea
            rows={2}
            required
            value={editing.excerpt}
            onChange={(e) =>
              setEditing({ ...editing, excerpt: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#1E3536] mb-1">
            Article Content* (Separate paragraphs with a blank line)
          </label>
          <textarea
            rows={7}
            required
            value={editing.paragraphsText}
            onChange={(e) =>
              setEditing({ ...editing, paragraphsText: e.target.value })
            }
            className="w-full border border-black/15 px-3.5 py-2 text-sm text-[#1E3536]"
          />
        </div>

        {/* SEO & AEO Optimization Panel */}
        <div className="bg-[#FAF5DC]/60 p-5 border border-[#1E3536]/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E3536]">
            <Globe className="w-4 h-4 text-[#F17C53]" />
            <span>SEO &amp; AEO Optimization</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#1E3536] mb-1">
                SEO Meta Title ({editing.metaTitle.length}/70)
              </label>
              <input
                type="text"
                maxLength={70}
                value={editing.metaTitle}
                onChange={(e) =>
                  setEditing({ ...editing, metaTitle: e.target.value })
                }
                className="w-full border border-black/15 bg-white px-3 py-2 text-xs text-[#1E3536]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1E3536] mb-1">
                Focus Keyword
              </label>
              <input
                type="text"
                value={editing.focusKeyword}
                onChange={(e) =>
                  setEditing({ ...editing, focusKeyword: e.target.value })
                }
                placeholder="e.g. online counseling Sri Lanka"
                className="w-full border border-black/15 bg-white px-3 py-2 text-xs text-[#1E3536]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              SEO Meta Description ({editing.metaDescription.length}/165)
            </label>
            <textarea
              rows={2}
              maxLength={165}
              value={editing.metaDescription}
              onChange={(e) =>
                setEditing({ ...editing, metaDescription: e.target.value })
              }
              className="w-full border border-black/15 bg-white px-3 py-2 text-xs text-[#1E3536]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1E3536] mb-1">
              AEO Key Takeaway / Direct Answer (40–60 words for Featured
              Snippets &amp; AI Overviews)
            </label>
            <textarea
              rows={2}
              value={editing.quickAnswer}
              onChange={(e) =>
                setEditing({ ...editing, quickAnswer: e.target.value })
              }
              className="w-full border border-black/15 bg-white px-3 py-2 text-xs text-[#1E3536]"
            />
          </div>

          {/* Live Google SERP Preview */}
          <div className="bg-white p-4 border border-black/10">
            <p className="text-[10px] uppercase tracking-wider text-[#526162] mb-1">
              Live Google Search Preview
            </p>
            <p className="text-xs text-[#1E3838]">
              https://nalvora.vercel.app/blog/{editing.slug || "article-slug"}
            </p>
            <p className="text-base text-[#1a0dab] font-medium truncate">
              {previewTitle} | Nalvora
            </p>
            <p className="text-xs text-[#4d5156] line-clamp-2 mt-0.5">
              {previewDesc}
            </p>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-[#1E3536] cursor-pointer">
          <input
            type="checkbox"
            checked={editing.published}
            onChange={(e) =>
              setEditing({ ...editing, published: e.target.checked })
            }
          />
          <span>Published (visible on website &amp; sitemap.xml)</span>
        </label>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#F17C53] hover:bg-[#df6840] disabled:opacity-60 text-white text-sm font-medium px-7 py-2.5 transition-colors cursor-pointer"
          >
            {saving ? "Saving..." : "Save Article"}
          </button>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-sm text-[#526162] hover:text-[#1E3536] cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {success ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-[#1E3838]">
            <CheckCircle2 className="w-4 h-4" />
            {success}
          </span>
        ) : (
          <p className="text-xs text-[#526162]">
            {total} articles in database · Page {page}/{totalPages}
          </p>
        )}

        <button
          type="button"
          onClick={() => setEditing(emptyEditor())}
          className="inline-flex items-center gap-2 bg-[#F17C53] hover:bg-[#df6840] text-white text-xs font-medium px-5 py-2.5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Write New Article
        </button>
      </div>

      <div className="bg-white border border-black/10 divide-y divide-black/10">
        {posts.length === 0 ? (
          <p className="p-6 text-sm text-[#526162]">
            No articles stored in Neon PostgreSQL yet. Run{" "}
            <code>npm run db:seed</code> or click &ldquo;Write New
            Article&rdquo;.
          </p>
        ) : (
          posts.map((post) => (
            <div
              key={post.slug}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[10px] px-2 py-0.5 uppercase font-medium ${
                      post.published
                        ? "bg-[#1E3838] text-[#F2DF8D]"
                        : "bg-black/10 text-[#526162]"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="text-xs text-[#F17C53]">
                    {post.category}
                  </span>
                </div>
                <h2 className="mt-1.5 font-serif text-lg text-[#1E3536]">
                  {post.title}
                </h2>
                <p className="text-xs text-[#526162] mt-0.5">
                  By {post.author} · /blog/{post.slug}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(post)}
                  className="inline-flex items-center gap-1 text-xs text-[#1E3536] hover:text-[#F17C53] border border-black/15 px-3 py-1.5 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(post.id)}
                  className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700 border border-red-200 px-3 py-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#526162] bg-white border border-black/10 px-5 py-3">
          <span>
            Showing page {page} of {totalPages} ({total} total)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loadingList}
              onClick={() => void fetchBlogPage(page - 1)}
              className="p-1.5 border border-black/15 disabled:opacity-40 cursor-pointer"
              aria-label="Previous blog page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={page >= totalPages || loadingList}
              onClick={() => void fetchBlogPage(page + 1)}
              className="p-1.5 border border-black/15 disabled:opacity-40 cursor-pointer"
              aria-label="Next blog page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
