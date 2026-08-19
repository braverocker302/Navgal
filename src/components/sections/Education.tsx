"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Rocket, Wrench, Sparkles, BookOpen, Trophy, Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PROGRAMS = [
  {
    name: "Rocket Workshops",
    description: "Hands-on aerospace engineering and rocket construction workshops for students and researchers.",
    status: "Coming Soon",
    Icon: Rocket,
  },
  {
    name: "DIY Rocket Kits",
    description: "Modular educational rocketry kits engineered to teach propulsion physics and telemetry fundamentals.",
    status: "Planned",
    Icon: Wrench,
  },
  {
    name: "Navgal Space Clubs",
    description: "Institutional space clubs fostering practical aerospace experimentation and deep-tech innovation.",
    status: "Coming Soon",
    Icon: Sparkles,
  },
  {
    name: "Aerospace Courses",
    description: "Rigorous curriculum covering rocket propulsion, trajectory dynamics, and orbital logistics.",
    status: "Planned",
    Icon: BookOpen,
  },
  {
    name: "Rocket Competitions",
    description: "Competitive engineering challenges inviting teams to design, simulate, and launch subscale vehicles.",
    status: "Planned",
    Icon: Trophy,
  },
  {
    name: "Aerospace Consulting",
    description: "Technical advising and engineering analysis for academic, institutional, and research ventures.",
    status: "Coming Soon",
    Icon: Briefcase,
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".edu-header",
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

      gsap.fromTo(
        ".edu-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".edu-grid",
            start: "top 90%",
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
      id="education"
      className="relative py-28 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="edu-header mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#B8C1CC]" />
            <span className="text-label text-[#D7E0E8]">
              Education & Outreach
            </span>
          </div>
          <h2 className="heading-section max-w-3xl text-[#F2F5F7]">
            Inspiring the next generation of{" "}
            <span className="text-[#D6A84F] font-semibold">aerospace engineers</span>
          </h2>
          <p className="text-sm text-[#9AA6B2] mt-3 max-w-2xl">
            Cultivating space technology talent through hands-on workshops, educational rocketry kits, and institutional partnerships.
          </p>
        </div>

        <div className="edu-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMS.map((program) => {
            const Icon = program.Icon;
            return (
              <div
                key={program.name}
                className="edu-card glass-card p-6 border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-9 h-9 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex items-center justify-center text-[#D6A84F] group-hover:border-[#D6A84F]/40 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-mono text-[9px] px-2.5 py-1 rounded bg-[#0B1220] border border-[#F2F5F7]/10 text-[#B8C1CC] font-medium tracking-wider uppercase">
                    {program.status}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-2 group-hover:text-[#D6A84F] transition-colors">
                  {program.name}
                </h3>
                <p className="text-xs text-[#9AA6B2] leading-relaxed">
                  {program.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
