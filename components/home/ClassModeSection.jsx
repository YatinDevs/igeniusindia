"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Wifi, ArrowRight, CheckCircle } from "lucide-react";

const modes = [
  {
    type: "Offline Classes",
    icon: MapPin,
    headline: "500+ Centres Across India",
    subline: "Find the nearest I-Genius centre in your city",
    description:
      "Experience hands-on abacus training at our authorized centres. Learn directly from certified trainers with physical abacus tools, structured batches, and a vibrant learning environment.",
    features: [
      "500+ centres across 20+ states",
      "Certified, experienced trainers",
      "Small batch sizes for personal attention",
      "Regular assessments & competitions",
      "Parent progress meetings",
    ],
    cta: "Find Nearest Centre",
    ctaLink: "/contact",
    color: "#7C3AED",
    bg: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 60%, #7C3AED 100%)",
    textColor: "text-white",
  },
  {
    type: "Online Classes",
    icon: Wifi,
    headline: "World-Class E-Learning Platform",
    subline: "Learn from home with our interactive online program",
    description:
      "Can't find a centre nearby? No problem. I-Genius offers fully interactive online classes with live sessions, digital study material, and real-time progress tracking — the same quality as offline.",
    features: [
      "Live interactive sessions with trainers",
      "Digital abacus & study material",
      "Flexible timing — weekdays & weekends",
      "Progress tracking dashboard for parents",
      "National competitions participation",
    ],
    cta: "Book Free Online Demo",
    ctaLink: "/contact",
    color: "#F97316",
    bg: "linear-gradient(135deg, #7C2D12 0%, #C2410C 50%, #F97316 100%)",
    textColor: "text-white",
  },
];

export default function ClassModeSection() {
  return (
    <section className="py-20" style={{ background: "#F5F3FF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#7C3AED" }}
          >
            How We Teach
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Learn Your Way — Online or Offline
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base">
            We provide flexible learning options so every child can access quality brain development education.
          </p>
        </motion.div>

        {/* Mode Cards */}
        <div className="grid md:grid-cols-2 gap-7">
          {modes.map((mode, i) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.type}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/40 hover:shadow-violet-200/30 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top section */}
                <div
                  className="relative p-8 pb-10"
                  style={{ background: mode.bg }}
                >
                  {/* Mode badge */}
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-5"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "white",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <Icon size={16} />
                    {mode.type}
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-black text-white mb-2"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {mode.headline}
                  </h3>
                  <p className="text-white/70 text-sm">{mode.subline}</p>

                  {/* Decorative circle */}
                  <div
                    className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-10"
                    style={{ background: "white" }}
                  />
                </div>

                {/* Bottom section */}
                <div className="bg-white p-8 -mt-1">
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {mode.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {mode.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={16}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: mode.color }}
                        />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={mode.ctaLink}
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(135deg, #7C3AED, #6D28D9)"
                          : "linear-gradient(135deg, #F97316, #EA580C)",
                    }}
                  >
                    {mode.cta}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
