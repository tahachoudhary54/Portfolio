"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { VanteHero } from "@/components/hero/VanteHero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { initPortfolioMotion } from "@/lib/animations";

export default function HomePage() {
  useEffect(() => {
    const cleanup = initPortfolioMotion();
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f4f1ea]">
      <Navbar />
      <main>
        <VanteHero />
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Process />
      </main>
      <Contact />
    </div>
  );
}
