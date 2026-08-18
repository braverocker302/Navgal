"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface CinematicMediaItem {
  id: string;
  type: "video" | "photo";
  theme: string;
  label?: string;
  headline?: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  mediaUrl: string;
  posterUrl?: string;
  attribution?: string;
}

interface CinematicMediaProps {
  item: CinematicMediaItem;
  className?: string;
}

export function CinematicMediaSection({ item, className = "" }: CinematicMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle parallax on the background media
      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Content fade & slide up
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, containerRef);

    // Auto-play/pause video based on viewport intersection
    if (item.type === "video" && videoRef.current) {
      const vid = videoRef.current;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(vid);
      return () => {
        ctx.revert();
        observer.disconnect();
      };
    }

    return () => ctx.revert();
  }, [reducedMotion, item.type]);

  return (
    <section
      ref={containerRef}
      className={`relative w-screen min-h-screen min-h-[100svh] flex items-end justify-start overflow-hidden bg-[#05070B] border-b border-[#F2F5F7]/10 ${className}`}
    >
      {/* ── Edge-to-Edge 100% Full-Screen Background Media (SpaceX Style) ── */}
      <div
        ref={mediaRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none"
      >
        {item.type === "video" ? (
          <video
            ref={videoRef}
            src={item.mediaUrl}
            poster={item.posterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-85 scale-100"
          />
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={item.mediaUrl}
              alt={item.headline || item.theme}
              fill
              priority={false}
              className="object-cover object-center opacity-85 scale-100"
            />
          </div>
        )}

        {/* ── Controlled SpaceX Gradient Overlays for Text Contrast ── */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/85 via-[#05070B]/30 to-transparent z-10" />
      </div>

      {/* ── SpaceX-Style Bottom-Left Typography & Controls ── */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 pb-16 lg:pb-24">
        <div ref={contentRef} className="max-w-2xl space-y-4 text-left">
          {/* Eyebrow Label */}
          {item.label && (
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0B1220]/80 border border-[#F2F5F7]/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D6A84F]" />
              <span className="text-mono text-xs font-semibold text-[#D6A84F] tracking-widest uppercase">
                {item.label}
              </span>
            </div>
          )}

          {/* Bold SpaceX-Style Headline */}
          <h2 className="font-heading font-extrabold text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-[#F2F5F7] tracking-tight uppercase drop-shadow-2xl">
            {item.headline || item.theme}
          </h2>

          {/* Description */}
          <p className="text-body-lg text-[#D7E0E8] leading-relaxed max-w-xl text-sm sm:text-base drop-shadow-md">
            {item.description}
          </p>

          {/* CTA Link */}
          {item.ctaText && item.ctaHref && (
            <div className="pt-3">
              <a
                href={item.ctaHref}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#D6A84F] hover:bg-[#E6C46A] text-[#05070B] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase rounded transition-all duration-300 shadow-2xl shadow-[#D6A84F]/30 group cursor-pointer"
              >
                <span>{item.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#05070B] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          )}

          {/* Attribution Tag */}
          {item.attribution && (
            <p className="text-[10px] font-mono text-[#9AA6B2]/60 tracking-wider pt-2">
              VISUAL CONTEXT // {item.attribution}
            </p>
          )}
        </div>

        {/* SpaceX-Style Bottom Slider Controls Indicators */}
        <div className="absolute bottom-6 right-8 lg:right-16 hidden sm:flex items-center gap-6 z-20 text-[#D7E0E8]/70">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D6A84F]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2F5F7]/30" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2F5F7]/30" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2F5F7]/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Complete Alternating SpaceX-Style Full-Screen Space Dataset ──
export const CINEMATIC_SPACE_SECTIONS = {
  // 1. ADVANCED PROPULSION — FULL 100VH PHOTO SCENE
  propulsionPhoto: {
    id: "propulsion-scene",
    type: "photo" as const,
    theme: "ADVANCED PROPULSION",
    label: "PROPULSION ARCHITECTURE",
    headline: "ADVANCED PROPULSION",
    description:
      "Pioneering next-generation dual-fuel propulsion systems and high-temperature combustion cycles for cost-effective space access.",
    ctaText: "EXPLORE PROPULSION",
    ctaHref: "#research",
    mediaUrl: "/assets/cinematic/propulsion-fire.jpg",
    attribution: "HIGH-TEMPERATURE ROCKET PROPULSION COMBUSTION",
  },
  // 2. DUAL-FUEL PROPULSION — FULL 100VH PHOTO SCENE
  dualFuelPhoto: {
    id: "dualfuel-scene",
    type: "photo" as const,
    theme: "DUAL-FUEL CAPABILITIES",
    label: "PROPULSION R&D",
    headline: "DUAL-FUEL CAPABILITIES",
    description:
      "Researching breakthrough dual-fuel architectures utilizing Acetylene and Kerosene to maximize specific impulse and operational payload economics.",
    ctaText: "RESEARCH DETAILS",
    ctaHref: "#research",
    mediaUrl: "/assets/cinematic/dualfuel-lab.jpg",
    attribution: "PROPELLANT DYNAMICS & TEST FACILITY",
  },
  // 3. RESEARCH & DEVELOPMENT — FULL 100VH VIDEO SCENE
  rdVideo: {
    id: "rd-scene",
    type: "video" as const,
    theme: "RESEARCH & DEVELOPMENT",
    label: "ENGINEERING QUALIFICATION",
    headline: "SIMULATION & TEST FIRING",
    description:
      "Combining high-fidelity computational fluid dynamics with empirical subscale test firings to validate mission-critical flight hardware.",
    ctaText: "VIEW R&D ROADMAP",
    ctaHref: "#research",
    mediaUrl: "/assets/gallery/video-2.mp4",
    posterUrl: "/assets/cinematic/rd-laboratory.jpg",
    attribution: "AEROSPACE HARDWARE SIMULATION & MODELING",
  },
  // 4. ORBITAL SUSTAINABILITY — FULL 100VH PHOTO SCENE
  orbitalPhoto: {
    id: "orbital-scene",
    type: "photo" as const,
    theme: "ORBITAL SUSTAINABILITY",
    label: "ORBITAL INFRASTRUCTURE",
    headline: "SUSTAINABLE ORBITAL INFRASTRUCTURE",
    description:
      "Developing technologies for a future where orbital space is cleaner, safer, and sustainable for multi-decade satellite deployments.",
    ctaText: "EXPLORE THE VISION",
    ctaHref: "#orbital-sustainability",
    mediaUrl: "/assets/cinematic/orbital-earth.jpg",
    attribution: "EARTH OBSERVATION & SATELLITE ORBITAL PATHS",
  },
  // 5. TOWARD CLEANER ORBITS — FULL 100VH VIDEO SCENE
  debrisVideo: {
    id: "debris-scene",
    type: "video" as const,
    theme: "TOWARD CLEANER ORBITS",
    label: "LONG-TERM OBJECTIVE",
    headline: "TOWARD CLEANER ORBITS",
    description:
      "Working toward advanced autonomous rendezvous and controlled deorbiting technologies to capture and responsibly manage space debris.",
    ctaText: "OUR LONG-TERM VISION",
    ctaHref: "#orbital-sustainability",
    mediaUrl: "/assets/gallery/video-3.mp4",
    posterUrl: "/assets/cinematic/debris-orbit.jpg",
    attribution: "SCIENTIFIC ORBITAL DEBRIS TRAJECTORY SIMULATION",
  },
  // 6. EDUCATION & TALENT — FULL 100VH PHOTO SCENE
  educationPhoto: {
    id: "education-scene",
    type: "photo" as const,
    theme: "AEROSPACE EDUCATION",
    label: "WORKSHOPS & MENTORSHIP",
    headline: "CULTIVATING AEROSPACE TALENT",
    description:
      "Equipping student engineers and researchers with hands-on rocketry workshops, practical telemetry kits, and deep-tech aerospace mentorship.",
    ctaText: "EXPLORE PROGRAMS",
    ctaHref: "#education",
    mediaUrl: "/assets/cinematic/education-workshop.jpg",
    attribution: "AEROSPACE WORKSHOP & ENGINEERING LABORATORY",
  },
  // 7. PROJECTS & HARDWARE — FULL 100VH VIDEO SCENE
  projectsVideo: {
    id: "projects-scene",
    type: "video" as const,
    theme: "FLIGHT HARDWARE MILESTONES",
    label: "ACTIVE INITIATIVES",
    headline: "HARDWARE FABRICATION & FLIGHT",
    description:
      "From suborbital sounding rockets to autonomous space tugs, track our active vehicle development and engineering milestones.",
    ctaText: "VIEW PROJECTS",
    ctaHref: "#projects",
    mediaUrl: "/assets/gallery/video-1.mp4",
    posterUrl: "/assets/cinematic/projects-engineering.jpg",
    attribution: "AEROSPACE HARDWARE FABRICATION & ASSEMBLY",
  },
};
