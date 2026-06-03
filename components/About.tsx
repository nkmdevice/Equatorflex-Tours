"use client";
import { motion } from "framer-motion";
import { Award, Users, Clock, Car, CheckCircle, Target, Heart } from "lucide-react";
import SectionHeader from "./SectionHeader";

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Clock, value: "24/7", label: "Support" },
  { icon: Car, value: "50+", label: "Premium Fleet" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#D4AF37]/3 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <SectionHeader
          label="Our Story"
          title="About Equatorflex"
          titleGold="Tours"
          subtitle="A decade of extraordinary South African journeys, crafted with passion and delivered with precision."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <div
                className="h-64 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80')" }}
              />
              <div className="grid grid-rows-2 gap-3">
                <div
                  className="bg-cover bg-center"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&q=80')" }}
                />
                <div
                  className="bg-cover bg-center"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80')" }}
                />
              </div>
            </div>
            {/* Gold accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-[#D4AF37]/40 -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#D4AF37]/10 -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-white/60 text-sm leading-loose mb-6">
              Founded in Johannesburg, Equatorflex Tours Travel & Tourism has spent over a decade redefining what luxury travel means in South Africa. From our first airport transfer to managing complex corporate travel programmes, we&apos;ve built our reputation on three pillars: reliability, elegance, and genuine South African warmth.
            </p>

            {/* Mission */}
            <div className="border-l-2 border-[#D4AF37] pl-5 mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Target size={15} className="text-[#D4AF37]" />
                <span className="text-xs tracking-widest uppercase text-[#D4AF37]">Our Mission</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed italic">
                &ldquo;To deliver extraordinary travel experiences that showcase the beauty of South Africa, while providing world-class service that exceeds every expectation.&rdquo;
              </p>
            </div>

            {/* Why Choose Us */}
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Heart size={15} className="text-[#D4AF37]" />
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Why Choose Equatorflex Tours</span>
            </h4>
            <ul className="space-y-2.5">
              {[
                "Fully licensed and insured fleet of luxury vehicles",
                "Trained, professional and discreet drivers",
                "Tailored itineraries for every budget and need",
                "Deep local knowledge and expert guides",
                "24/7 customer support and emergency line",
                "BEE-compliant South African company",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs text-white/60">
                  <CheckCircle size={13} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#D4AF37]/15 border border-[#D4AF37]/15">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0f0f0f] px-8 py-10 text-center group hover:bg-[#D4AF37]/5 transition-colors duration-300"
            >
              <stat.icon size={24} className="text-[#D4AF37]/60 group-hover:text-[#D4AF37] mx-auto mb-3 transition-colors" />
              <div
                className="text-3xl sm:text-4xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
