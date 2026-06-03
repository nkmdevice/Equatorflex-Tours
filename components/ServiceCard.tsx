"use client";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  image: string;
  index?: number;
}

export default function ServiceCard({ icon: Icon, title, description, href, image, index = 0 }: ServiceCardProps) {
  const scrollTo = () => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={scrollTo}
      className="group relative cursor-pointer bg-[#111111] border border-white/10 hover:border-[#D4AF37]/40 overflow-hidden transition-all duration-500"
    >
      {/* BG Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-500 scale-105 group-hover:scale-110 transition-transform"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-transparent" />

      <div className="relative p-6 h-full flex flex-col">
        {/* Icon */}
        <div className="w-12 h-12 border border-[#D4AF37]/30 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 flex items-center justify-center mb-5 transition-all duration-300">
          <Icon size={22} className="text-[#D4AF37]" />
        </div>

        <h3
          className="text-white font-semibold text-lg mb-3 group-hover:text-[#D4AF37] transition-colors duration-300"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        <p className="text-white/50 text-xs leading-relaxed flex-1 mb-5">{description}</p>

        <div className="flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest uppercase group-hover:gap-3 transition-all duration-300">
          <span>Explore</span>
          <ArrowRight size={13} />
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </motion.div>
  );
}
