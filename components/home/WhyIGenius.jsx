"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  GraduationCap,
  BookOpen,
  Monitor,
  Trophy,
  ShieldCheck,
  Star,
} from "lucide-react";
import { whyFeatures } from "@/lib/data";

const iconMap = {
  GraduationCap,
  BookOpen,
  Monitor,
  Trophy,
  ShieldCheck,
  Star,
};

export default function WhyIGenius() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-8 left-8 opacity-5 pointer-events-none">
        <Image src="/doodles/compass_1.png" alt="" width={120} height={120} />
      </div>
      <div className="absolute bottom-8 right-8 opacity-5 pointer-events-none">
        <Image src="/doodles/book_2.png" alt="" width={100} height={100} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#7C3AED" }}
          >
            Why Choose Us
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Why I-Genius Stands Apart
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            We combine proven pedagogy, certified trainers, and a child-friendly curriculum to deliver results that go beyond academics.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative bg-white rounded-2xl p-7 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-xl hover:shadow-violet-100/30 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Doodle if available */}
                {feature.doodle && (
                  <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Image src={feature.doodle} alt="" width={50} height={50} />
                  </div>
                )}

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 duration-200"
                  style={{
                    background: `${feature.color}15`,
                  }}
                >
                  <Icon size={26} style={{ color: feature.color }} />
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-black text-[#1E1B4B] mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${feature.color}, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom highlight strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 justify-between"
          style={{
            background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 60%, #7C3AED 100%)",
          }}
        >
          <div className="text-center md:text-left">
            <h3
              className="text-2xl font-black text-white mb-1"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Ready to Unlock Your Child's Genius?
            </h3>
            <p className="text-violet-200 text-sm">
              Book a free demo class and see the difference in just one session.
            </p>
          </div>
          <a
            href="/contact"
            className="flex-shrink-0 px-8 py-3.5 rounded-full font-bold text-[#1E1B4B] text-sm hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
            style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
          >
            Book Free Demo Class
          </a>
        </motion.div>
      </div>
    </section>
  );
}
