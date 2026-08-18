"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AboutContent } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  content?: AboutContent;
}

export default function About({ content = INITIAL_CMS_SEED.about }: AboutProps) {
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
            start: "top 80%",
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
      id="about"
      className="relative min-h-screen min-h-[100svh] w-full flex items-center justify-center py-28 lg:py-40 bg-[#05070B] border-t border-[#F2F5F7]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 w-full">
        {/* Section header */}
        <div className="about-reveal mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#D6A84F]" />
            <span className="text-label text-[#D6A84F] uppercase tracking-widest text-xs font-semibold">
              ABOUT NAVGAL AEROSPACE
            </span>
          </div>
          <h2 className="heading-section max-w-4xl text-[#F2F5F7] tracking-tight">
            {content.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-start">
          {/* Main narrative */}
          <div className="lg:col-span-2 space-y-6 about-reveal text-sm lg:text-base">
            <p className="text-body-lg text-[#D7E0E8] leading-relaxed">
              {content.description}
            </p>
            <p className="text-body-lg text-[#9AA6B2] leading-relaxed">
              {content.philosophy}
            </p>
            <p className="text-body-lg text-[#9AA6B2] leading-relaxed">
              {content.why_navgal}
            </p>
            <p className="text-body-lg text-[#D7E0E8]/90 leading-relaxed font-mono text-xs lg:text-sm pt-2 text-[#D6A84F]">
              // {content.long_term_direction}
            </p>
          </div>

          {/* Stats / Key points */}
          <div className="space-y-4 about-reveal">
            <div className="glass-card p-6 border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 transition-all duration-300 bg-[#0B1220]/80 backdrop-blur-md shadow-xl">
              <span className="text-mono text-[#9AA6B2]/60 text-[10px] uppercase tracking-wider font-semibold">PRIMARY FOCUS</span>
              <p className="font-heading font-semibold mt-1.5 text-[#F2F5F7] text-base tracking-wide">Advanced Propulsion</p>
            </div>
            <div className="glass-card p-6 border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 transition-all duration-300 bg-[#0B1220]/80 backdrop-blur-md shadow-xl">
              <span className="text-mono text-[#9AA6B2]/60 text-[10px] uppercase tracking-wider font-semibold">FLAGSHIP PROGRAM</span>
              <p className="font-heading font-semibold mt-1.5 text-[#F2F5F7] text-base tracking-wide">NAV Rocket Series</p>
            </div>
            <div className="glass-card p-6 border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 transition-all duration-300 bg-[#0B1220]/80 backdrop-blur-md shadow-xl">
              <span className="text-mono text-[#9AA6B2]/60 text-[10px] uppercase tracking-wider font-semibold">KEY INNOVATION</span>
              <p className="font-heading font-semibold mt-1.5 text-[#F2F5F7] text-base tracking-wide">Dual-Fuel Architectures</p>
            </div>
            <div className="glass-card p-6 border border-[#F2F5F7]/10 hover:border-[#D85C32]/40 transition-all duration-300 bg-[#0B1220]/80 backdrop-blur-md shadow-xl">
              <span className="text-mono text-[#D85C32]/80 text-[10px] uppercase tracking-wider font-semibold">LONG-TERM HORIZON</span>
              <p className="font-heading font-semibold mt-1.5 text-[#D85C32] text-base tracking-wide">Orbital Sustainability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
