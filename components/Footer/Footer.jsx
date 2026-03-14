import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Youtube, Facebook, MessageCircle } from "lucide-react";
import { companyInfo, courses } from "@/lib/data";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "School Project", href: "/school-project" },
  { label: "Franchise", href: "/franchise" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "#1E1B4B" }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg"
                style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
              >
                iG
              </div>
              <div>
                <div className="font-black text-xl tracking-tight text-white" style={{ fontFamily: "var(--font-nunito)" }}>
                  I-GENIUS
                </div>
                <div className="text-xs text-violet-300" style={{ fontFamily: "var(--font-poppins)" }}>
                  Abacus Academy
                </div>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Unlock the Genius Within every child. ISO 9001:2015 certified abacus, Vedic Math & Rubik Cube training for kids aged 5–18. Authorized by EBVTR Govt. of India.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-900/60 text-violet-300 border border-violet-700/50">
                ISO 9001:2015
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-900/40 text-orange-300 border border-orange-700/50">
                EBVTR Certified
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-900/40 text-yellow-300 border border-yellow-700/50">
                Since 2007
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href={companyInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 hover:bg-[#E1306C] transition-all duration-200 group"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={companyInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 hover:bg-[#FF0000] transition-all duration-200"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
              <a
                href={companyInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 hover:bg-[#1877F2] transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={companyInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 hover:bg-[#25D366] transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Courses */}
          <div>
            <h4 className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-nunito)" }}>
              Our Courses
            </h4>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.id}>
                  <Link
                    href={course.url}
                    className="flex items-start gap-2 text-gray-400 hover:text-violet-300 transition-colors text-sm group"
                  >
                    <span className="text-violet-500 mt-0.5">›</span>
                    <div>
                      <div className="font-medium text-gray-300 group-hover:text-violet-300 transition-colors">
                        {course.name}
                      </div>
                      <div className="text-xs text-gray-500">{course.ageGroup}</div>
                    </div>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/courses"
                  className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors mt-2"
                >
                  <span>›</span> All Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-nunito)" }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-violet-300 transition-colors text-sm"
                  >
                    <span className="text-violet-500">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-nunito)" }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-violet-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  {companyInfo.address.line1}, {companyInfo.address.line2},{" "}
                  {companyInfo.address.city} - {companyInfo.address.pincode},{" "}
                  {companyInfo.address.state}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phoneRaw}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-violet-300 transition-colors text-sm"
                >
                  <Phone size={16} className="text-violet-400 flex-shrink-0" />
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-violet-300 transition-colors text-sm"
                >
                  <Mail size={16} className="text-violet-400 flex-shrink-0" />
                  {companyInfo.email}
                </a>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
            >
              Book Free Demo Class
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} {companyInfo.fullName}. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-sm text-center">
            Designed & Developed by{" "}
            <a
              href="https://richsystemsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 hover:text-violet-300 transition-colors font-medium"
            >
              Rich System Solutions Pvt Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
