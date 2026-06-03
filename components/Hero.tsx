"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { heroSlides } from "@/lib/data";

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [end]);
  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const timer = setInterval(() => setCurrent((p) => (p + 1) % heroSlides.length), 5500);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 5000, suffix: "+", label: "Happy Clients" },
    { value: 24, suffix: "/7", label: "Support" },
    { value: 50, suffix: "+", label: "Premium Fleet" },
  ];

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${heroSlides[current].image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 mb-6"
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#D4AF37" color="#D4AF37" />
                  ))}
                </div>
                <span className="text-xs text-[#D4AF37] tracking-[0.3em] uppercase">
                  South Africa&apos;s Premier Luxury Travel
                </span>
              </motion.div>

              <h1
                className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none mb-6 text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {heroSlides[current].title.split(" ").map((word, i) => (
                  <span key={i} className={i === 2 || i === 3 ? "block italic text-[#D4AF37]" : "block"}>
                    {word}{" "}
                  </span>
                ))}
              </h1>

              <p className="text-base sm:text-xl text-white/70 mb-10 leading-relaxed max-w-xl font-light tracking-wide">
                {heroSlides[current].subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#F0D060" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo("services")}
                  className="px-8 py-4 bg-[#D4AF37] text-black font-semibold tracking-widest uppercase text-sm transition-all duration-300"
                >
                  Explore Services
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo("transportation")}
                  className="px-8 py-4 border border-[#D4AF37]/60 text-[#D4AF37] font-semibold tracking-widest uppercase text-sm hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats */}
          {loaded && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-24 left-4 right-4 sm:left-8 sm:right-8 max-w-7xl"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#D4AF37]/20 border border-[#D4AF37]/20">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-black/60 backdrop-blur-sm px-6 py-4 text-center">
                    <div
                      className="text-2xl sm:text-3xl font-bold text-[#D4AF37]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 right-4 sm:right-8 z-10 flex flex-col gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-1 transition-all duration-500 ${
              i === current ? "h-8 bg-[#D4AF37]" : "h-3 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        onClick={() => scrollTo("services")}
      >
        <ChevronDown size={28} className="text-[#D4AF37]/60" />
      </motion.div>
    </section>
  );
}
