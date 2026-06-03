import { chauffeurPackages } from "@/lib/data";
import PackageCard from "./PackageCard";
import SectionHeader from "./SectionHeader";
import { UserCheck } from "lucide-react";

export default function Chauffeur() {
  return (
    <section id="chauffeur" className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#D4AF37]/3 rounded-full -translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
            <UserCheck size={18} className="text-[#D4AF37]" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
        </div>
        <SectionHeader
          label="On-Demand"
          title="Disposable"
          titleGold="Chauffeur"
          subtitle="Your own professional driver for any duration — from a swift hour to a full 17-hour executive day. Flexible, discreet, and impeccably presented."
          align="left"
        />

        {/* Luxury vehicle callout */}
        <div className="mb-10 p-6 border border-[#D4AF37]/20 bg-[#D4AF37]/5 flex flex-col sm:flex-row items-center gap-6">
          <div
            className="w-16 h-16 rounded-full bg-cover bg-center flex-shrink-0 border-2 border-[#D4AF37]/40"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=200&q=80')" }}
          />
          <div>
            <p className="text-white font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Premium Luxury Fleet</p>
            <p className="text-white/50 text-xs leading-relaxed">Mercedes-Benz E-Class, BMW 5 Series, Audi A6 and executive MPVs. All vehicles are immaculately maintained, air-conditioned and equipped with complimentary Wi-Fi.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {chauffeurPackages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
