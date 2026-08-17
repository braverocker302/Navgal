"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const TECHNOLOGIES = [
  {
    name: "Advanced Propulsion",
    description:
      "Developing next-generation propulsion systems for reliable and efficient space access.",
    icon: "🔥",
    highlight: "Core System",
  },
  {
    name: "Dual-Fuel Systems",
    description:
      "Pioneering dual-fuel architectures that enable operational flexibility and mission performance.",
    icon: "⚡",
    highlight: "Propulsion",
  },
  {
    name: "Onboard Resource Generation",
    description:
      "Creating technologies for in-situ resource generation to enhance orbital mission duration.",
    icon: "♻️",
    highlight: "Sustainability",
  },
  {
    name: "Avionics & Flight Systems",
    description:
      "Integrated avionics and flight control systems designed for mission-critical reliability.",
    icon: "📡",
    highlight: "Guidance",
  },
  {
    name: "Telemetry & Navigation",
    description:
      "Real-time high-throughput telemetry acquisition and autonomous navigation solutions.",
    icon: "🛰️",
    highlight: "Telemetry",
  },
  {
    name: "Recovery Systems",
    description:
      "Developing recovery and atmospheric deceleration technologies to support stage reusability.",
    icon: "🪂",
    highlight: "Recovery",
  },
  {
    name: "Embedded Systems",
    description:
      "Custom hardened embedded hardware and firmware architectures for space flight.",
    icon: "🔧",
    highlight: "Hardware",
  },
  {
    name: "AI & Simulation",
    description:
      "High-fidelity computational physics simulation and machine learning for flight dynamics.",
    icon: "🧠",
    highlight: "Computation",
  },
];

export default function Technology() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-header",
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
        ".tech-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".tech-grid",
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
      id="technology"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="tech-header mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Technology Capabilities
            </span>
          </div>
          <h2 className="heading-section max-w-3xl text-lunar-white">
            Engineering the systems that make{" "}
            <span className="text-ice-white font-semibold">space access</span>{" "}
            possible
          </h2>
          <p className="text-sm text-moon-gray mt-3 max-w-2xl">
            A cohesive engineering stack combining propulsion, autonomous avionics, and onboard sustainability.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="tech-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TECHNOLOGIES.map((tech) => (
            <div
              key={tech.name}
              className="tech-card glass-card p-6 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{tech.icon}</span>
                <span className="text-mono text-[9px] px-2 py-0.5 rounded bg-space-navy border border-lunar-white/10 text-titanium">
                  {tech.highlight}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-sm text-lunar-white mb-2 group-hover:text-ice-white transition-colors">
                {tech.name}
              </h3>
              <p className="text-xs text-moon-gray leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
