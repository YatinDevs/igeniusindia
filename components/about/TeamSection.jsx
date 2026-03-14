"use client";

import { motion } from "framer-motion";
import { teamMembers } from "@/lib/data";

function MemberCard({ member, index, isFounder }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-violet-100/30 transition-all duration-300 hover:-translate-y-1 border border-gray-50"
    >
      {/* Avatar area */}
      <div
        className="h-48 flex items-center justify-center relative"
        style={{
          background: isFounder
            ? "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)"
            : "linear-gradient(135deg, #F5F3FF, #EDE9FE)",
        }}
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black shadow-xl"
          style={{
            background: isFounder
              ? "rgba(255,255,255,0.15)"
              : "linear-gradient(135deg, #7C3AED, #F97316)",
            color: "white",
            fontFamily: "var(--font-nunito)",
          }}
        >
          {member.name.charAt(0)}
        </div>
        {isFounder && (
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: "rgba(251, 191, 36, 0.25)",
              color: "#FDE68A",
              border: "1px solid rgba(251,191,36,0.3)",
            }}
          >
            ★ Founder
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h4
          className="text-lg font-black text-[#1E1B4B] mb-1"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          {member.name}
        </h4>
        <p className="text-[#7C3AED] font-semibold text-sm mb-1">
          {member.designation}
        </p>
        <p className="text-gray-500 text-xs mb-3">{member.qualification}</p>
        <p className="text-gray-600 text-xs leading-relaxed">{member.description}</p>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  return (
    <section className="py-20" style={{ background: "#F5F3FF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#7C3AED" }}
          >
            Our Team
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B]"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            The People Behind I-Genius
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto text-sm">
            Passionate educators and professionals committed to unlocking every child's potential.
          </p>
        </motion.div>

        {/* Founders */}
        <div className="flex justify-center mb-10">
          <div className="max-w-xs w-full">
            {teamMembers.founders.map((member, i) => (
              <MemberCard key={i} member={member} index={i} isFounder={true} />
            ))}
          </div>
        </div>

        {/* Leaders */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.leaders.map((member, i) => (
            <MemberCard key={i} member={member} index={i} isFounder={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
