"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type ResearchStatus = "RESEARCH" | "DEVELOPMENT" | "PROTOTYPE" | "PLANNED";

interface ResearchArea {
  name: string;
  description: string;
  status: ResearchStatus;
}

const RESEARCH_AREAS: ResearchArea[] = [
  {
    name: "Next-Generation Propulsion",
    description:
      "Advancing propulsion architectures beyond current baseline systems for elevated specific impulse and reliability.",
    status: "RESEARCH",
  },
  {
    name: "In-Space Resource Utilization",
    description:
      "Developing onboard resource generation capabilities to extend orbital mission duration and reduce launch mass.",
    status: "DEVELOPMENT",
  },
  {
    name: "Autonomous Flight Systems",
    description:
      "Researching autonomous guidance, navigation, and control algorithms for agile trajectory corrections.",
    status: "RESEARCH",
  },
  {
    name: "Advanced Materials",
    description:
      "Investigating lightweight, high-temperature composite materials for propulsion and structural integrity.",
    status: "PLANNED",
  },
  {
    name: "Orbital Mechanics Optimization",
    description:
      "Developing high-speed numerical solvers for optimal delta-v trajectory planning and rendezvous calculations.",
    status: "DEVELOPMENT",
  },
  {
    name: "Space Debris Mitigation",
    description:
      "Researching optical detection, capture dynamics, and deorbit systems for long-term orbital sustainability.",
    status: "RESEARCH",
  },
];

function getStatusStyle(status: ResearchStatus) {
  switch (status) {
    case "RESEARCH":
      return { color: "text-rocket-orange", bg: "bg-rocket-orange/10", border: "border-rocket-orange/30" };
    case "DEVELOPMENT":
      return { color: "text-ice-white", bg: "bg-space-navy", border: "border-lunar-white/20" };
    case "PROTOTYPE":
      return { color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/30" };
    case "PLANNED":
      return { color: "text-titanium", bg: "bg-space-navy", border: "border-lunar-white/10" };
  }
}

export default function Research() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".rd-header",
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
        ".rd-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".rd-grid",
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="research"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="rd-header mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Research & Development
            </span>
          </div>
          <h2 className="heading-section max-w-3xl text-lunar-white">
            Pushing the boundaries of{" "}
            <span className="text-ice-white font-semibold">aerospace</span> technology
          </h2>
          <p className="text-sm text-moon-gray mt-3 max-w-2xl">
            Targeted R&D programs exploring breakthrough propulsion, autonomous flight, and sustainable orbital infrastructure.
          </p>
        </div>

        {/* R&D Grid */}
        <div className="rd-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESEARCH_AREAS.map((area) => {
            const style = getStatusStyle(area.status);
            return (
              <div
                key={area.name}
                className="rd-card glass-card p-6 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-heading font-semibold text-sm text-lunar-white group-hover:text-ice-white transition-colors pr-3">
                    {area.name}
                  </h3>
                  <span
                    className={`text-mono text-[9px] px-2.5 py-1 rounded whitespace-nowrap font-medium tracking-wider ${style.color} ${style.bg} border ${style.border}`}
                  >
                    {area.status}
                  </span>
                </div>
                <p className="text-xs text-moon-gray leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
