"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const rocketWrapperRef = useRef<HTMLDivElement>(null);
  const telemetry1Ref = useRef<HTMLDivElement>(null);
  const telemetry2Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // ── Entrance timeline ──
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          rocketWrapperRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          [telemetry1Ref.current, telemetry2Ref.current],
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.15, ease: "back.out(1.5)" },
          "-=0.3"
        );

      // ── Scroll-driven rocket parallax ──
      // Subtle upward drift + very slight rotation as user scrolls past hero
      if (rocketWrapperRef.current) {
        gsap.to(rocketWrapperRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
          y: -60,
          scale: 1.02,
          rotation: -0.8,
          ease: "none",
        });
      }

      // Telemetry badges drift with different parallax rates
      if (telemetry1Ref.current) {
        gsap.to(telemetry1Ref.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: -30,
          opacity: 0.3,
        });
      }
      if (telemetry2Ref.current) {
        gsap.to(telemetry2Ref.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: -45,
          opacity: 0.3,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-28 lg:py-32">
          {/* Text Side */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <span className="status-dot status-active" />
              <span className="text-mono text-platinum text-xs font-medium tracking-widest">
                AEROSPACE ENGINEERING
              </span>
            </div>

            <h1 ref={titleRef} className="heading-hero">
              <span className="text-lunar-white">Pioneering</span>
              <br />
              <span className="text-ice-white font-semibold">Advanced</span>
              <br />
              <span className="text-lunar-white">Propulsion</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-body-lg text-moon-gray max-w-lg leading-relaxed"
            >
              Pioneering advanced dual-fuel systems and onboard resource
              generation to drive cost-effective access to space and ensure
              orbital sustainability.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 pt-2">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-space-navy border border-lunar-white/20 text-ice-white font-heading font-medium text-sm tracking-wide rounded hover:bg-dark-slate hover:border-titanium transition-all duration-300 group shadow-lg shadow-black/30"
              >
                Explore Navgal
                <svg
                  className="w-4 h-4 text-titanium transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#nav-program"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-lunar-white/10 text-moon-gray font-heading font-medium text-sm tracking-wide rounded hover:border-lunar-white/30 hover:text-lunar-white transition-all duration-300"
              >
                NAV Program
              </a>
            </div>
          </div>

          {/* Rocket — Clean, Primary Visual Focus */}
          <div className="relative flex items-center justify-center">
            <div
              ref={rocketWrapperRef}
              className="relative w-full max-w-md mx-auto flex justify-center will-change-transform"
            >
              <Image
                src="/assets/rockets/navgal-rocket-transparent.png"
                alt="Navgal NAV-1 Rocket — Visual Representation"
                width={460}
                height={880}
                priority
                className="w-auto h-[58vh] lg:h-[70vh] max-h-[780px] object-contain drop-shadow-[0_10px_60px_rgba(0,0,0,0.6)]"
              />

              {/* Telemetry badge — top right */}
              <div
                ref={telemetry1Ref}
                className="absolute top-10 -right-2 lg:-right-8 z-20 will-change-transform"
              >
                <div className="glass-card px-4 py-2.5 border border-lunar-white/12 shadow-xl shadow-black/40">
                  <span className="text-mono text-ice-white text-[11px] font-semibold block">
                    NAV-01
                  </span>
                  <span className="text-mono text-green-400 text-[10px] tracking-wider">
                    LAUNCHING SOON
                  </span>
                </div>
              </div>

              {/* Telemetry badge — bottom left */}
              <div
                ref={telemetry2Ref}
                className="absolute bottom-24 -left-2 lg:-left-8 z-20 will-change-transform"
              >
                <div className="glass-card px-4 py-2.5 border border-lunar-white/12 shadow-xl shadow-black/40">
                  <span className="text-mono text-platinum text-[11px] font-semibold block">
                    STATUS
                  </span>
                  <span className="text-mono text-titanium text-[10px] tracking-wider">
                    SOUNDING ROCKET
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-mono text-moon-gray/40 text-[9px] tracking-widest uppercase">
          SCROLL
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-titanium/30 to-transparent" />
      </div>
    </section>
  );
}
