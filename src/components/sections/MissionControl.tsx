"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface SystemStatus {
  name: string;
  status: string;
  statusColor: string;
  dotClass: string;
}

const SYSTEMS: SystemStatus[] = [
  { name: "NAV-01", status: "LAUNCHING SOON", statusColor: "text-green-400", dotClass: "status-active" },
  { name: "NAV-02", status: "IN DEVELOPMENT", statusColor: "text-ice-white", dotClass: "status-development" },
  { name: "NAV-03", status: "R&D IN PROGRESS", statusColor: "text-rocket-orange", dotClass: "status-research" },
];

const SUBSYSTEMS = [
  { name: "PROPULSION", status: "NOMINAL" },
  { name: "AVIONICS", status: "NOMINAL" },
  { name: "TELEMETRY", status: "ACTIVE" },
  { name: "NAVIGATION", status: "STANDBY" },
  { name: "RECOVERY", status: "STANDBY" },
  { name: "GROUND COMMS", status: "ACTIVE" },
];

export default function MissionControl() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mc-content",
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
    <section
      ref={sectionRef}
      id="mission-control"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mc-content">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-titanium" />
              <span className="text-label text-platinum">Telemetry & Status</span>
              <div className="w-8 h-px bg-titanium" />
            </div>
            <h2 className="heading-section text-lunar-white">
              Mission <span className="text-ice-white font-semibold">Control</span>
            </h2>
            <p className="text-sm text-moon-gray mt-3 max-w-xl mx-auto">
              Real-time operational readiness and vehicle development metrics.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* NAV Program Statuses */}
            {SYSTEMS.map((sys) => (
              <div key={sys.name} className="glass-card p-6 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-lg text-lunar-white">
                    {sys.name}
                  </h3>
                  <span className={`status-dot ${sys.dotClass}`} />
                </div>
                <p className={`text-mono text-xs font-semibold ${sys.statusColor}`}>
                  {sys.status}
                </p>
              </div>
            ))}
          </div>

          {/* Subsystem Status */}
          <div className="max-w-5xl mx-auto mt-6">
            <div className="glass-card p-6 border border-lunar-white/10">
              <h4 className="text-label text-platinum mb-5">
                Subsystem Health Indicators
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {SUBSYSTEMS.map((sub) => (
                  <div key={sub.name} className="text-center p-3 rounded bg-space-navy/50 border border-lunar-white/5">
                    <span className="text-mono text-moon-gray/60 text-[9px] block">
                      {sub.name}
                    </span>
                    <p
                      className={`text-mono text-[10px] mt-1 font-semibold ${
                        sub.status === "NOMINAL"
                          ? "text-green-400"
                          : sub.status === "ACTIVE"
                          ? "text-ice-white"
                          : "text-titanium"
                      }`}
                    >
                      {sub.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
