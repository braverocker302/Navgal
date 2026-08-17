"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  type: "video" | "image";
  title: string;
  category: string;
  src: string;
  aspect?: string;
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-vid-1",
    type: "video",
    title: "Propulsion & Vehicle Ground Test",
    category: "Testing",
    src: "/assets/gallery/video-1.mp4",
    description: "Subscale engine integration and ignition checkout operations.",
  },
  {
    id: "g-img-1",
    type: "image",
    title: "NAV-01 Sounding Rocket",
    category: "Vehicles",
    src: "/assets/rockets/navgal-rocket-transparent.png",
    aspect: "tall",
    description: "Primary visual representation of the NAV-01 aerospace vehicle.",
  },
  {
    id: "g-vid-2",
    type: "video",
    title: "Structural & Component Qualification",
    category: "Testing",
    src: "/assets/gallery/video-2.mp4",
    description: "High-pressure mechanical verification and flight assembly alignment.",
  },
  {
    id: "g-vid-3",
    type: "video",
    title: "Avionics & Telemetry Verification",
    category: "Engineering",
    src: "/assets/gallery/video-3.mp4",
    description: "Onboard computer telemetry loop and sensor payload benchmarking.",
  },
  {
    id: "g-img-2",
    type: "image",
    title: "Co-Founder Leadership",
    category: "Team",
    src: "/assets/team/Aathil.png",
    description: "Aathil Ahamed A — Navgal Aerospace Co-Founder.",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-content",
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

  const categories = ["All", "Testing", "Vehicles", "Engineering", "Team"];

  const filteredItems = selectedCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section ref={sectionRef} id="gallery" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="gallery-content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum">
              Media & Documentation
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="heading-section text-lunar-white">
                Behind the <span className="text-ice-white font-semibold">Mission</span>
              </h2>
              <p className="text-sm text-moon-gray mt-2 max-w-xl">
                Official videos, test sequences, vehicle integration, and documentation from Navgal Aerospace.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-mono text-[10px] px-3.5 py-1.5 rounded transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-dark-slate border border-lunar-white/30 text-ice-white font-medium shadow-md shadow-black/40"
                      : "bg-space-navy/40 border border-lunar-white/10 text-moon-gray hover:border-lunar-white/20 hover:text-lunar-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="glass-card overflow-hidden border border-lunar-white/10 hover:border-titanium/40 transition-all duration-300 group flex flex-col justify-between"
              >
                {/* Media Container */}
                <div className="relative aspect-video bg-space-navy/80 overflow-hidden flex items-center justify-center">
                  {item.type === "video" ? (
                    <div
                      onClick={() => setActiveVideoModal(item.src)}
                      className="relative w-full h-full cursor-pointer group"
                    >
                      <video
                        src={item.src}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-deep-space/40 group-hover:bg-deep-space/20 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-deep-space/80 border border-lunar-white/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
                          <svg className="w-5 h-5 text-ice-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                      <span className="absolute top-3 left-3 text-mono text-[9px] px-2 py-0.5 rounded bg-deep-space/80 border border-lunar-white/20 text-ice-white font-medium">
                        VIDEO FOOTAGE
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full h-full flex items-center justify-center p-4">
                      <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <span className="absolute top-3 left-3 text-mono text-[9px] px-2 py-0.5 rounded bg-deep-space/80 border border-lunar-white/20 text-platinum font-medium">
                        IMAGE
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 border-t border-lunar-white/5 bg-dark-slate/30 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-mono text-[9px] text-titanium/80 uppercase font-medium tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-sm text-lunar-white group-hover:text-ice-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-moon-gray mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.type === "video" && (
                    <button
                      onClick={() => setActiveVideoModal(item.src)}
                      className="mt-4 text-mono text-[10px] text-ice-white/80 hover:text-ice-white flex items-center gap-1.5 transition-colors"
                    >
                      <span>Watch Full Recording</span>
                      <span>&rarr;</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      {activeVideoModal && (
        <div
          onClick={() => setActiveVideoModal(null)}
          className="fixed inset-0 z-[110] bg-deep-space/95 backdrop-blur-xl flex items-center justify-center p-4 lg:p-12 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[85vh] bg-dark-slate rounded-lg overflow-hidden border border-lunar-white/20 shadow-2xl shadow-black"
          >
            <video
              src={activeVideoModal}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-4 flex items-center justify-between bg-deep-space/80 border-t border-lunar-white/10">
              <span className="text-mono text-xs text-platinum font-medium">
                Official Navgal Media Player
              </span>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="text-mono text-xs text-moon-gray hover:text-lunar-white px-3 py-1 border border-lunar-white/20 rounded hover:border-titanium transition-colors"
              >
                Close &times;
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
