"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { featuredDestinations } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function FeaturedDestinations() {
  const [current, setCurrent] = useState(0);
  const total = featuredDestinations.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          label="Featured"
          title="Iconic"
          titleGold="Destinations"
          subtitle="Curated experiences across South Africa's most extraordinary landscapes and cities."
        />

        <div className="relative">
          {/* Main slider */}
          <div className="relative h-[480px] sm:h-[560px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${featuredDestinations[current].image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3 block">
                      {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                    <h3
                      className="text-3xl sm:text-5xl font-bold text-white mb-3"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {featuredDestinations[current].name}
                    </h3>
                    <p className="text-white/60 text-sm sm:text-base mb-6 max-w-md">
                      {featuredDestinations[current].description}
                    </p>
                    <motion.button
                      whileHover={{ x: 6 }}
                      onClick={() => scrollTo(featuredDestinations[current].href)}
                      className="flex items-center gap-3 px-6 py-3 bg-[#D4AF37] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#F0D060] transition-all duration-300"
                    >
                      {featuredDestinations[current].cta}
                      <ArrowRight size={14} />
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-2 mt-3">
            {featuredDestinations.map((dest, i) => (
              <button
                key={dest.id}
                onClick={() => setCurrent(i)}
                className={`relative flex-1 h-16 sm:h-20 overflow-hidden transition-all duration-300 ${i === current ? "ring-1 ring-[#D4AF37]" : "opacity-50 hover:opacity-80"}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${dest.image}')` }}
                />
                <div className="absolute inset-0 bg-black/30" />
                <span className="absolute bottom-1.5 left-2 text-[9px] text-white/80 tracking-wider uppercase hidden sm:block">
                  {dest.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-5 z-10">
            <button
              onClick={prev}
              className="w-10 h-10 bg-black/60 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-white transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-5 z-10">
            <button
              onClick={next}
              className="w-10 h-10 bg-black/60 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-white transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
