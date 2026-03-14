import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import { careerPositions } from "@/lib/data";
import Link from "next/link";
import { GraduationCap, Building2, Megaphone, MapPin, Clock, ArrowRight, CheckCircle } from "lucide-react";

export const metadata = buildMetadata("career");

const iconMap = { GraduationCap, Building2, Megaphone };

export default function CareerPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Career", url: "/career" },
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
            Join Our Team
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Careers at I-Genius
          </h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            Be part of India's most trusted brain development academy. Help us unlock the genius within every child.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2
              className="text-3xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Why Join I-Genius?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "🎓", title: "Growth & Learning", desc: "Continuous training, certifications, and skill development opportunities." },
              { icon: "🌟", title: "Meaningful Work", desc: "Make a real impact on children's lives and shape future generations." },
              { icon: "🤝", title: "Supportive Culture", desc: "Work with passionate, dedicated educators in a collaborative environment." },
              { icon: "📈", title: "Career Growth", desc: "Clear career paths with growth into senior roles as we expand nationally." },
              { icon: "🏅", title: "Recognition", desc: "Regular appreciation, awards, and recognition for outstanding work." },
              { icon: "💼", title: "Good Compensation", desc: "Competitive pay, performance incentives, and attractive benefits." },
            ].map((reason, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="text-3xl mb-3">{reason.icon}</div>
                <h3
                  className="font-black text-[#1E1B4B] mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#7C3AED" }}>
              Now Hiring
            </p>
            <h2
              className="text-3xl sm:text-4xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Open Positions
            </h2>
          </div>

          <div className="space-y-6">
            {careerPositions.map((position, i) => {
              const Icon = iconMap[position.icon] || GraduationCap;
              return (
                <div
                  key={position.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100/30 border border-gray-100 hover:shadow-xl hover:border-violet-200 transition-all duration-300"
                >
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      {/* Icon */}
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${position.color}15` }}
                      >
                        <Icon size={28} style={{ color: position.color }} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <h3
                              className="text-xl font-black text-[#1E1B4B]"
                              style={{ fontFamily: "var(--font-nunito)" }}
                            >
                              {position.title}
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                              <span
                                className="px-3 py-1 rounded-full text-xs font-semibold"
                                style={{ background: `${position.color}15`, color: position.color }}
                              >
                                {position.type}
                              </span>
                              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                                <MapPin size={10} />
                                {position.location}
                              </span>
                              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                                <Clock size={10} />
                                Exp: {position.experience}
                              </span>
                            </div>
                          </div>
                          <Link
                            href="/contact"
                            className="flex-shrink-0 px-6 py-2.5 rounded-full font-semibold text-white text-sm shadow-md hover:-translate-y-0.5 transition-all duration-200"
                            style={{ background: position.color }}
                          >
                            Apply Now
                          </Link>
                        </div>

                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          {position.description}
                        </p>

                        <div className="grid md:grid-cols-2 gap-5">
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm mb-2">Key Responsibilities</h4>
                            <ul className="space-y-1.5">
                              {position.responsibilities.slice(0, 3).map((resp, j) => (
                                <li key={j} className="flex items-start gap-2 text-xs text-gray-600">
                                  <span style={{ color: position.color }} className="mt-0.5">›</span>
                                  {resp}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm mb-2">Skills Required</h4>
                            <div className="flex flex-wrap gap-2">
                              {position.skills.map((skill, j) => (
                                <span
                                  key={j}
                                  className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-gray-500 mt-3">
                              <span className="font-medium text-gray-700">Qualification:</span> {position.qualification}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div
            className="rounded-3xl p-10 text-white"
            style={{ background: "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)" }}
          >
            <h2
              className="text-3xl font-black mb-4"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Don't See Your Role?
            </h2>
            <p className="text-violet-200 text-sm mb-7 leading-relaxed">
              We're always looking for passionate educators and professionals. Send us your resume and we'll reach out when a suitable position opens up.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-[#1E1B4B] text-sm hover:-translate-y-0.5 transition-all shadow-lg"
              style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
            >
              Send Your Resume
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
