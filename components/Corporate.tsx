"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, CheckCircle } from "lucide-react";
import { corporateLocations } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import BookingModal from "./BookingModal";

export default function Corporate() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="corporate" className="py-24 bg-[#0d0d0d] relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
              <Briefcase size={18} className="text-[#D4AF37]" />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
          </div>
          <SectionHeader
            label="Business"
            title="Corporate Travel"
            titleGold="Management"
            subtitle="Seamless, professional business travel across South Africa's leading commercial hubs. Dedicated account management and flexible fleet solutions."
            align="left"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Locations */}
            <div>
              <h3 className="text-white/50 text-xs tracking-[0.3em] uppercase mb-5">Service Locations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {corporateLocations.map((loc, i) => (
                  <motion.div
                    key={loc.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="border border-white/10 hover:border-[#D4AF37]/30 p-4 bg-[#111111] hover:bg-[#D4AF37]/5 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={13} className="text-[#D4AF37]" />
                      <span className="text-white font-medium text-sm group-hover:text-[#D4AF37] transition-colors">
                        {loc.name}
                      </span>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed">{loc.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Features + Form */}
            <div className="space-y-6">
              <div className="border border-[#D4AF37]/20 bg-[#111111] p-6">
                <h3 className="text-white font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Executive Travel Package
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Dedicated account manager",
                    "24/7 priority support line",
                    "Monthly billing and reporting",
                    "Flexible fleet — sedans to minibuses",
                    "Confidentiality guaranteed",
                    "Uniformed professional drivers",
                    "Travel policy compliance",
                    "Multi-location coordination",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-xs text-white/60">
                      <CheckCircle size={12} className="text-[#D4AF37] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent mb-5" />
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full py-3 bg-[#D4AF37] text-black font-semibold tracking-widest uppercase text-xs hover:bg-[#F0D060] transition-all"
                >
                  Request Corporate Quote
                </button>
              </div>

              {/* Business booking form */}
              <div className="border border-white/10 bg-[#111111] p-6">
                <h4 className="text-white/70 text-xs tracking-widest uppercase mb-4">Quick Corporate Enquiry</h4>
                <div className="space-y-3">
                  <input type="text" placeholder="Company Name" className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40" />
                  <input type="text" placeholder="Contact Person" className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40" />
                  <input type="email" placeholder="Business Email" className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40" />
                  <select className="w-full bg-[#1a1a1a] border border-white/10 text-white/60 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40">
                    <option value="">Select Location</option>
                    {corporateLocations.map((l) => <option key={l.name}>{l.name}</option>)}
                  </select>
                  <textarea rows={2} placeholder="Brief travel requirements..." className="w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-white/20 text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37]/40 resize-none" />
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full py-3 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase hover:bg-[#D4AF37]/10 transition-all"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} preselectedPackage="Corporate Travel Management" />
    </>
  );
}
