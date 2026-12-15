import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { getPublishedBlogPosts } from "@/lib/services/blog.service";

export const metadata: Metadata = {
  title: "Mental Health & Wellness Blog",
  description:
    "Practical insights on mindfulness, nutrition and mental health, healthy relationships, and emotional resilience from Nalvora's counselors.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <HeroReveal className="max-w-3xl">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              JOURNAL &amp; INSIGHTS
            </p>
            <h1 className="mt-2 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#1E3536] uppercase">
              MENTAL WELLNESS BLOG
            </h1>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#526162]">
              Evidence-based reflections and practical tools written by our
              counselors to support your everyday well-being.
            </p>
          </HeroReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <FadeUp key={post.slug} delay={idx * 0.04}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block border border-black/8 hover:border-[#F17C53]/40 transition-colors h-full flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={post.thumbnail}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[12px] text-[#F17C53]">
                        <span className="uppercase tracking-wider font-medium">
                          {post.category}
                        </span>
                        <span className="text-[#526162]">{post.readTime}</span>
                      </div>
                      <h2 className="mt-3 font-serif text-[21px] leading-snug text-[#1E3536] group-hover:text-[#F17C53] transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#526162]">
                        {post.excerpt}
                      </p>
                    </div>
                    <p className="mt-5 text-[12.5px] text-[#526162]">
                      By {post.author} · {post.date}
                    </p>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
