"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, Building2, MapPin, Map, Globe, Users, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { franchiseInfo } from "@/lib/data";

const iconMap = { Home, Building2, MapPin, Map, Globe, Users };

export default function FranchiseContent() {
  return (
    <div>
      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {franchiseInfo.stats.map((stat, i) => {
              const Icon = iconMap[stat.icon] || MapPin;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center hover:shadow-lg hover:border-violet-200 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: "#F5F3FF" }}>
                    <Icon size={22} style={{ color: "#7C3AED" }} />
                  </div>
                  <div className="text-2xl font-black text-[#7C3AED] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-xs font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-12" style={{ background: "#F5F3FF" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl sm:text-4xl font-black text-[#1E1B4B] mb-4"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              {franchiseInfo.tagline}
            </h2>
            <p className="text-gray-600 leading-relaxed">{franchiseInfo.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Franchise Models */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#7C3AED" }}>
              Choose Your Model
            </p>
            <h2
              className="text-3xl sm:text-4xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Franchise Models
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {franchiseInfo.models.map((model, i) => {
              const Icon = iconMap[model.icon] || Home;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="rounded-3xl overflow-hidden shadow-xl shadow-gray-100/40 border border-gray-100 hover:shadow-2xl hover:shadow-violet-100/30 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Header */}
                  <div
                    className="p-8"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)"
                          : "linear-gradient(135deg, #7C2D12, #C2410C, #F97316)",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                        <Icon size={24} className="text-white" />
                      </div>
                      <h3
                        className="text-2xl font-black text-white"
                        style={{ fontFamily: "var(--font-nunito)" }}
                      >
                        {model.type}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: "Investment", value: model.investment },
                        { label: "Coverage", value: model.area },
                        { label: "Students", value: model.students },
                        { label: "Est. Returns", value: model.returns },
                      ].map((info, j) => (
                        <div key={j}>
                          <div className="text-white/60 text-xs mb-0.5">{info.label}</div>
                          <div className="text-white font-semibold text-sm">{info.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-white p-8">
                    <h4 className="font-black text-[#1E1B4B] mb-4" style={{ fontFamily: "var(--font-nunito)" }}>
                      What You Get
                    </h4>
                    <ul className="space-y-2.5 mb-6">
                      {model.benefits.map((benefit, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: model.color }} />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-white text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                      style={{ background: model.color }}
                    >
                      Apply for {model.type}
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16" style={{ background: "#F5F3FF" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#7C3AED" }}>
              Step by Step
            </p>
            <h2
              className="text-3xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              How to Get Started
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {franchiseInfo.process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50 hover:shadow-lg hover:border-violet-200 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-4"
                  style={{ background: i % 2 === 0 ? "#7C3AED" : "#F97316" }}
                >
                  {step.step}
                </div>
                <h3
                  className="font-black text-[#1E1B4B] mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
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
              className="text-3xl font-black mb-3"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Ready to Start Your Franchise?
            </h2>
            <p className="text-violet-200 text-sm mb-7">
              Contact our franchise team today. We'll walk you through the entire process and help you choose the right model.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-[#1E1B4B] text-sm hover:-translate-y-0.5 transition-all shadow-lg"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                Apply for Franchise
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+917770045402"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-sm border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                <Phone size={16} />
                +91 7770045402
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
