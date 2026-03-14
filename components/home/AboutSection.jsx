"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Award, Shield, BookOpen, ArrowRight } from "lucide-react";

const highlights = [
  "Founded in 2007, serving 1.5 lakh+ students",
  "ISO 9001:2015 certified curriculum & operations",
  "Authorised by EBVTR, Government of India",
  "Listed in Wonder Book of International London",
  "550+ franchise centres across 5 countries",
  "165+ school project associations",
];

const badges = [
  {
    icon: Shield,
    label: "ISO 9001:2015",
    sublabel: "Certified",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    icon: Award,
    label: "EBVTR",
    sublabel: "Authorized",
    color: "#F97316",
    bg: "#FFF7ED",
  },
  {
    icon: BookOpen,
    label: "Wonder Book",
    sublabel: "London Listed",
    color: "#FBBF24",
    bg: "#FFFBEB",
  },
];

export default function AboutSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ color: "#7C3AED" }}
            >
              About I-Genius
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1B4B] leading-tight mb-6"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Building Tomorrow's
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #F97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Mental Champions
              </span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-base">
              I-Genius Abacus Academy India Pvt Ltd was founded in 2007 with a singular vision — to unlock the hidden genius within every child. Through our scientifically designed abacus, Vedic Math, and Rubik Cube programs, we develop extraordinary mental abilities in children aged 5 to 18.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-base">
              Today, with 550+ authorized franchisees, 1.5 lakh+ trained students, and presence in 5 countries, I-Genius stands as India's most trusted name in brain development education — recognized internationally and backed by ISO certification and EBVTR government authorization.
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#7C3AED" }}
                  />
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about-us"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-sm shadow-lg hover:shadow-violet-300/40 hover:-translate-y-0.5 transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)" }}
            >
              Learn More About Us
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            {/* Main card */}
            <div
              className="relative rounded-3xl p-8 overflow-hidden shadow-2xl shadow-violet-200/30"
              style={{
                background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 60%, #7C3AED 100%)",
              }}
            >
              {/* Doodle decorations */}
              <div className="absolute top-4 right-4 opacity-20">
                <Image src="/doodles/capandbooks_1.png" alt="" width={80} height={80} />
              </div>
              <div className="absolute bottom-4 left-4 opacity-15">
                <Image src="/doodles/compass_1.png" alt="" width={60} height={60} />
              </div>

              {/* Founded year badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold" style={{ background: "rgba(249,115,22,0.25)", color: "#FED7AA", border: "1px solid rgba(249,115,22,0.3)" }}>
                Founded 2007 · 18+ Years of Excellence
              </div>

              <h3
                className="text-2xl sm:text-3xl font-black text-white mb-4"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                "Every Child Has a
                <br />
                Genius Waiting to Be Unlocked"
              </h3>
              <p className="text-violet-200 text-sm leading-relaxed mb-6">
                We believe in the limitless potential of every child. Our programs are not just about numbers — they are about building confidence, concentration, and a lifelong love for learning.
              </p>

              {/* Stats in card */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                {[
                  { val: "550+", lbl: "Centres" },
                  { val: "5", lbl: "Countries" },
                  { val: "2007", lbl: "Founded" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div
                      className="text-xl font-black text-white"
                      style={{
                        fontFamily: "var(--font-nunito)",
                        background: "linear-gradient(135deg, #FBBF24, #F97316)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {s.val}
                    </div>
                    <div className="text-violet-300 text-xs mt-0.5">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badge cards below */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {badges.map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-white rounded-2xl p-4 text-center shadow-lg shadow-gray-100/50 border border-gray-50"
                  >
                    <div
                      className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center"
                      style={{ background: badge.bg }}
                    >
                      <Icon size={20} style={{ color: badge.color }} />
                    </div>
                    <div className="text-xs font-bold text-gray-800">{badge.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{badge.sublabel}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Earth doodle floating */}
            <div className="absolute -bottom-4 -right-4 opacity-20 pointer-events-none animate-float-reverse">
              <Image src="/doodles/earth_01.png" alt="" width={70} height={70} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
