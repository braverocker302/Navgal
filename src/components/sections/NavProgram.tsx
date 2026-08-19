"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NavProgramItem } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

interface NavProgramProps {
  items?: NavProgramItem[];
}

function getStatusColor(status: string) {
  switch (status) {
    case "LAUNCHING SOON":
    case "ACTIVE":
      return "text-green-400";
    case "IN DEVELOPMENT":
    case "TESTING":
      return "text-[#D6A84F]";
    case "R&D IN PROGRESS":
    case "R&D":
    case "PLANNED":
      return "text-[#D85C32]";
    default:
      return "text-[#9AA6B2]";
  }
}

function getDotClass(status: string) {
  switch (status) {
    case "LAUNCHING SOON":
    case "ACTIVE":
      return "status-active";
    case "IN DEVELOPMENT":
    case "TESTING":
      return "status-development";
    default:
      return "status-research";
  }
}

export default function NavProgram({
  items = INITIAL_CMS_SEED.nav_programs,
}: NavProgramProps) {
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

  if (!items || items.length === 0) return null;
  const active = items[activeTab] || items[0];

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
            <span className="text-label text-platinum uppercase">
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
          {items.map((vehicle, i) => (
            <button
              key={vehicle.slug || `nav-${i}`}
              onClick={() => setActiveTab(i)}
              className={`nav-card px-7 py-3 rounded font-heading text-sm tracking-wider transition-all duration-300 cursor-pointer ${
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
          {/* Rocket Visual / Progress Blueprint */}
          <div className="relative flex justify-center">
            <div className="relative">
              {active.slug !== "nav-3" ? (
                <Image
                  src={active.hero_image || "/assets/rockets/navgal-rocket-transparent.png"}
                  alt={`${active.name} — Visual Representation`}
                  width={350}
                  height={630}
                  className={`object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-all duration-700 ${
                    activeTab === 1 ? "opacity-75" : ""
                  }`}
                />
              ) : (
                /* NAV-03 Technical Blueprint Visual with Dynamic CMS Progress */
                <div className="w-[350px] h-[630px] border border-lunar-white/15 bg-space-navy/60 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-lunar-white/5 to-transparent" />
                  <div className="text-center space-y-6 relative z-10 p-8 w-full">
                    <div className="w-16 h-16 mx-auto border border-[#D85C32]/30 rounded-full flex items-center justify-center bg-dark-slate/80">
                      <div className="w-3 h-3 bg-[#D85C32] rounded-full animate-pulse-glow" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-lunar-white">
                      {active.name}
                    </h3>
                    <p className="text-mono text-[#D85C32] text-xs tracking-widest font-semibold">
                      {active.status_label || active.status}
                    </p>

                    {/* Progress bars from CMS */}
                    <div className="space-y-4 w-full pt-4">
                      <div>
                        <div className="flex justify-between text-[10px] mb-1.5">
                          <span className="text-mono text-moon-gray">PROPULSION</span>
                          <span className="text-mono text-[#D6A84F] font-semibold">
                            {active.progress_propulsion > 0 ? `${active.progress_propulsion}%` : "R&D IN PROGRESS"}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${Math.max(active.progress_propulsion, 15)}%`,
                              background: "linear-gradient(90deg, #D6A84F, rgba(214,168,79,0.4))",
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] mb-1.5">
                          <span className="text-mono text-moon-gray">SYSTEMS</span>
                          <span className="text-mono text-[#D6A84F] font-semibold">
                            {active.progress_systems > 0 ? `${active.progress_systems}%` : "R&D IN PROGRESS"}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${Math.max(active.progress_systems, 15)}%`,
                              background: "linear-gradient(90deg, #D85C32, rgba(216,92,50,0.4))",
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] mb-1.5">
                          <span className="text-mono text-moon-gray">AVIONICS</span>
                          <span className="text-mono text-[#D6A84F] font-semibold">
                            {active.progress_avionics > 0 ? `${active.progress_avionics}%` : "R&D IN PROGRESS"}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${Math.max(active.progress_avionics, 15)}%`,
                              background: "linear-gradient(90deg, #D6A84F, rgba(214,168,79,0.4))",
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <span className="text-mono text-moon-gray/40 text-[9px]">
                        DEVELOPMENT STATE
                      </span>
                      <p className="text-mono text-[#D85C32] text-xs mt-1 font-semibold">
                        {active.status}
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
                <span className={`status-dot ${getDotClass(active.status)}`} />
                <span className={`text-mono text-xs font-semibold uppercase ${getStatusColor(active.status)}`}>
                  {active.status_label || active.status}
                </span>
              </div>
              <h3 className="heading-section text-lunar-white">{active.name}</h3>
              <p className="text-xs text-[#D6A84F] font-mono mt-1 font-semibold">
                {active.vehicle_type}
              </p>
            </div>

            <p className="text-body-lg text-moon-gray leading-relaxed">
              {active.description}
            </p>

            {/* Vehicle specs from CMS */}
            <div className="glass-card p-6 space-y-4 border border-lunar-white/10">
              <h4 className="text-label text-platinum">Program Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px] uppercase">
                    Objective
                  </span>
                  <p className="text-xs text-ice-white font-medium mt-0.5">
                    {active.mission_objective}
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px] uppercase">
                    Status
                  </span>
                  <p className={`text-xs font-medium mt-0.5 ${getStatusColor(active.status)}`}>
                    {active.status}
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px] uppercase">
                    Next Milestone
                  </span>
                  <p className="text-xs text-ice-white font-medium mt-0.5">
                    {active.next_milestone}
                  </p>
                </div>
                <div>
                  <span className="text-mono text-moon-gray/50 text-[10px] uppercase">
                    Program
                  </span>
                  <p className="text-xs text-[#D6A84F] font-mono font-medium mt-0.5">
                    NAV Fleet Architecture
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
