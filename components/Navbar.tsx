"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navItems.map((item) => item.id);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3 shadow-2xl" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("#home")} className="flex flex-col leading-tight group">
            <span
              className="text-xl sm:text-2xl font-bold tracking-wider"
              style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
            >
              Equatorflex Tours
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] text-white/50 uppercase group-hover:text-white/70 transition-colors">
              Travel & Tourism
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.href)}
                className={`relative px-3 py-2 text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                  activeSection === item.id ? "text-[#D4AF37]" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#D4AF37]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href="tel:+27000000000"
              className="flex items-center gap-2 text-xs text-white/70 hover:text-[#D4AF37] transition-colors tracking-wide"
            >
              <Phone size={14} />
              <span>+27 000 000 000</span>
            </a>
            <button
              onClick={() => scrollTo("#transportation")}
              className="px-5 py-2 text-xs font-semibold tracking-widest uppercase text-black bg-[#D4AF37] hover:bg-[#F0D060] transition-all duration-300"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 text-white/80 hover:text-[#D4AF37] transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-40 w-full sm:w-80 bg-[#0f0f0f] border-l border-[#D4AF37]/20 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <span style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }} className="text-xl font-bold">
                Equatorflex Tours
              </span>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-6">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <button
                      onClick={() => scrollTo(item.href)}
                      className={`w-full text-left px-4 py-3 text-sm tracking-widest uppercase border-l-2 transition-all duration-300 ${
                        activeSection === item.id
                          ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5"
                          : "border-transparent text-white/60 hover:text-white hover:border-white/30"
                      }`}
                    >
                      {item.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="p-6 border-t border-white/10">
              <button
                onClick={() => scrollTo("#transportation")}
                className="w-full py-3 text-sm font-semibold tracking-widest uppercase text-black bg-[#D4AF37] hover:bg-[#F0D060] transition-all"
              >
                Book Now
              </button>
              <a
                href="tel:+27000000000"
                className="mt-3 flex items-center justify-center gap-2 text-xs text-white/50 hover:text-[#D4AF37] transition-colors"
              >
                <Phone size={13} /> +27 000 000 000
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 xl:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
