"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    subject: "General Enquiry",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const subjects = [
    "General Enquiry",
    "Book Free Demo Class",
    "Franchise Enquiry",
    "School Project Enquiry",
    "Career Enquiry",
    "Other",
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");

    // Reset after 4 seconds
    setTimeout(() => {
      setStatus("idle");
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        subject: "General Enquiry",
        message: "",
      });
    }, 4000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100 outline-none transition-all duration-200 text-gray-800 placeholder:text-gray-400 text-sm bg-white";

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-10 shadow-xl border border-gray-50 text-center"
      >
        <div
          className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
          style={{ background: "#DCFCE7" }}
        >
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h3
          className="text-2xl font-black text-[#1E1B4B] mb-3"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          Message Sent Successfully!
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Thank you for reaching out to I-Genius. Our team will get back to you within 24 hours. We look forward to helping unlock your child's genius!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl p-8 shadow-xl border border-gray-50"
    >
      <h3
        className="text-2xl font-black text-[#1E1B4B] mb-6"
        style={{ fontFamily: "var(--font-nunito)" }}
      >
        Send Us a Message
      </h3>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            City / Location <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="Your city"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Subject
        </label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={inputClass}
        >
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Tell us how we can help you..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-sm shadow-lg hover:shadow-violet-300/40 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)" }}
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send size={16} />
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center mt-4">
        We typically respond within 24 hours on working days.
      </p>
    </motion.form>
  );
}
