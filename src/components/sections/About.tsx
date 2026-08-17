"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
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
    <section ref={sectionRef} id="about" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section header */}
        <div className="about-reveal mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              About Navgal
            </span>
          </div>
          <h2 className="heading-section max-w-3xl text-lunar-white">
            Building the future of{" "}
            <span className="text-ice-white font-semibold">space access</span> through
            engineering excellence
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main narrative */}
          <div className="lg:col-span-2 space-y-6 about-reveal">
            <p className="text-body-lg text-moon-gray leading-relaxed">
              Navgal Aerospace is an aerospace technology company focused on
              advanced propulsion, rocket systems, orbital logistics, and
              long-term orbital sustainability. We are developing breakthrough
              propulsion technologies that will enable more cost-effective and
              reliable access to space.
            </p>
            <p className="text-body-lg text-moon-gray leading-relaxed">
              Our engineering philosophy is rooted in practical innovation. We
              combine rigorous engineering methodology with forward-looking
              research to solve real challenges in space access and orbital
              operations.
            </p>
            <p className="text-body-lg text-moon-gray leading-relaxed">
              Looking ahead, Navgal is committed to orbital sustainability. Our
              long-term direction includes developing technologies for
              space-debris collection and removal, contributing to a cleaner and
              more sustainable orbital environment.
            </p>
          </div>

          {/* Stats / Key points */}
          <div className="space-y-4 about-reveal">
            <div className="glass-card p-5 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
              <span className="text-mono text-moon-gray/60 text-[10px] uppercase tracking-wider">Focus</span>
              <p className="font-heading font-semibold mt-1 text-ice-white text-base">Advanced Propulsion</p>
            </div>
            <div className="glass-card p-5 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
              <span className="text-mono text-moon-gray/60 text-[10px] uppercase tracking-wider">Program</span>
              <p className="font-heading font-semibold mt-1 text-ice-white text-base">NAV Rocket Series</p>
            </div>
            <div className="glass-card p-5 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
              <span className="text-mono text-moon-gray/60 text-[10px] uppercase tracking-wider">Innovation</span>
              <p className="font-heading font-semibold mt-1 text-ice-white text-base">Dual-Fuel Systems</p>
            </div>
            <div className="glass-card p-5 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
              <span className="text-mono text-moon-gray/60 text-[10px] uppercase tracking-wider">Long-Term</span>
              <p className="font-heading font-semibold mt-1 text-rocket-orange text-base">Orbital Sustainability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
