import { tourPackages } from "@/lib/data";
import PackageCard from "./PackageCard";
import SectionHeader from "./SectionHeader";
import { Map } from "lucide-react";

export default function Tours() {
  return (
    <section id="tours" className="py-24 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
            <Map size={18} className="text-[#D4AF37]" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
        </div>
        <SectionHeader
          label="Tours"
          title="City & Cultural"
          titleGold="Experiences"
          subtitle="Discover the soul of South Africa through immersive city tours, vibrant township visits and rich cultural village experiences."
          align="left"
        />

        {/* Description Tours */}
        <div className="mb-8">
          <h3 className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">Scheduled Tour Descriptions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {[
              "Soweto & Johannesburg Full Day",
              "Soweto & Johannesburg Schedule",
              "Soweto, Joburg & Apartheid Museum",
              "Soweto, Joburg & Apartheid Private",
              "Soweto, Joburg & Gold Reef City",
              "Soweto, Joburg & Lesedi Village",
              "Soweto, Joburg & Pretoria",
            ].map((t) => (
              <div key={t} className="border border-white/10 px-3 py-2 text-xs text-white/50 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all cursor-pointer">
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {tourPackages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
