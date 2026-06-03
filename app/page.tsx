import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import Transportation from "@/components/Transportation";
import Leisure from "@/components/Leisure";
import Tours from "@/components/Tours";
import Chauffeur from "@/components/Chauffeur";
import Corporate from "@/components/Corporate";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <FeaturedDestinations />
      <Transportation />
      <Leisure />
      <Tours />
      <Chauffeur />
      <Corporate />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
