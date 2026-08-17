"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proj-content",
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
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="proj-content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Active Programs
            </span>
          </div>
          <h2 className="heading-section max-w-3xl mb-12 text-lunar-white">
            Building the <span className="text-ice-white font-semibold">propulsion engineering</span> that matters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                name: "NAV Propulsion System",
                description: "Development and ground validation of the high-efficiency propulsion architecture powering the NAV rocket series.",
                tech: "Propulsion Engineering",
                status: "IN DEVELOPMENT",
                statusClass: "text-ice-white bg-space-navy border-lunar-white/20",
              },
              {
                name: "Flight Avionics Suite",
                description: "Integrated flight computers, sensor arrays, telemetry downlinks, and real-time guidance hardware.",
                tech: "Avionics & Embedded Systems",
                status: "IN DEVELOPMENT",
                statusClass: "text-ice-white bg-space-navy border-lunar-white/20",
              },
              {
                name: "Ground Operations Architecture",
                description: "Modular launch interface, checkout consoles, and real-time mission control telemetry streaming systems.",
                tech: "Systems Engineering",
                status: "IN DEVELOPMENT",
                statusClass: "text-ice-white bg-space-navy border-lunar-white/20",
              },
              {
                name: "Trajectory & Physics Simulator",
                description: "Multiphysics aerodynamic and trajectory simulation engine for precision ascent and staging optimization.",
                tech: "Software & AI/ML",
                status: "ACTIVE R&D",
                statusClass: "text-rocket-orange bg-rocket-orange/10 border-rocket-orange/30",
              },
            ].map((project) => (
              <div key={project.name} className="glass-card p-6 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading font-semibold text-lunar-white group-hover:text-ice-white transition-colors">{project.name}</h3>
                  <span className={`text-mono text-[9px] px-2.5 py-1 rounded border whitespace-nowrap ml-3 font-medium tracking-wider ${project.statusClass}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-xs text-moon-gray leading-relaxed mb-4">{project.description}</p>
                <span className="text-mono text-titanium text-[10px] font-medium tracking-wide">{project.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
