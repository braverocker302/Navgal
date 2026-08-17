"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Partners() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".partners-content",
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
    <section ref={sectionRef} id="partners" className="relative py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="partners-content text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Collaboration
            </span>
            <div className="w-8 h-px bg-titanium" />
          </div>
          <h2 className="heading-sub mb-4 text-lunar-white">
            Partnership <span className="text-ice-white font-semibold">Opportunities</span>
          </h2>
          <p className="text-sm text-moon-gray mb-8 leading-relaxed">
            Navgal welcomes strategic partnerships with universities, research institutions,
            sponsors, and industry aerospace leaders who share our commitment to breakthrough
            propulsion and orbital sustainability.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 bg-space-navy border border-lunar-white/20 text-ice-white font-heading text-sm tracking-wide rounded-sm hover:border-titanium hover:bg-dark-slate transition-all duration-300 font-medium"
          >
            Partner with Navgal
          </a>
        </div>
      </div>
      <div className="section-divider mt-24 max-w-4xl mx-auto" />
    </section>
  );
}
