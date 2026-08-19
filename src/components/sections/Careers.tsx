"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CareerItem } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

interface CareersProps {
  jobs?: CareerItem[];
}

export default function Careers({ jobs = INITIAL_CMS_SEED.careers }: CareersProps) {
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
            <span className="text-label text-platinum uppercase">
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

          {/* Job listings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-12 text-left">
            {jobs.map((job) => (
              <div
                key={job.id || job.title}
                className="glass-card p-6 border border-lunar-white/10 hover:border-[#D6A84F]/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-mono text-[10px] text-[#D6A84F] uppercase font-semibold">
                    {job.department}
                  </span>
                  <span className="text-mono text-[10px] text-moon-gray">
                    {job.location}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-base text-lunar-white group-hover:text-ice-white transition-colors">
                  {job.title}
                </h3>
                <p className="text-xs text-moon-gray mt-2 leading-relaxed">
                  {job.description}
                </p>
                <div className="mt-4 pt-3 border-t border-lunar-white/5 flex items-center justify-between">
                  <span className="text-mono text-[10px] text-platinum/70">
                    Exp: {job.experience} // {job.type}
                  </span>
                  <a
                    href="#contact"
                    className="text-mono text-[11px] text-[#D6A84F] hover:underline font-semibold"
                  >
                    Apply &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* General Inquiries Box */}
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
