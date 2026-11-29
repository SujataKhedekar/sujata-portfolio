import SectionRail from "@/components/SectionRail";
import Hero from "@/components/Hero";
import HelixRibbonHero from "@/components/ui/HelixRibbonHero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Stack from "@/components/Stack";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Archive from "@/components/Archive";
import Footer from "@/components/Footer";
import Interactions from "@/components/Interactions";
import { ArrowUp } from "lucide-react";

export default function Home() {
  return (
    <>
      <SectionRail />
      <div id="root" className="w-full relative overflow-x-clip">
        <Hero />
        {/* <HelixRibbonHero /> */}
          <About />
        <Marquee />
      
        <Stats />
        <Stack />
        <Projects />
        {/* <Archive /> */}
        <Footer />
      </div>
      <button
        type="button"
        id="back-to-top"
        aria-label="Back to top"
        className="footer-glass-pill flex h-12 w-12 items-center justify-center rounded-full text-white/60 hover:text-white"
      >
        <ArrowUp className="w-5 h-5 block" aria-hidden="true" />
      </button>
      <Interactions />
      
    </>
  );
}
