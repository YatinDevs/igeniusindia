"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, MapPin, Users, GraduationCap, Globe } from "lucide-react";

const heroStats = [
  { value: "550+", label: "Franchisees", icon: MapPin },
  { value: "1.5L+", label: "Students", icon: Users },
  { value: "50+", label: "Trainers", icon: GraduationCap },
  { value: "5", label: "Countries", icon: Globe },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 45%, #7C3AED 100%)",
      }}
    >
      {/* Background decorative circles */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-10 -translate-y-1/4 translate-x-1/4"
        style={{ background: "radial-gradient(circle, #F97316, transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-10 translate-y-1/4 -translate-x-1/4"
        style={{ background: "radial-gradient(circle, #FBBF24, transparent)" }}
      />

      {/* Doodle: Rocket top-right */}
      <div className="absolute top-24 right-8 md:right-16 lg:right-24 opacity-25 pointer-events-none animate-float">
        <Image
          src="/doodles/rocket_1.png"
          alt=""
          width={90}
          height={90}
          className="rotate-12"
        />
      </div>

      {/* Doodle: Book bottom-left */}
      <div className="absolute bottom-36 left-8 md:left-16 opacity-20 pointer-events-none animate-float-reverse">
        <Image
          src="/doodles/book_1.png"
          alt=""
          width={80}
          height={80}
          className="-rotate-12"
        />
      </div>

      {/* Doodle: Award top-left */}
      <div className="absolute top-32 left-6 md:left-12 opacity-15 pointer-events-none animate-float">
        <Image
          src="/doodles/award_1.png"
          alt=""
          width={65}
          height={65}
          className="rotate-6"
        />
      </div>

      {/* Doodle: Cap right-center */}
      <div className="absolute top-1/2 right-4 md:right-10 -translate-y-1/2 opacity-15 pointer-events-none animate-float-reverse hidden md:block">
        <Image
          src="/doodles/cap_1.png"
          alt=""
          width={70}
          height={70}
          className="-rotate-6"
        />
      </div>

      {/* Doodle: Rocket 2 bottom-right */}
      <div className="absolute bottom-24 right-12 md:right-32 opacity-20 pointer-events-none animate-float hidden lg:block">
        <Image
          src="/doodles/rocket_2.png"
          alt=""
          width={60}
          height={60}
          className="rotate-45"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
            style={{
              background: "rgba(249, 115, 22, 0.2)",
              border: "1px solid rgba(249, 115, 22, 0.4)",
              color: "#FED7AA",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            ISO 9001:2015 Certified · EBVTR Authorized · Since 2007
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Unlock the{" "}
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #FBBF24, #F97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Genius
            </span>
            <br />
            Within Every Child
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-violet-200 leading-relaxed mb-8 max-w-2xl"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            India's leading abacus & brain development academy. Develop extraordinary mental math abilities, concentration, and memory through structured Abacus, Vedic Math & Rubik Cube programs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white shadow-2xl hover:shadow-orange-400/30 transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "linear-gradient(135deg, #F97316, #EA580C)",
              }}
            >
              Book Free Demo Class
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-200"
            >
              <MapPin size={18} />
              Find a Centre Near You
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 text-sm text-violet-300"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-green-400 flex items-center justify-center text-xs text-white">✓</span>
              Wonder Book of London
            </span>
            <span className="text-violet-600">|</span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-green-400 flex items-center justify-center text-xs text-white">✓</span>
              5 Countries Presence
            </span>
            <span className="text-violet-600">|</span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-green-400 flex items-center justify-center text-xs text-white">✓</span>
              165+ School Partners
            </span>
          </motion.div>
        </div>
      </div>

      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 w-full"
        style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(10px)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {heroStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row items-center gap-3 px-6 py-5 text-center sm:text-left"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(124, 58, 237, 0.4)" }}
                  >
                    <Icon size={18} className="text-violet-200" />
                  </div>
                  <div>
                    <div
                      className="text-2xl font-black text-white"
                      style={{
                        fontFamily: "var(--font-nunito)",
                        background: "linear-gradient(135deg, #FBBF24, #F97316)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-violet-300 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
