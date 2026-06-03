"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Share2, Globe, AtSign, Rss, CheckCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", email: "", phone: "", message: "" }); }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#080808] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          label="Reach Us"
          title="Get In"
          titleGold="Touch"
          subtitle="Ready to plan your journey? Our team of travel specialists is available 24/7 to craft your perfect South African experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              {[
                { icon: Phone, label: "Phone", value: "+27 000 000 000", href: "tel:+27000000000" },
                { icon: Mail, label: "Email", value: "info@mzansielite.co.za", href: "mailto:info@mzansielite.co.za" },
                { icon: MapPin, label: "Location", value: "Johannesburg, Gauteng, South Africa", href: "#" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 border border-white/10 hover:border-[#D4AF37]/30 bg-[#111111] hover:bg-[#D4AF37]/5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 border border-[#D4AF37]/30 group-hover:border-[#D4AF37] flex items-center justify-center flex-shrink-0 transition-colors">
                    <item.icon size={16} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white/30 text-[10px] tracking-widest uppercase">{item.label}</p>
                    <p className="text-white text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/27000000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-6 py-4 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] font-medium tracking-wide transition-all duration-300 w-fit"
            >
              <MessageCircle size={18} />
              <span className="text-sm">Chat on WhatsApp</span>
            </a>

            {/* Social */}
            <div>
              <p className="text-white/30 text-xs tracking-widest uppercase mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[Share2, Globe, AtSign, Rss].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-center text-white/40 hover:text-[#D4AF37] transition-all duration-300">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative h-48 bg-[#111111] border border-white/10 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1591411185234-41aa84618a4f?w=800&q=80')" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/80 px-4 py-2 border border-[#D4AF37]/30 text-xs text-[#D4AF37] tracking-widest uppercase">
                  📍 Johannesburg, South Africa
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#111111] border border-white/10 p-8">
            {!sent ? (
              <>
                <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Send Us a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                  />
                  <textarea
                    rows={5}
                    placeholder="How can we help you plan your journey?"
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40 transition-colors resize-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full py-4 bg-[#D4AF37] text-black font-semibold tracking-widest uppercase text-sm flex items-center justify-center gap-2 hover:bg-[#F0D060] transition-all"
                  >
                    <Send size={15} /> Send Message
                  </motion.button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle size={48} className="text-[#D4AF37] mb-4" />
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-white/50 text-sm">Our team will respond within 24 hours.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
