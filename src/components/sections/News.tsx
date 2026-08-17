"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const NEWS_ITEMS = [
  {
    title: "NAV-01 Vehicle Assembly and Flight Readiness Milestones",
    date: "2025",
    category: "NAV Program",
    excerpt: "The NAV-01 program achieves major integration benchmarks as ground telemetry and structural qualification progress toward upcoming launch operations.",
  },
  {
    title: "Breakthrough Propulsion Architecture Validation",
    date: "2025",
    category: "Propulsion R&D",
    excerpt: "Navgal engineering teams complete high-pressure hot-fire and subscale component testing, validating our advanced propulsion roadmap.",
  },
  {
    title: "Expanding Advanced Aerospace Engineering Capabilities",
    date: "2025",
    category: "Organizational",
    excerpt: "Navgal expands laboratory infrastructure and welcomes specialized engineering talent to accelerate orbital systems and resource generation initiatives.",
  },
];

export default function News() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".news-content",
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
    <section ref={sectionRef} id="news" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="news-content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              News & Updates
            </span>
          </div>
          <h2 className="heading-section max-w-3xl mb-12 text-lunar-white">
            Latest from <span className="text-ice-white font-semibold">Navgal Aerospace</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.title}
                className="glass-card p-6 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-titanium text-[9px] px-2 py-0.5 rounded bg-space-navy border border-lunar-white/10 font-medium">
                      {item.category}
                    </span>
                    <span className="text-mono text-moon-gray/50 text-[10px]">{item.date}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm text-lunar-white mb-3 group-hover:text-ice-white transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-moon-gray leading-relaxed">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
