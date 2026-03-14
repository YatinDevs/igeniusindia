import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import { blogPosts } from "@/lib/data";
import { ArrowRight, Clock, Tag, User } from "lucide-react";

export const metadata = buildMetadata("blog");

export default function BlogPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ]);

  const categoryColors = {
    Abacus: "#7C3AED",
    "Vedic Math": "#F97316",
    "Rubik Cube": "#FBBF24",
    Franchise: "#10B981",
    Default: "#7C3AED",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Hero */}
      <section
        className="pt-32 pb-16 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, #7C3AED 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(249,115,22,0.2)", color: "#FED7AA", border: "1px solid rgba(249,115,22,0.3)" }}
          >
            Expert Insights & Tips
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            I-Genius Blog
          </h1>
          <p className="text-violet-200 text-lg">
            Brain development insights, abacus tips, and education articles from our experts.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <div className="mb-12">
            <div className="grid lg:grid-cols-2 gap-10 rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-gray-100/30">
              {/* Image area */}
              <div
                className="h-64 lg:h-auto flex items-center justify-center text-white p-10"
                style={{ background: "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)" }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">🧠</div>
                  <p className="text-violet-200 text-sm">Featured Article</p>
                </div>
              </div>
              {/* Content */}
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: `${categoryColors[blogPosts[0].category] || "#7C3AED"}15`,
                      color: categoryColors[blogPosts[0].category] || "#7C3AED",
                    }}
                  >
                    {blogPosts[0].category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={12} />
                    {blogPosts[0].readTime}
                  </span>
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-black text-[#1E1B4B] mb-4 leading-tight"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <User size={12} />
                    {blogPosts[0].author} · {new Date(blogPosts[0].date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                  </div>
                  <Link
                    href={`/blog/${blogPosts[0].slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Other Posts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.slice(1).map((post, i) => {
              const color = categoryColors[post.category] || "#7C3AED";
              return (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-violet-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Colored header */}
                  <div
                    className="h-32 flex items-center justify-center text-4xl"
                    style={{ background: `${color}15` }}
                  >
                    {i === 0 ? "📐" : i === 1 ? "🧩" : i === 2 ? "🏢" : "📚"}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-semibold"
                        style={{ background: `${color}15`, color }}
                      >
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock size={10} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3
                      className="font-black text-[#1E1B4B] text-sm leading-snug mb-2"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        {new Date(post.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                        style={{ color }}
                      >
                        Read <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Coming Soon Note */}
          <div className="text-center mt-12">
            <p className="text-gray-500 text-sm">
              More articles coming soon. Follow us on{" "}
              <a
                href="https://www.instagram.com/igenius_abacus_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7C3AED] font-medium hover:underline"
              >
                Instagram
              </a>{" "}
              and{" "}
              <a
                href="https://www.facebook.com/igeniusabacus"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7C3AED] font-medium hover:underline"
              >
                Facebook
              </a>{" "}
              for updates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
