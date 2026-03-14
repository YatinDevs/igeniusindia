"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, GraduationCap, School, Globe, Star } from "lucide-react";

const iconMap = {
  MapPin,
  Users,
  GraduationCap,
  School,
  Globe,
  Star,
};

const statsData = [
  {
    value: 550,
    suffix: "+",
    label: "Authorized Franchisees",
    icon: "MapPin",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    value: 150000,
    suffix: "+",
    label: "Students Trained",
    icon: "Users",
    color: "#F97316",
    bg: "#FFF7ED",
  },
  {
    value: 50,
    suffix: "+",
    label: "Qualified Trainers",
    icon: "GraduationCap",
    color: "#FBBF24",
    bg: "#FFFBEB",
  },
  {
    value: 165,
    suffix: "+",
    label: "School Associations",
    icon: "School",
    color: "#10B981",
    bg: "#ECFDF5",
  },
  {
    value: 5,
    suffix: "",
    label: "Countries Presence",
    icon: "Globe",
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
];

function useCountUp(target, duration = 2000, isVisible) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, isVisible]);

  return count;
}

function StatCard({ stat, index, isVisible }) {
  const Icon = iconMap[stat.icon];
  const count = useCountUp(stat.value, 2000, isVisible);

  const displayValue =
    stat.value >= 1000
      ? count >= 1000
        ? `${(count / 1000).toFixed(0)},${String(count % 1000).padStart(3, "0")}`
        : count.toString()
      : count.toString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-violet-100/30 transition-all duration-300 hover:-translate-y-1 border border-gray-50"
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: stat.bg }}
      >
        <Icon size={26} style={{ color: stat.color }} />
      </div>
      <div
        className="text-3xl xl:text-4xl font-black mb-1"
        style={{
          fontFamily: "var(--font-nunito)",
          color: stat.color,
        }}
      >
        {displayValue}
        {stat.suffix}
      </div>
      <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
    </motion.div>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20"
      style={{ background: "#F5F3FF" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "#7C3AED" }}>
            Our Impact
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E1B4B]"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Numbers That Speak for Themselves
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {statsData.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} isVisible={isVisible} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          Trusted by families across India and 5 countries since 2007 · ISO 9001:2015 Certified
        </motion.p>
      </div>
    </section>
  );
}
