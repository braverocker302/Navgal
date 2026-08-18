"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MissionVisionContent } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface MissionVisionProps {
  content?: MissionVisionContent;
}

export default function MissionVision({
  content = INITIAL_CMS_SEED.missions,
}: MissionVisionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".mv-content",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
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
      className="relative w-screen min-h-screen min-h-[100svh] flex items-end justify-start overflow-hidden bg-[#05070B] border-b border-[#F2F5F7]/10"
    >
      {/* ── Edge-to-Edge 100% Full-Screen Earth from Orbit Photography ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none"
      >
        <Image
          src="/assets/cinematic/mission-earth.jpg"
          alt="Earth from Orbit // Orbital Infrastructure"
          fill
          priority={false}
          className="object-cover object-center opacity-80 scale-100"
        />
        {/* SpaceX-Style Directional Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/90 via-[#05070B]/35 to-transparent z-10" />
      </div>

      {/* ── SpaceX-Style Bottom-Left Typography ── */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 pb-16 lg:pb-24">
        <div className="mv-content max-w-3xl space-y-6 text-left">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0B1220]/80 border border-[#F2F5F7]/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#D6A84F]" />
            <span className="text-mono text-xs font-semibold text-[#D6A84F] tracking-widest uppercase">
              CORE MISSION &amp; VISION
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-[#F2F5F7] tracking-tight uppercase drop-shadow-2xl">
            EMPOWERING SPACE <br />
            <span className="text-[#D6A84F]">ACCESS &amp; SUSTAINABILITY</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <span className="text-mono text-xs text-[#D6A84F] font-bold tracking-widest uppercase block">
                // 01 &bull; OUR MISSION
              </span>
              <p className="text-body-lg text-[#D7E0E8] leading-relaxed text-sm sm:text-base drop-shadow-md">
                {content.mission_text}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-mono text-xs text-[#D7E0E8] font-bold tracking-widest uppercase block">
                // 02 &bull; OUR VISION
              </span>
              <p className="text-body-lg text-[#D7E0E8] leading-relaxed text-sm sm:text-base drop-shadow-md">
                {content.vision_text}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#nav-program"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D6A84F] hover:bg-[#E6C46A] text-[#05070B] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase rounded transition-all duration-300 shadow-2xl shadow-[#D6A84F]/30 group cursor-pointer"
            >
              <span>Explore The NAV Program</span>
              <ArrowRight className="w-4 h-4 text-[#05070B] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
