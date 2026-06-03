import { transportationPackages } from "@/lib/data";
import PackageCard from "./PackageCard";
import SectionHeader from "./SectionHeader";
import { Car } from "lucide-react";

export default function Transportation() {
  return (
    <section id="transportation" className="py-24 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
            <Car size={18} className="text-[#D4AF37]" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
        </div>
        <SectionHeader
          label="Transfers"
          title="Transportation &"
          titleGold="Shuttles"
          subtitle="Reliable, punctual and premium vehicle transfers for every occasion — from airport runs to executive appointments."
          align="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {transportationPackages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
