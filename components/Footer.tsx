"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Share2, Globe, AtSign, Rss, ArrowRight, MessageCircle } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Footer() {
  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080808] border-t border-white/10">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div
                className="text-2xl font-bold text-[#D4AF37] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Equatorflex Tours
              </div>
              <div className="text-[9px] tracking-[0.4em] text-white/30 uppercase">Travel & Tourism</div>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-6">
              South Africa&apos;s premier luxury travel and tourism company. Crafting extraordinary journeys since 2014.
            </p>
            <div className="flex gap-3">
              {[Share2, Globe, AtSign, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-center text-white/40 hover:text-[#D4AF37] transition-all duration-300"
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-[0.3em] uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-[#D4AF37]" /> Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="text-xs text-white/40 hover:text-[#D4AF37] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-[0.3em] uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-[#D4AF37]" /> Services
            </h4>
            <ul className="space-y-2.5">
              {["Airport Transfers", "Executive Chauffeur", "Safari Packages", "Cultural Tours", "Corporate Travel", "Hotel Transfers", "Private Transfers"].map((s) => (
                <li key={s}>
                  <span className="text-xs text-white/40 hover:text-[#D4AF37] transition-colors cursor-pointer flex items-center gap-2 group">
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-[0.3em] uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-[#D4AF37]" /> Contact
            </h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <Phone size={13} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <a href="tel:+27000000000" className="text-xs text-white/40 hover:text-white transition-colors">
                  +27 000 000 000
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={13} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <a href="mailto:info@mzansielite.co.za" className="text-xs text-white/40 hover:text-white transition-colors">
                  info@mzansielite.co.za
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={13} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <span className="text-xs text-white/40">Johannesburg, Gauteng, South Africa</span>
              </li>
            </ul>

            {/* WhatsApp */}
            <a
              href="https://wa.me/27000000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] text-xs font-medium tracking-wide transition-all duration-300 w-fit"
            >
              <MessageCircle size={14} /> WhatsApp Us
            </a>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-[10px] text-white/30 tracking-wider uppercase mb-2">Newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-xs px-3 py-2.5 focus:outline-none focus:border-[#D4AF37]/40"
                />
                <button className="px-4 py-2.5 bg-[#D4AF37] text-black hover:bg-[#F0D060] transition-all text-xs font-semibold">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/20 tracking-wider">
            © 2025 Equatorflex Tours Travel & Tourism. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-[10px] text-white/20 hover:text-[#D4AF37] transition-colors tracking-wider">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
