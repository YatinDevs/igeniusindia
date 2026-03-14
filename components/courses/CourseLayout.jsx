"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Clock, Users, BookOpen, CheckCircle, ArrowRight } from "lucide-react";
import CourseFAQ from "./CourseFAQ";
import { courses } from "@/lib/data";

export default function CourseLayout({ course, faqs }) {
  const otherCourses = courses.filter((c) => c.id !== course.id);

  return (
    <div>
      {/* Course Hero */}
      <section
        className="pt-32 pb-16 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, ${course.color} 100%)` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-violet-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>›</span>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <span>›</span>
            <span className="text-white">{course.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-5"
                style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)" }}
              >
                Age Group: {course.ageGroup}
              </div>
              <h1
                className="text-4xl sm:text-5xl font-black text-white mb-4"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                {course.fullName}
              </h1>
              <p className="text-violet-200 text-lg mb-3 font-medium italic">{course.tagline}</p>
              <p className="text-violet-100 leading-relaxed mb-7">{course.description}</p>

              <div className="flex flex-wrap gap-4 mb-7 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <Clock size={15} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={15} />
                  Age: {course.ageGroup}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen size={15} />
                  {course.classMode}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                  style={{ background: "linear-gradient(135deg, #F97316, #EA580C)" }}
                >
                  Book Free Demo Class
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-sm border-2 border-white/30 hover:bg-white/10 transition-all duration-200"
                >
                  Enquire Now
                </Link>
              </div>
            </div>

            {/* Right card */}
            <div
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
            >
              <h3
                className="text-xl font-black text-white mb-5"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Key Benefits
              </h3>
              <ul className="space-y-3">
                {course.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#FBBF24] flex-shrink-0 mt-0.5" />
                    <span className="text-white/90 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Levels */}
      {course.levels && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2
                className="text-3xl font-black text-[#1E1B4B] mb-2"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Course Levels
              </h2>
              <p className="text-gray-600">
                Structured progression from beginner to mastery.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {course.levels.map((level, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-2xl p-5 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white hover:-translate-y-1"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm mb-4"
                    style={{ background: course.color }}
                  >
                    {level.level}
                  </div>
                  <h4
                    className="font-black text-[#1E1B4B] text-base mb-1"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {level.name}
                  </h4>
                  <p className="text-xs text-gray-500 mb-2">{level.duration}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{level.skills}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curriculum */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            <div>
              <h2
                className="text-3xl font-black text-[#1E1B4B] mb-5"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                What You Will Learn
              </h2>
              <ul className="space-y-3">
                {course.curriculum.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-50">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: course.color }}
                    >
                      {i + 1}
                    </div>
                    <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2
                className="text-3xl font-black text-[#1E1B4B] mb-5"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Certification
              </h2>
              <div
                className="rounded-2xl p-8 text-white"
                style={{ background: `linear-gradient(135deg, #1E1B4B, ${course.color})` }}
              >
                <div className="text-4xl mb-4">🏆</div>
                <h3
                  className="text-xl font-black mb-3"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  I-Genius Certified
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {course.certifications}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-[#1E1B4B] hover:-translate-y-0.5 transition-all duration-200"
                  style={{ background: "#FBBF24" }}
                >
                  Enrol Today
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-3xl font-black text-[#1E1B4B] mb-8 text-center"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Frequently Asked Questions
            </h2>
            <CourseFAQ faqs={faqs} color={course.color} />
          </div>
        </section>
      )}

      {/* Other courses */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-3xl font-black text-[#1E1B4B] mb-8 text-center"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Explore Other Courses
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {otherCourses.map((c, i) => (
              <Link
                key={c.id}
                href={c.url}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-violet-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-start gap-4"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl flex-shrink-0"
                  style={{ background: c.color }}
                >
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h3
                    className="font-black text-[#1E1B4B] mb-1"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {c.fullName}
                  </h3>
                  <p className="text-gray-500 text-xs mb-2">Age: {c.ageGroup} · {c.classMode}</p>
                  <p className="text-gray-600 text-sm">{c.shortDesc.substring(0, 80)}...</p>
                  <span
                    className="text-sm font-semibold mt-2 inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    style={{ color: c.color }}
                  >
                    Learn More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
