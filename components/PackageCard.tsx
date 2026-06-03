"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle } from "lucide-react";
import { Package } from "@/types";
import BookingModal from "./BookingModal";
import PaymentButtons from "./PaymentButtons";

interface PackageCardProps {
  pkg: Package;
  index?: number;
}

export default function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const formatted = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(pkg.price);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative bg-[#111111] border border-white/10 hover:border-[#D4AF37]/40 overflow-hidden transition-all duration-500 flex flex-col"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <motion.div
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url('${pkg.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
          {pkg.duration && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-2.5 py-1.5 border border-[#D4AF37]/30">
              <Clock size={11} className="text-[#D4AF37]" />
              <span className="text-[10px] text-white/80 tracking-wider">{pkg.duration}</span>
            </div>
          )}
          {/* Price badge */}
          <div className="absolute bottom-3 left-3 bg-[#D4AF37] px-3 py-1">
            <span className="text-black font-bold text-sm tracking-wider">{formatted}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3
            className="text-white font-semibold text-base mb-2 group-hover:text-[#D4AF37] transition-colors"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {pkg.name}
          </h3>
          <p className="text-white/50 text-xs leading-relaxed mb-4 flex-1">{pkg.description}</p>

          {/* Features */}
          {pkg.features && (
            <ul className="space-y-1.5 mb-5">
              {pkg.features.slice(0, 4).map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-white/60">
                  <CheckCircle size={11} className="text-[#D4AF37] flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {/* Gold line */}
          <div className="h-px bg-gradient-to-r from-[#D4AF37]/40 to-transparent mb-4" />

          <PaymentButtons amount={pkg.price} packageName={pkg.name} onBookNow={() => setModalOpen(true)} />
        </div>

        {/* Left gold accent */}
        <motion.div
          animate={{ height: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.4 }}
          className="absolute left-0 top-0 w-0.5 bg-gradient-to-b from-[#D4AF37] to-transparent"
        />
      </motion.div>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} preselectedPackage={pkg.name} />
    </>
  );
}
