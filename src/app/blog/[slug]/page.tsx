import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import {
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/lib/services/blog.service";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;

  return {
    title,
    description,
    keywords: post.focusKeyword ? [post.focusKeyword, post.category] : undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      images: [post.thumbnailLg],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: `${siteConfig.url}${post.thumbnailLg}`,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleJsonLd, breadcrumbJsonLd]),
        }}
      />
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <article className="max-w-[860px] mx-auto px-5 sm:px-8">
          <HeroReveal>
            <Link
              href="/blog"
              className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium hover:underline"
            >
              ← ALL ARTICLES
            </Link>
            <p className="mt-4 text-[12px] tracking-wider uppercase text-[#F17C53] font-medium">
              {post.category} · {post.readTime}
            </p>
            <h1 className="mt-2 font-serif text-[34px] sm:text-[48px] leading-[1.1] text-[#1E3536]">
              {post.title}
            </h1>
            <p className="mt-4 text-[13.5px] text-[#526162]">
              By <span className="text-[#1E3536] font-medium">{post.author}</span>{" "}
              · {post.date}
            </p>
          </HeroReveal>

          {post.quickAnswer && (
            <HeroReveal delay={0.08}>
              <aside className="mt-7 bg-[#FAF5DC] border-l-4 border-[#1E3838] p-5">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#1E3838] font-semibold">
                  KEY TAKEAWAY
                </p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#1E3536]">
                  {post.quickAnswer}
                </p>
              </aside>
            </HeroReveal>
          )}

          <HeroReveal delay={0.1} className="mt-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={post.thumbnailLg}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 860px"
                className="object-cover"
              />
            </div>
          </HeroReveal>

          <FadeUp className="mt-10 space-y-6 text-[15.5px] leading-[1.8] text-[#465152]">
            {post.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            {post.contentImage && (
              <div className="my-8 relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={post.contentImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 860px) 100vw, 860px"
                  className="object-cover"
                />
              </div>
            )}
          </FadeUp>

          <div className="mt-14 bg-[#FCE1D6] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-[24px] text-[#1E3536] uppercase">
                READY TO TAKE THE NEXT STEP?
              </h2>
              <p className="mt-1 text-[14px] text-[#526162]">
                Schedule a confidential online session with our counseling team.
              </p>
            </div>
            <Link
              href="/book-an-appointment"
              className="shrink-0 bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-7 py-3.5 transition-colors"
            >
              Book an appointment
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
