import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";

export const metadata = {
  title: "Page Not Found | I-Genius Abacus Academy",
  description: "Sorry, the page you're looking for doesn't exist. Return to I-Genius Abacus Academy homepage.",
};

export default function NotFound() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Abacus Course", href: "/courses/abacus" },
    { label: "Vedic Math", href: "/courses/vedic-math" },
    { label: "Franchise", href: "/franchise" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, #7C3AED 100%)" }}
    >
      <div className="text-center max-w-lg">
        {/* 404 Number */}
        <div
          className="text-9xl font-black text-white/10 leading-none mb-6 select-none"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          404
        </div>

        {/* Emoji */}
        <div className="text-6xl mb-6">🧠</div>

        <h1
          className="text-3xl sm:text-4xl font-black text-white mb-4"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          Page Not Found
        </h1>
        <p className="text-violet-200 text-base mb-8 leading-relaxed">
          Oops! The page you're looking for seems to have gone on a brain-training adventure. Let's get you back on track.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#1E1B4B] text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
          >
            <Home size={16} />
            Back to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-white text-sm border-2 border-white/30 hover:bg-white/10 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-violet-300 text-sm mb-4">Or try one of these pages:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-white hover:bg-white/10 border border-white/20 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
