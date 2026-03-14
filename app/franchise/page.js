import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import FranchiseContent from "@/components/franchise/FranchiseContent";

export const metadata = buildMetadata("franchise");

export default function FranchisePage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Franchise", url: "/franchise" },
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
            550+ Active Franchisees Across India
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            I-Genius Franchise
          </h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            Join India's fastest-growing abacus education franchise. Low investment, high returns, comprehensive support, and the backing of a trusted national brand.
          </p>
        </div>
      </section>

      <FranchiseContent />
    </>
  );
}
