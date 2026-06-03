import { leisurePackages } from "@/lib/data";
import PackageCard from "./PackageCard";
import SectionHeader from "./SectionHeader";
import { Palmtree } from "lucide-react";

export default function Leisure() {
  return (
    <section id="leisure" className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/3 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
            <Palmtree size={18} className="text-[#D4AF37]" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
        </div>
        <SectionHeader
          label="Getaways"
          title="Leisure &"
          titleGold="Holiday Packages"
          subtitle="Escape to South Africa's most breathtaking destinations — from the wild Kruger plains to scenic Hartbeespoort shores."
          align="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {leisurePackages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
