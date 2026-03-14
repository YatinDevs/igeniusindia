import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import VisionMission from "@/components/about/VisionMission";
import TeamSection from "@/components/about/TeamSection";
import CTASection from "@/components/home/CTASection";
import { achievements } from "@/lib/data";

export const metadata = buildMetadata("about");

export default function AboutPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about-us" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Page Hero */}
      <section
        className="pt-32 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, #7C3AED 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(249,115,22,0.2)", color: "#FED7AA", border: "1px solid rgba(249,115,22,0.3)" }}
          >
            About I-Genius
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Unlocking Genius
            <br />
            <span style={{
              background: "linear-gradient(135deg, #FBBF24, #F97316)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Since 2007
            </span>
          </h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto">
            I-Genius Abacus Academy India Pvt Ltd — ISO 9001:2015 certified, EBVTR authorized, and listed in the Wonder Book of International London for excellence in children's brain development education.
          </p>
        </div>
      </section>

      {/* About Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Story */}
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#7C3AED" }}>
                Our Story
              </p>
              <h2
                className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-6"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                From a Single Dream to a National Movement
              </h2>
              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  I-Genius Abacus Academy India Pvt Ltd was founded in 2007 in Nashik, Maharashtra, with a powerful belief — that every child is born with extraordinary potential, and the right education can unlock it.
                </p>
                <p>
                  Starting with a small centre and a handful of students, I-Genius grew steadily through the commitment of its founders and the transformative results seen in students. Word spread quickly: children enrolled in I-Genius were not just learning to calculate faster — they were becoming more focused, more confident, and more curious.
                </p>
                <p>
                  Today, I-Genius stands as India's one of the most respected abacus and brain development franchises, with 550+ authorized centres, 1.5 lakh+ trained students, 165+ school associations, and a presence in 5 countries. We are ISO 9001:2015 certified, authorized by EBVTR (Government of India), and have been recognized internationally — listed in the Wonder Book of International London.
                </p>
                <p>
                  Our programs — Abacus, Vedic Math, and Rubik Cube — are designed by experts and delivered by trained, certified educators who are passionate about unlocking each child's genius.
                </p>
              </div>
            </div>

            {/* Milestones */}
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#F97316" }}>
                Our Journey
              </p>
              <h2
                className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-6"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Key Milestones
              </h2>
              <div className="relative">
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-200 to-orange-200" />
                <ul className="space-y-5 pl-12 relative">
                  {achievements.map((item, i) => (
                    <li key={i} className="relative">
                      <div
                        className="absolute -left-8 w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                        style={{
                          background: i % 2 === 0 ? "#7C3AED" : "#F97316",
                          top: "2px",
                        }}
                      />
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                            style={{ background: i % 2 === 0 ? "#7C3AED" : "#F97316" }}
                          >
                            {item.year}
                          </span>
                          <span className="font-bold text-gray-800 text-sm">{item.title}</span>
                        </div>
                        <p className="text-gray-600 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#7C3AED" }}>
              Recognition & Certifications
            </p>
            <h2
              className="text-3xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Trusted, Certified, Recognized
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "ISO 9001:2015 Certified",
                desc: "Our curriculum, processes, and operations meet the highest international quality standards.",
                color: "#7C3AED",
                bg: "#F5F3FF",
              },
              {
                title: "EBVTR Authorized",
                desc: "Officially authorized by EBVTR — Employees Benefits & Vocational Training & Research — under the Government of India.",
                color: "#F97316",
                bg: "#FFF7ED",
              },
              {
                title: "Wonder Book of International London",
                desc: "Listed in the Wonder Book of International London for exceptional contribution to children's education and brain development.",
                color: "#FBBF24",
                bg: "#FFFBEB",
              },
            ].map((cert, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center"
              >
                <div
                  className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black"
                  style={{ background: cert.bg, color: cert.color }}
                >
                  ✓
                </div>
                <h3
                  className="font-black text-[#1E1B4B] mb-2 text-base"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {cert.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VisionMission />
      <TeamSection />
      <CTASection />
    </>
  );
}
