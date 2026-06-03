"use client";
import { Car, Palmtree, Map, UserCheck, Briefcase } from "lucide-react";
import ServiceCard from "./ServiceCard";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Car,
    title: "Transportation & Shuttles",
    description: "Premium airport transfers, hotel shuttles and private transfers across Johannesburg and beyond.",
    href: "#transportation",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
  },
  {
    icon: Palmtree,
    title: "Leisure & Holiday",
    description: "Unforgettable safari packages, Hartbeespoort escapes, and luxury bush retreats.",
    href: "#leisure",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
  },
  {
    icon: Map,
    title: "City & Cultural Tours",
    description: "Immersive Soweto, Johannesburg, Apartheid Museum and cultural village experiences.",
    href: "#tours",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80",
  },
  {
    icon: UserCheck,
    title: "Disposable Chauffeur",
    description: "Your personal driver for an hour or the entire day — flexible, professional, and discreet.",
    href: "#chauffeur",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
  },
  {
    icon: Briefcase,
    title: "Corporate Travel Management",
    description: "End-to-end business travel solutions across Rosebank, Sandton, Bryanston and beyond.",
    href: "#corporate",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/3 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <SectionHeader
          label="What We Offer"
          title="Our Premium"
          titleGold="Services"
          subtitle="From seamless airport transfers to life-changing safari adventures — every journey crafted with excellence."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
