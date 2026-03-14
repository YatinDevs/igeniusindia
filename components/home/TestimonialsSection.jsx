"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill="#FBBF24"
          style={{ color: "#FBBF24" }}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl p-8 shadow-xl shadow-violet-100/30 border border-violet-50 relative"
    >
      {/* Quote icon */}
      <div
        className="absolute top-6 right-6 w-10 h-10 rounded-xl flex items-center justify-center opacity-10"
        style={{ background: "#7C3AED" }}
      >
        <Quote size={20} style={{ color: "#7C3AED" }} />
      </div>

      <StarRating count={testimonial.rating} />

      <p className="text-gray-700 leading-relaxed mt-4 mb-6 text-base italic">
        "{testimonial.text}"
      </p>

      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #7C3AED, #F97316)",
          }}
        >
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-gray-800 text-sm">{testimonial.name}</div>
          <div className="text-gray-500 text-xs">{testimonial.child}</div>
          <div className="text-gray-400 text-xs">{testimonial.city}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Parent Stories
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            What Parents Say About I-Genius
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base">
            Thousands of families have experienced the transformation. Here are a few stories from our community.
          </p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-xl hover:shadow-violet-100/20 transition-all duration-300 hover:-translate-y-1 relative"
            >
              <div
                className="absolute top-5 right-5 opacity-10"
                style={{ color: "#7C3AED" }}
              >
                <Quote size={32} />
              </div>
              <StarRating count={t.rating} />
              <p className="text-gray-700 leading-relaxed mt-4 mb-5 text-sm italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-black text-base flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-800 text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.child}</div>
                  <div className="text-gray-400 text-xs">{t.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="hidden lg:grid lg:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {testimonials.slice(3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-xl hover:shadow-violet-100/20 transition-all duration-300 hover:-translate-y-1 relative"
            >
              <div className="absolute top-5 right-5 opacity-10" style={{ color: "#7C3AED" }}>
                <Quote size={32} />
              </div>
              <StarRating count={t.rating} />
              <p className="text-gray-700 leading-relaxed mt-4 mb-5 text-sm italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-black text-base flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-800 text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.child}</div>
                  <div className="text-gray-400 text-xs">{t.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile slider */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <TestimonialCard
              key={activeIndex}
              testimonial={testimonials[activeIndex]}
              isActive
            />
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-violet-200 flex items-center justify-center text-[#7C3AED] hover:bg-violet-50 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="w-2 h-2 rounded-full transition-all duration-200"
                  style={{
                    background: i === activeIndex ? "#7C3AED" : "#D8B4FE",
                    width: i === activeIndex ? "24px" : "8px",
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-violet-200 flex items-center justify-center text-[#7C3AED] hover:bg-violet-50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
            style={{ background: "#F5F3FF", color: "#7C3AED" }}>
            <Star size={14} fill="#FBBF24" style={{ color: "#FBBF24" }} />
            Trusted by 1,50,000+ students and their families across India
          </div>
        </motion.div>
      </div>
    </section>
  );
}
