"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { navItems, companyInfo } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      ref={dropdownRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg shadow-violet-100/50 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg transition-transform group-hover:scale-105"
              style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
            >
              iG
            </div>
            <div>
              <span
                className={`font-black text-xl tracking-tight transition-colors ${
                  isScrolled ? "text-[#1E1B4B]" : "text-white"
                }`}
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                I-GENIUS
              </span>
              <div
                className={`text-xs font-medium leading-none transition-colors ${
                  isScrolled ? "text-gray-500" : "text-violet-200"
                }`}
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                Abacus Academy
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.dropdown ? (
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === item.label ? null : item.label
                      )
                    }
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isScrolled
                        ? isActive(item.href) && item.href !== "#"
                          ? "text-[#7C3AED] bg-violet-50"
                          : "text-gray-700 hover:text-[#7C3AED] hover:bg-violet-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isScrolled
                        ? isActive(item.href)
                          ? "text-[#7C3AED] bg-violet-50"
                          : "text-gray-700 hover:text-[#7C3AED] hover:bg-violet-50"
                        : isActive(item.href)
                        ? "text-white bg-white/20"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl shadow-violet-100/50 border border-violet-100/30 overflow-hidden z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="flex items-start gap-3 px-4 py-3 hover:bg-violet-50 transition-colors group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: "#F5F3FF" }}
                        >
                          <span className="text-[#7C3AED] text-sm">●</span>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-800 group-hover:text-[#7C3AED]">
                            {sub.label}
                          </div>
                          {sub.desc && (
                            <div className="text-xs text-gray-500 mt-0.5">
                              {sub.desc}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              href="#"
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-2"
              style={{
                borderColor: "#F97316",
                color: isScrolled ? "#F97316" : "#fff",
                background: isScrolled ? "transparent" : "rgba(249,115,22,0.15)",
              }}
            >
              View Result
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200 shadow-lg hover:shadow-violet-300/50 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
              }}
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`xl:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 shadow-xl max-h-[85vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {/* Phone */}
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#7C3AED] bg-violet-50 rounded-lg mb-3"
            >
              <Phone size={16} />
              {companyInfo.phone}
            </a>

            {navItems.map((item) => (
              <div key={item.label}>
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() =>
                        setMobileExpanded(
                          mobileExpanded === item.label ? null : item.label
                        )
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-[#7C3AED] hover:bg-violet-50 rounded-lg transition-colors"
                    >
                      {item.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          mobileExpanded === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileExpanded === item.label && (
                      <div className="pl-4 mt-1 space-y-1">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-[#7C3AED] hover:bg-violet-50 rounded-lg transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive(item.href)
                        ? "text-[#7C3AED] bg-violet-50"
                        : "text-gray-700 hover:text-[#7C3AED] hover:bg-violet-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile CTA */}
            <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">
              <Link
                href="#"
                className="w-full text-center px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-[#F97316] text-[#F97316] hover:bg-orange-50 transition-colors"
              >
                View Result
              </Link>
              <Link
                href="/contact"
                className="w-full text-center px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all"
                style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)" }}
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
