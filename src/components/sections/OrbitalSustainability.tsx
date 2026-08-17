"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function OrbitalSustainability() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".orbital-content",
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

      // Subtle orbital path draw-on animation
      if (orbitRef.current) {
        const paths = orbitRef.current.querySelectorAll("ellipse");
        paths.forEach((path) => {
          const length = (path as SVGGeometryElement).getTotalLength?.() || 600;
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "center center",
              scrub: 1.5,
            },
            ease: "none",
          });
        });

        // Fade the entire SVG out after the section
        gsap.to(orbitRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "center center",
            end: "bottom 30%",
            scrub: 1,
          },
          opacity: 0,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="orbital-sustainability"
      className="relative py-28 lg:py-40 overflow-hidden"
    >
      {/* Subtle orbital trajectory — draws on scroll, fades away */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          ref={orbitRef}
          viewBox="0 0 500 500"
          className="w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] opacity-100"
          fill="none"
        >
          <ellipse
            cx="250"
            cy="250"
            rx="180"
            ry="120"
            stroke="#D7E0E8"
            strokeWidth="0.5"
            opacity="0.15"
            transform="rotate(-15 250 250)"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="220"
            ry="90"
            stroke="#B8C1CC"
            strokeWidth="0.4"
            opacity="0.08"
            transform="rotate(25 250 250)"
          />
          {/* Small debris dots */}
          <circle cx="120" cy="200" r="1.5" fill="#9AA6B2" opacity="0.2" />
          <circle cx="380" cy="280" r="1" fill="#FF6A2A" opacity="0.25" />
          <circle cx="300" cy="150" r="1" fill="#9AA6B2" opacity="0.15" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="orbital-content max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Future Roadmap
            </span>
            <div className="w-8 h-px bg-titanium" />
          </div>

          <h2 className="heading-section text-lunar-white">
            Toward{" "}
            <span className="text-ice-white font-semibold">Orbital Sustainability</span>
          </h2>

          <p className="text-body-lg text-moon-gray max-w-2xl mx-auto leading-relaxed">
            Navgal&apos;s long-term direction includes developing technologies
            for space-debris collection and removal, contributing to a cleaner
            and more sustainable orbital environment for future generations.
          </p>

          <div className="inline-flex items-center gap-3 glass-card px-5 py-2.5 border border-lunar-white/10">
            <span className="status-dot status-research" />
            <span className="text-mono text-rocket-orange text-xs font-semibold tracking-wider">
              LONG-TERM TECHNOLOGY DIRECTION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 text-left">
            {[
              {
                title: "Debris Tracking",
                desc: "High-precision telemetry algorithms for orbital debris trajectory estimation.",
              },
              {
                title: "Rendezvous Dynamics",
                desc: "Autonomous proximity operations and capture dynamics modeling.",
              },
              {
                title: "Controlled Deorbit",
                desc: "Safe atmospheric re-entry mechanisms ensuring clean orbital clearance.",
              },
            ].map((item) => (
              <div key={item.title} className="glass-card p-5 border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300">
                <h4 className="font-heading text-sm font-semibold text-ice-white mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-moon-gray leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
