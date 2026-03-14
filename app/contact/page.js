import { buildMetadata, getBreadcrumbSchema } from "@/utils/seoConfig";
import ContactForm from "@/components/contact/ContactForm";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook, MessageCircle } from "lucide-react";

export const metadata = buildMetadata("contact");

export default function ContactPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Hero */}
      <section
        className="pt-32 pb-16 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 50%, #7C3AED 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(249,115,22,0.2)", color: "#FED7AA", border: "1px solid rgba(249,115,22,0.3)" }}
          >
            We're Here to Help
          </div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Contact Us
          </h1>
          <p className="text-violet-200 text-lg">
            Have questions? Want to book a free demo? Looking for a franchise? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            {/* Left: Form */}
            <ContactForm />

            {/* Right: Contact Info */}
            <div>
              {/* Address Card */}
              <div
                className="rounded-3xl p-8 text-white mb-6"
                style={{ background: "linear-gradient(135deg, #1E1B4B, #4C1D95, #7C3AED)" }}
              >
                <h3
                  className="text-xl font-black mb-6"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  Contact Information
                </h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-violet-200 text-xs font-semibold mb-1 uppercase tracking-wider">Address</div>
                      <div className="text-white text-sm leading-relaxed">
                        {companyInfo.address.line1},<br />
                        {companyInfo.address.line2},<br />
                        {companyInfo.address.city} - {companyInfo.address.pincode},<br />
                        {companyInfo.address.state}, India
                      </div>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-violet-200 text-xs font-semibold mb-1 uppercase tracking-wider">Phone</div>
                      <a
                        href={`tel:${companyInfo.phoneRaw}`}
                        className="text-white text-sm font-semibold hover:text-violet-200 transition-colors"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-violet-200 text-xs font-semibold mb-1 uppercase tracking-wider">Email</div>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-white text-sm font-semibold hover:text-violet-200 transition-colors"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-violet-200 text-xs font-semibold mb-1 uppercase tracking-wider">Working Hours</div>
                      <div className="text-white text-sm">
                        Mon–Fri: 9:00 AM – 6:00 PM<br />
                        Saturday: 9:00 AM – 2:00 PM<br />
                        Sunday: Closed
                      </div>
                    </div>
                  </li>
                </ul>

                {/* Social */}
                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="text-violet-200 text-xs font-semibold mb-3 uppercase tracking-wider">Follow Us</div>
                  <div className="flex gap-3">
                    <a
                      href={companyInfo.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E1306C] flex items-center justify-center transition-all"
                      aria-label="Instagram"
                    >
                      <Instagram size={16} className="text-white" />
                    </a>
                    <a
                      href={companyInfo.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#FF0000] flex items-center justify-center transition-all"
                      aria-label="YouTube"
                    >
                      <Youtube size={16} className="text-white" />
                    </a>
                    <a
                      href={companyInfo.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1877F2] flex items-center justify-center transition-all"
                      aria-label="Facebook"
                    >
                      <Facebook size={16} className="text-white" />
                    </a>
                    <a
                      href={companyInfo.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-all"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle size={16} className="text-white" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Map embed */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.245!2d73.7897!3d20.0059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSilver+Plaza+Canada+Corner+Nashik!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="I-Genius Abacus Academy Location - Nashik"
                />
              </div>

              {/* WhatsApp CTA */}
              <a
                href={companyInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold text-white text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                style={{ background: "#25D366" }}
              >
                <MessageCircle size={20} />
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-12" style={{ background: "#F5F3FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2
              className="text-2xl font-black text-[#1E1B4B]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Other Ways to Reach Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: "🎓",
                title: "Book a Free Demo",
                desc: "Experience I-Genius with a free trial class. No commitment required.",
                cta: "Book Now",
                href: "#",
                color: "#7C3AED",
              },
              {
                icon: "🏢",
                title: "Franchise Enquiry",
                desc: "Interested in starting your own I-Genius centre? Talk to our franchise team.",
                cta: "Enquire",
                href: "/franchise",
                color: "#F97316",
              },
              {
                icon: "🏫",
                title: "School Partnership",
                desc: "Want to bring I-Genius to your school? We'd love to partner with you.",
                cta: "Partner With Us",
                href: "/school-project",
                color: "#10B981",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-violet-200 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3
                  className="font-black text-[#1E1B4B] mb-2"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 px-5 py-2 rounded-full font-semibold text-white text-sm hover:-translate-y-0.5 transition-all"
                  style={{ background: item.color }}
                >
                  {item.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
