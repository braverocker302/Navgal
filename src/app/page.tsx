"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LogoReveal from "@/components/sections/LogoReveal";
import Hero from "@/components/sections/Hero";
import MissionVision from "@/components/sections/MissionVision";
import About from "@/components/sections/About";
import NavProgram from "@/components/sections/NavProgram";
import Technology from "@/components/sections/Technology";
import Research from "@/components/sections/Research";
import OrbitalSustainability from "@/components/sections/OrbitalSustainability";
import MissionControl from "@/components/sections/MissionControl";
import Education from "@/components/sections/Education";
import Team from "@/components/sections/Team";
import Projects from "@/components/sections/Projects";
import News from "@/components/sections/News";
import Gallery from "@/components/sections/Gallery";
import Partners from "@/components/sections/Partners";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";

// Dynamic import for 3D scene — client only
const SceneProvider = dynamic(
  () => import("@/components/three/SceneProvider"),
  { ssr: false }
);

export default function Home() {
  // Always start with the cinematic logo reveal on every refresh
  const [phase, setPhase] = useState<"reveal" | "main">("reveal");

  const handleRevealComplete = useCallback(() => {
    setPhase("main");
  }, []);

  return (
    <>
      {/* Logo Reveal video on every refresh */}
      {phase === "reveal" && (
        <LogoReveal onComplete={handleRevealComplete} />
      )}

      {/* Main Website with smooth crossfade */}
      <div
        className={`transition-opacity duration-1000 ${
          phase === "main" ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* 3D Atmospheric Canvas */}
        <SceneProvider />

        {/* Navigation */}
        <Navbar />

        {/* Content Journey */}
        <main className="content-overlay">
          <Hero />
          <MissionVision />
          <About />
          <NavProgram />
          <Technology />
          <Research />
          <OrbitalSustainability />
          <MissionControl />
          <Education />
          <Team />
          <Projects />
          <News />
          <Gallery />
          <Partners />
          <Careers />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
