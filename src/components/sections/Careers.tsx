"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  "Aerospace Engineering",
  "Propulsion Systems",
  "Avionics & Flight Software",
  "Embedded Systems",
  "Guidance, Navigation & Control",
  "Computational Physics & AI",
  "Orbital Logistics & R&D",
  "Strategic Growth & Operations",
];

export default function Careers() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".careers-content",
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
    <section ref={sectionRef} id="careers" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="careers-content text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Careers
            </span>
            <div className="w-8 h-px bg-titanium" />
          </div>

          <h2 className="heading-section mb-4 text-lunar-white">
            Join the <span className="text-ice-white font-semibold">Mission</span>
          </h2>
          <p className="text-body-lg text-moon-gray max-w-2xl mx-auto mb-10 leading-relaxed">
            We are looking for dedicated engineers, researchers, and builders
            to push the boundaries of propulsion and access to orbit.
          </p>

          {/* Department tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto">
            {CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="text-mono text-[11px] px-4 py-2 border border-lunar-white/10 rounded bg-space-navy/50 text-platinum hover:border-titanium/50 hover:text-ice-white transition-all duration-300 cursor-default"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* CTA Box */}
          <div className="glass-card p-8 max-w-lg mx-auto border border-lunar-white/10">
            <p className="text-sm text-moon-gray mb-6 leading-relaxed">
              Interested in contributing to the NAV program? Reach out with your
              background, portfolio, or area of technical specialty.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-space-navy border border-lunar-white/20 text-ice-white font-heading text-sm tracking-wide rounded hover:bg-dark-slate hover:border-titanium transition-all duration-300 font-medium"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
