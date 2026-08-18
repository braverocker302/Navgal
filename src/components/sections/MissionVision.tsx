"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MissionVisionContent } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

interface MissionVisionProps {
  content?: MissionVisionContent;
}

export default function MissionVision({
  content = INITIAL_CMS_SEED.missions,
}: MissionVisionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mv-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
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
      id="mission"
      className="relative py-28 lg:py-40 border-t border-lunar-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Mission */}
          <div className="mv-card glass-card p-8 lg:p-12 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-titanium/50 to-transparent" />
            <div className="flex items-center gap-3 mb-6">
              <span className="text-mono text-xs text-platinum font-semibold tracking-widest uppercase">
                // 01 &bull; OUR MISSION
              </span>
            </div>
            <h2 className="heading-section text-lunar-white mb-6">
              Empowering <span className="text-ice-white font-semibold">Access</span>
            </h2>
            <p className="text-body-lg text-moon-gray leading-relaxed">
              {content.mission_text}
            </p>
          </div>

          {/* Vision */}
          <div className="mv-card glass-card p-8 lg:p-12 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#D6A84F]/60 to-transparent" />
            <div className="flex items-center gap-3 mb-6">
              <span className="text-mono text-xs text-[#D6A84F] font-semibold tracking-widest uppercase">
                // 02 &bull; OUR VISION
              </span>
            </div>
            <h2 className="heading-section text-lunar-white mb-6">
              Redefining <span className="text-[#D6A84F] font-semibold">Propulsion</span>
            </h2>
            <p className="text-body-lg text-moon-gray leading-relaxed">
              {content.vision_text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
