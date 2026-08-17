"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface NavVehicle {
  id: string;
  name: string;
  status: string;
  statusColor: string;
  description: string;
  dotClass: string;
}

const NAV_VEHICLES: NavVehicle[] = [
  {
    id: "nav-01",
    name: "NAV-01",
    status: "LAUNCHING SOON",
    statusColor: "text-green-400",
    description:
      "The first vehicle in the NAV program, representing Navgal's near-term rocket development and validation milestone.",
    dotClass: "status-active",
  },
  {
    id: "nav-02",
    name: "NAV-02",
    status: "IN DEVELOPMENT",
    statusColor: "text-ice-white",
    description:
      "The next stage of the NAV program, currently being built with advanced systems and improved capabilities.",
    dotClass: "status-development",
  },
  {
    id: "nav-03",
    name: "NAV-03",
    status: "R&D IN PROGRESS",
    statusColor: "text-rocket-orange",
    description:
      "An active research and development program exploring next-generation propulsion and systems architecture.",
    dotClass: "status-research",
  },
];

const NAV3_SYSTEMS = [
  { name: "PROPULSION", level: "research" as const },
  { name: "SYSTEMS", level: "early" as const },
  { name: "AVIONICS", level: "concept" as const },
];

function getProgressWidth(level: "research" | "early" | "concept"): string {
  switch (level) {
    case "research":
      return "60%";
    case "early":
      return "45%";
    case "concept":
      return "30%";
  }
}

function getProgressLabel(level: "research" | "early" | "concept"): string {
  switch (level) {
    case "research":
      return "ACTIVE RESEARCH";
    case "early":
      return "EARLY DEVELOPMENT";
    case "concept":
      return "CONCEPT PHASE";
  }
}

export default function NavProgram() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".nav-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".nav-cards-container",
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const active = NAV_VEHICLES[activeTab];

  return (
    <section
      ref={sectionRef}
      id="nav-program"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="nav-header mb-16 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              NAV Program
            </span>
            <div className="w-8 h-px bg-titanium" />
          </div>
          <h2 className="heading-section text-lunar-white">
            The <span className="text-ice-white font-semibold">NAV</span> Rocket Program
          </h2>
          <p className="text-sm text-moon-gray mt-3 max-w-2xl mx-auto">
            The central development story of Navgal Aerospace — a progressive
            series of rocket systems advancing aerospace engineering.
          </p>
        </div>

        {/* Tab selectors */}
        <div className="flex justify-center gap-3 mb-16 nav-cards-container">
          {NAV_VEHICLES.map((vehicle, i) => (
            <button
              key={vehicle.id}
              onClick={() => setActiveTab(i)}
              className={`nav-card px-7 py-3 rounded font-heading text-sm tracking-wider transition-all duration-300 ${
                activeTab === i
                  ? "bg-dark-slate border border-lunar-white/30 text-ice-white font-semibold shadow-lg shadow-black/40"
                  : "border border-lunar-white/10 text-moon-gray hover:border-lunar-white/20 hover:text-lunar-white bg-space-navy/50"
              }`}
            >
              {vehicle.name}
            </button>
          ))}
        </div>

        {/* Active Vehicle Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Rocket Visual */}
          <div className="relative flex justify-center">
            <div className="relative">
              {activeTab <= 1 ? (
                <Image
                  src="/assets/rockets/navgal-rocket-transparent.png"
                  alt={`${active.name} — Visual Representation`}
                  width={350}
                  height={630}
                  className={`object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-all duration-700 ${
                    activeTab === 1 ? "opacity-60 grayscale-[40%]" : ""
                  }`}
                />
              ) : (
                /* NAV-03 Technical Blueprint Visual */
                <div className="w-[350px] h-[630px] border border-lunar-white/15 bg-space-navy/60 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-lunar-white/5 to-transparent" />
                  <div className="text-center space-y-6 relative z-10 p-8 w-full">
                    <div className="w-16 h-16 mx-auto border border-rocket-orange/30 rounded-full flex items-center justify-center bg-dark-slate/80">
                      <div className="w-3 h-3 bg-rocket-orange rounded-full animate-pulse-glow" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-lunar-white">
                      NAV-03
                    </h3>
                    <p className="text-mono text-rocket-orange text-xs tracking-widest font-semibold">
                      RESEARCH & DEVELOPMENT
                    </p>

                    {/* Progress bars */}
                    <div className="space-y-4 w-full pt-4">
                      {NAV3_SYSTEMS.map((sys) => (
                        <div key={sys.name}>
                          <div className="flex justify-between text-[10px] mb-1.5">
                            <span className="text-mono text-moon-gray">
                              {sys.name}
                            </span>
                            <span className="text-mono text-platinum/70">
                              {getProgressLabel(sys.level)}
                            </span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-bar-fill"
                              style={{
                                width: getProgressWidth(sys.level),
                                background:
                                  "linear-gradient(90deg, #FF6A2A, rgba(255,106,42,0.4))",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <span className="text-mono text-moon-gray/40 text-[9px]">
                        STATUS
                      </span>
                      <p className="text-mono text-rocket-orange text-xs mt-1 font-semibold">
                        R&D IN PROGRESS
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className={`status-dot ${active.dotClass}`} />
                <span className={`text-mono text-xs font-semibold ${active.statusColor}`}>
                  {active.status}
                </span>
              </div>
              <h3 className="heading-section text-lunar-white">{active.name}</h3>
            </div>

            <p className="text-body-lg text-moon-gray leading-relaxed">{active.description}</p>

            {/* Vehicle specs placeholder */}
            <div className="glass-card p-6 space-y-4 border border-lunar-white/10">
              <h4 className="text-label text-platinum">Program Overview</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px]">
                    DESIGNATION
                  </span>
                  <p className="text-sm text-ice-white font-medium mt-0.5">
                    {active.name}
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px]">
                    STATUS
                  </span>
                  <p className={`text-sm font-medium mt-0.5 ${active.statusColor}`}>
                    {active.status}
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px]">
                    TYPE
                  </span>
                  <p className="text-sm text-ice-white font-medium mt-0.5">
                    Sounding Rocket
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px]">
                    PROGRAM
                  </span>
                  <p className="text-sm text-ice-white font-medium mt-0.5">
                    NAV Series
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
