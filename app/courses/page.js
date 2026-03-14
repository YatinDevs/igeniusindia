import Link from "next/link";
import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import { courses } from "@/lib/data";
import CTASection from "@/components/home/CTASection";
import { ArrowRight, Clock, Users, BookOpen } from "lucide-react";

export const metadata = buildMetadata("courses");

export default function CoursesPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
  ]);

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
            Brain Development Programs
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Our Courses
          </h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            Scientifically designed programs that develop mental arithmetic, logical thinking, and academic confidence in children aged 5–18.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {courses.map((course, i) => (
              <div
                key={course.id}
                className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-100/30 bg-white"
              >
                {/* Color panel */}
                <div
                  className={`p-10 h-64 lg:h-auto flex items-center justify-center relative ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(135deg, #1E1B4B, #7C3AED)"
                        : i === 1
                        ? "linear-gradient(135deg, #C2410C, #F97316)"
                        : "linear-gradient(135deg, #B45309, #FBBF24)",
                  }}
                >
                  <div className="text-center">
                    <div
                      className="text-8xl font-black text-white/10 leading-none mb-2"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {course.name.charAt(0)}
                    </div>
                    <div
                      className="text-3xl font-black text-white"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {course.name}
                    </div>
                    <div className="text-white/70 text-sm mt-2 italic">{course.tagline}</div>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: `${course.color}15`, color: course.color }}
                    >
                      Age: {course.ageGroup}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                      {course.classMode}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 flex items-center gap-1">
                      <Clock size={11} />
                      {course.duration}
                    </span>
                  </div>

                  <h2
                    className="text-2xl sm:text-3xl font-black text-[#1E1B4B] mb-3"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {course.fullName}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-5 text-sm">{course.description}</p>

                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {course.benefits.slice(0, 4).map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-gray-700">
                        <span style={{ color: course.color }} className="mt-0.5 flex-shrink-0">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={course.url}
                    className="group inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-white text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    style={{ background: course.color }}
                  >
                    Explore {course.name} Course
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
