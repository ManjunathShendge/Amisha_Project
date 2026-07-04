"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#process" },
  { label: "Subjects", href: "#subjects" },
  { label: "Why Yours Wisely", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/6 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-royal-blue flex items-center justify-center shadow-lg shadow-royal-blue/30">
                <Image
                  src="/images/logo.svg"
                  alt="Yours Wisely"
                  width={40}
                  height={40}
                  className="object-contain w-9 h-9"
                />
              </div>
              <span className="text-xl font-bold tracking-tight">Yours Wisely</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Building India's future Student Success Platform. Personalized home tuition,
              academic mentorship, and continuous growth for students in Classes 6-12.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-warm-gold/10 hover:border-warm-gold/30 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} className="text-warm-gold" />
              </a>
              <a
                href="https://instagram.com/yourswisely"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-warm-gold/10 hover:border-warm-gold/30 transition-colors"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-warm-gold">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-warm-gold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="text-sm text-white/50 hover:text-warm-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-warm-gold mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-warm-gold mt-0.5 shrink-0" />
                <a href="tel:+919999999999" className="text-sm text-white/50 hover:text-warm-gold transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-warm-gold mt-0.5 shrink-0" />
                <a href="mailto:hello@yourswisely.com" className="text-sm text-white/50 hover:text-warm-gold transition-colors">
                  hello@yourswisely.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-warm-gold mt-0.5 shrink-0" />
                <span className="text-sm text-white/50">New Delhi, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-warm-gold mb-5">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-warm-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Yours Wisely. All rights reserved.
          </p>
          <p className="text-xs text-white/40">Made with care for India's students.</p>
        </div>
      </div>
    </footer>
  );
}
