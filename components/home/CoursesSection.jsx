"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Users, BookOpen } from "lucide-react";
import { courses } from "@/lib/data";

const courseGradients = [
  "linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)",
  "linear-gradient(135deg, #C2410C 0%, #F97316 100%)",
  "linear-gradient(135deg, #B45309 0%, #FBBF24 100%)",
];

const courseIconDoodles = [
  "/doodles/compass_1.png",
  "/doodles/book_2.png",
  "/doodles/cap_1.png",
];

export default function CoursesSection() {
  return (
    <section className="py-20" style={{ background: "#F5F3FF" }}>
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
            What We Teach
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Our Brain Development Courses
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Structured programs designed by experts to develop your child's mental abilities, concentration, and academic confidence.
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-3 gap-7">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100/50 hover:shadow-2xl hover:shadow-violet-200/30 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Card Top — Gradient */}
              <div
                className="relative h-48 flex items-center justify-center overflow-hidden"
                style={{ background: courseGradients[i] }}
              >
                {/* Doodle */}
                <div className="absolute top-4 right-4 opacity-25 group-hover:opacity-40 transition-opacity">
                  <Image
                    src={courseIconDoodles[i]}
                    alt=""
                    width={60}
                    height={60}
                    className="animate-float"
                  />
                </div>

                {/* Course number */}
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-black text-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Big icon area */}
                <div className="text-center">
                  <div
                    className="text-6xl font-black text-white/20 mb-1 leading-none"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {course.name.slice(0, 1)}
                  </div>
                  <div className="text-white text-2xl font-black" style={{ fontFamily: "var(--font-nunito)" }}>
                    {course.name}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: `${course.color}15`,
                      color: course.color,
                    }}
                  >
                    Age: {course.ageGroup}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                    {course.classMode}
                  </span>
                </div>

                <h3
                  className="text-xl font-black text-[#1E1B4B] mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {course.fullName}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {course.shortDesc}
                </p>

                {/* Mini stats */}
                <div className="flex items-center gap-4 mb-5 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} style={{ color: course.color }} />
                    {course.duration}
                  </span>
                </div>

                {/* Benefits preview */}
                <ul className="space-y-1.5 mb-5">
                  {course.benefits.slice(0, 3).map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1" style={{ color: course.color }}>✓</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <Link
                  href={course.url}
                  className="group/btn flex items-center gap-2 font-semibold text-sm transition-all duration-200"
                  style={{ color: course.color }}
                >
                  Explore Course
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white text-sm shadow-lg hover:shadow-violet-300/40 hover:-translate-y-0.5 transition-all duration-200"
            style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)" }}
          >
            View All Courses
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
