"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { companyInfo } from "@/lib/data";

export default function CTASection() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden px-8 py-16 md:px-16 text-center"
          style={{
            background:
              "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 40%, #7C3AED 70%, #F97316 100%)",
          }}
        >
          {/* Background doodles */}
          <div className="absolute top-6 left-8 opacity-10 pointer-events-none animate-float">
            <Image src="/doodles/rocket_1.png" alt="" width={80} height={80} />
          </div>
          <div className="absolute bottom-6 right-8 opacity-10 pointer-events-none animate-float-reverse">
            <Image src="/doodles/award_2.png" alt="" width={70} height={70} />
          </div>
          <div className="absolute top-1/2 left-6 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
            <Image src="/doodles/book_1.png" alt="" width={100} height={100} />
          </div>
          <div className="absolute top-1/2 right-6 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
            <Image src="/doodles/earth_01.png" alt="" width={90} height={90} />
          </div>

          {/* Decorative circle */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
            style={{ background: "radial-gradient(circle, #FBBF24, transparent)" }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                background: "rgba(251, 191, 36, 0.2)",
                color: "#FDE68A",
                border: "1px solid rgba(251, 191, 36, 0.3)",
              }}
            >
              🧠 Start Your Child's Genius Journey Today
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Transform Your Child's
              <br />
              Brain Development Today
            </h2>

            <p className="text-violet-200 text-base mb-8 leading-relaxed">
              Join 1,50,000+ students who have discovered their genius. Book a free demo class and experience the I-Genius difference — no commitment required.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[#1E1B4B] text-base shadow-2xl hover:shadow-amber-300/30 hover:-translate-y-1 transition-all duration-200"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                Book Free Demo Class
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${companyInfo.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-200"
              >
                <Phone size={18} />
                Call Us Now
              </a>
            </div>

            {/* Micro trust */}
            <p className="text-violet-300 text-sm mt-6">
              Free demo • No commitment • Certified trainers
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
