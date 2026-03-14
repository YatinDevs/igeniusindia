import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import SchoolProjectContent from "@/components/school-project/SchoolProjectContent";

export const metadata = buildMetadata("schoolProject");

export default function SchoolProjectPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "School Project", url: "/school-project" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Hero */}
      <section
        className="pt-32 pb-16 relative overflow-hidden text-center"
        style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, #7C3AED 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(249,115,22,0.2)", color: "#FED7AA", border: "1px solid rgba(249,115,22,0.3)" }}
          >
            165+ Schools Partnered
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            School Project
          </h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            Bringing world-class abacus and brain development programs directly to school campuses. Partner with I-Genius today.
          </p>
        </div>
      </section>

      <SchoolProjectContent />
    </>
  );
}
