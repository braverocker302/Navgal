"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function MissionVision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        missionRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );

      gsap.fromTo(
        visionRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: visionRef.current,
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
      id="mission"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Mission */}
          <div ref={missionRef} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-titanium" />
              <span className="text-label text-platinum">
                Our Mission
              </span>
            </div>
            <blockquote className="heading-sub text-lunar-white leading-relaxed font-normal">
              &ldquo;Pioneering advanced dual-fuel systems and onboard resource
              generation to drive cost-effective access to space and ensure
              orbital sustainability.&rdquo;
            </blockquote>
          </div>

          {/* Vision */}
          <div ref={visionRef} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-titanium" />
              <span className="text-label text-platinum">Our Vision</span>
            </div>
            <blockquote className="heading-sub text-lunar-white leading-relaxed font-normal">
              &ldquo;To redefine in-space propulsion and orbital logistics
              through breakthrough propulsion engineering.&rdquo;
            </blockquote>
          </div>
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
