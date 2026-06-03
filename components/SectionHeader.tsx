"use client";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  titleGold?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({ label, title, titleGold, subtitle, align = "center" }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {label && (
        <div className={`flex items-center gap-3 mb-4 ${align === "center" ? "justify-center" : ""}`}>
          <div className="h-px w-8 bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">{label}</span>
          <div className="h-px w-8 bg-[#D4AF37]" />
        </div>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}{" "}
        {titleGold && <span className="text-[#D4AF37] italic">{titleGold}</span>}
      </h2>
      {subtitle && (
        <p className={`text-white/50 text-sm sm:text-base leading-relaxed mt-4 font-light ${align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
