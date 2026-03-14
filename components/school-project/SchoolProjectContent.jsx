"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { School, Users, MapPin, BookOpen, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { schoolProjectInfo } from "@/lib/data";

const iconMap = { School, Users, MapPin, BookOpen };

export default function SchoolProjectContent() {
  return (
    <div>
      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {schoolProjectInfo.stats.map((stat, i) => {
              const Icon = iconMap[stat.icon] || BookOpen;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center hover:shadow-lg hover:border-violet-200 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{ background: "#F5F3FF" }}
                  >
                    <Icon size={22} style={{ color: "#7C3AED" }} />
                  </div>
                  <div
                    className="text-2xl font-black text-[#7C3AED] mb-1"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-xs font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About the Program */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Benefits for Schools */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-5"
                style={{ background: "#F5F3FF", color: "#7C3AED", border: "1px solid #DDD6FE" }}
              >
                For Schools
              </div>
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1E1B4B] mb-5"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Why Schools Love the I-Genius Program
              </h2>
              <ul className="space-y-3">
                {schoolProjectInfo.benefits.forSchools.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                    <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#7C3AED" }} />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Benefits for Students */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-5"
                style={{ background: "#FFF7ED", color: "#F97316", border: "1px solid #FED7AA" }}
              >
                For Students
              </div>
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1E1B4B] mb-5"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                Benefits for Students
              </h2>
              <ul className="space-y-3">
                {schoolProjectInfo.benefits.forStudents.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                    <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#F97316" }} />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Offered */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2
              className="text-3xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Programs We Offer in Schools
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {schoolProjectInfo.programs.map((prog, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:border-violet-200 transition-all duration-300 bg-white"
              >
                <div
                  className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white font-black text-lg"
                  style={{
                    background:
                      i === 0
                        ? "#7C3AED"
                        : i === 1
                        ? "#F97316"
                        : "#FBBF24",
                  }}
                >
                  {i + 1}
                </div>
                <h3
                  className="font-black text-[#1E1B4B] text-lg mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {prog.name}
                </h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium text-gray-700">Age Group:</span> {prog.ageGroup}</p>
                  <p><span className="font-medium text-gray-700">Duration:</span> {prog.duration}</p>
                  <p><span className="font-medium text-gray-700">Frequency:</span> {prog.frequency}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2
              className="text-3xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              How It Works
            </h2>
            <p className="text-gray-600 mt-2 text-sm">Simple 5-step process to bring I-Genius to your school</p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-violet-200 to-orange-200 hidden md:block" />
            <div className="space-y-5">
              {schoolProjectInfo.process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 items-start"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-base flex-shrink-0 z-10 shadow-lg"
                    style={{ background: i % 2 === 0 ? "#7C3AED" : "#F97316" }}
                  >
                    {step.step}
                  </div>
                  <div className="bg-white rounded-2xl p-5 flex-1 shadow-sm border border-gray-50">
                    <h3
                      className="font-black text-[#1E1B4B] mb-1"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-10 text-white"
            style={{ background: "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)" }}
          >
            <h2
              className="text-3xl font-black mb-4"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Bring I-Genius to Your School
            </h2>
            <p className="text-violet-200 text-sm mb-7 leading-relaxed">
              Join 165+ schools that have partnered with I-Genius to offer world-class brain development programs to their students. Contact us for a free school demo session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-[#1E1B4B] text-sm hover:-translate-y-0.5 transition-all shadow-lg"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                Contact for School Partnership
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+917770045402"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-sm border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                <Phone size={16} />
                Call: +91 7770045402
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
