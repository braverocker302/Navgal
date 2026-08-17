"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  department: string;
}

const TEAM: TeamMember[] = [
  { name: "Cheyon K Vijayakumar", role: "Founder & CEO", department: "Leadership" },
  { name: "Aathil Ahamed A", role: "Co-Founder", photo: "/assets/team/Aathil.png", department: "Leadership" },
  { name: "Maha Vidya Sri L", role: "Technical Lead", department: "Engineering" },
  { name: "Deepa R", role: "Project Lead", department: "Engineering" },
  { name: "Anisankar S", role: "Technical Team", department: "Engineering" },
  { name: "Arisha Singhvi", role: "Technical Team", department: "Engineering" },
  { name: "Kamalesh", role: "Marketing Team", department: "Growth" },
  { name: "Dharun V", role: "Marketing Team", department: "Growth" },
];

export default function Team() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".team-header",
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
        ".team-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".team-grid",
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
    <section ref={sectionRef} id="team" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="team-header mb-16 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Leadership & Engineering
            </span>
            <div className="w-8 h-px bg-titanium" />
          </div>
          <h2 className="heading-section text-lunar-white">
            The people behind <span className="text-ice-white font-semibold">Navgal</span>
          </h2>
          <p className="text-sm text-moon-gray mt-3 max-w-xl mx-auto">
            A multidisciplinary team dedicated to engineering breakthrough propulsion and orbital technologies.
          </p>
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="team-card glass-card overflow-hidden border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group flex flex-col"
            >
              {/* Photo or blank portrait */}
              <div className="aspect-[4/5] relative overflow-hidden bg-space-navy/80">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  /* Clean engineering blank portrait */
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-dark-slate/90 to-space-navy/90 p-4">
                    <div className="w-20 h-20 rounded-full border border-lunar-white/10 bg-space-navy flex items-center justify-center mb-2 shadow-inner">
                      <svg
                        className="w-10 h-10 text-titanium/40"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                    <span className="text-mono text-[9px] text-moon-gray/50 tracking-wider">
                      {member.department.toUpperCase()}
                    </span>
                  </div>
                )}
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-space/90 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Name and role */}
              <div className="p-4 bg-dark-slate/40 border-t border-lunar-white/5 flex-1 flex flex-col justify-center">
                <h3 className="font-heading font-semibold text-sm text-lunar-white group-hover:text-ice-white transition-colors">
                  {member.name}
                </h3>
                <p className="text-mono text-platinum/80 text-[11px] mt-1 font-medium">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
