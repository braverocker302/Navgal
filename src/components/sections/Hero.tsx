"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroContent } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  content?: HeroContent;
}

export default function Hero({ content = INITIAL_CMS_SEED.hero }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const rocketWrapperRef = useRef<HTMLDivElement>(null);
  const telemetry1Ref = useRef<HTMLDivElement>(null);
  const telemetry2Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
      )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          rocketWrapperRef.current,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          [telemetry1Ref.current, telemetry2Ref.current],
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(1.2)" },
          "-=0.3"
        );

      if (rocketWrapperRef.current) {
        gsap.to(rocketWrapperRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
          y: -60,
          scale: 1.02,
          rotation: -0.6,
          ease: "none",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-screen min-h-screen min-h-[100svh] flex items-center overflow-hidden bg-[#05070B] border-b border-[#F2F5F7]/10"
    >
      {/* ── Edge-to-Edge 100% Full-Screen Video Background ── */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          src={content.video_url || "/assets/branding/Reveal of Navgal.mp4"}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-65 scale-100"
        />
        {/* Directional Gradients for Perfect SpaceX-Style Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/90 via-[#05070B]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/60 z-10" />
      </div>

      {/* ── Foreground Full-Width Aerospace Layout ── */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Bold SpaceX-Style Typography */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B1220]/85 border border-[#F2F5F7]/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D6A84F] animate-pulse" />
              <span className="text-mono text-xs font-semibold text-[#D7E0E8] tracking-widest uppercase">
                {content.eyebrow || "AEROSPACE ENGINEERING // PROPULSION SYSTEMS"}
              </span>
            </div>

            <h1
              ref={titleRef}
              className="font-heading font-extrabold text-[clamp(2.5rem,5vw,4.8rem)] leading-[1.03] tracking-tight uppercase text-[#F2F5F7] drop-shadow-2xl"
            >
              {content.title || "Pioneering Next-Generation Orbital Architecture"}
            </h1>

            <p
              ref={subtitleRef}
              className="text-body-lg text-[#D7E0E8] max-w-xl leading-relaxed text-sm sm:text-base font-sans drop-shadow-md"
            >
              {content.description ||
                "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability."}
            </p>

            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={content.primary_cta_url || "#about"}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#D6A84F] hover:bg-[#E6C46A] text-[#05070B] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase rounded transition-all duration-300 shadow-2xl shadow-[#D6A84F]/30 group cursor-pointer"
              >
                <span>{content.primary_cta_text || "Explore Navgal"}</span>
                <ArrowRight className="w-4 h-4 text-[#05070B] transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={content.secondary_cta_url || "#nav-program"}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#0B1220]/90 border border-[#F2F5F7]/25 hover:border-[#D6A84F]/60 text-[#F2F5F7] hover:text-[#D6A84F] font-mono font-semibold text-xs sm:text-sm tracking-wider uppercase rounded transition-all duration-300 backdrop-blur-md"
              >
                {content.secondary_cta_text || "Explore the NAV Program"}
              </a>
            </div>
          </div>

          {/* Right: Transparent NAV-1 Rocket & Live Telemetry Focus */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div
              ref={rocketWrapperRef}
              className="relative w-full max-w-[360px] lg:max-w-[420px] mx-auto flex justify-center will-change-transform"
            >
              <Image
                src={content.image_url || "/assets/rockets/navgal-rocket-transparent.png"}
                alt="Navgal NAV-1 Rocket"
                width={440}
                height={860}
                priority
                className="w-auto h-[50vh] lg:h-[68vh] max-h-[740px] object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
              />

              {/* Telemetry badge — top right */}
              <div
                ref={telemetry1Ref}
                className="absolute top-6 -right-2 lg:-right-6 z-20 will-change-transform"
              >
                <div className="glass-card px-4 py-2.5 border border-[#F2F5F7]/20 shadow-2xl shadow-black/80 bg-[#0B1220]/90 backdrop-blur-md">
                  <span className="text-mono text-[#D7E0E8] text-[11px] font-semibold block">
                    NAV-01
                  </span>
                  <span className="text-mono text-[#D6A84F] text-[10px] tracking-wider font-bold">
                    {content.telemetry_badge || "LAUNCHING SOON"}
                  </span>
                </div>
              </div>

              {/* Telemetry badge — bottom left */}
              <div
                ref={telemetry2Ref}
                className="absolute bottom-16 -left-2 lg:-left-6 z-20 will-change-transform"
              >
                <div className="glass-card px-4 py-2.5 border border-[#F2F5F7]/20 shadow-2xl shadow-black/80 bg-[#0B1220]/90 backdrop-blur-md">
                  <span className="text-mono text-[#B8C1CC] text-[11px] font-semibold block">
                    SYSTEM STATUS
                  </span>
                  <span className="text-mono text-[#22c55e] text-[10px] tracking-wider font-bold">
                    {content.telemetry_status || "NOMINAL // FLIGHT READY"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-mono text-[#9AA6B2]/60 text-[9px] tracking-widest uppercase">
          SCROLL
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-[#D6A84F]/60 to-transparent" />
      </div>
    </section>
  );
}
