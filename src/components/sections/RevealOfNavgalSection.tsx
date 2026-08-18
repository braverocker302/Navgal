"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX, ArrowDown } from "lucide-react";

interface RevealOfNavgalSectionProps {
  videoUrl?: string;
}

export default function RevealOfNavgalSection({
  videoUrl = "/assets/branding/Reveal of Navgal.mp4",
}: RevealOfNavgalSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const scrollToHero = () => {
    const heroEl = document.querySelector("#hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="reveal-section"
      className="relative w-screen min-h-screen min-h-[100svh] flex items-end justify-start overflow-hidden bg-[#05070B] border-b border-[#F2F5F7]/10"
    >
      {/* ── Edge-to-Edge 100% Full-Screen Video Background ── */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-100"
        />
        {/* Directional Gradient for Text Readability without destroying the video visual */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/80 via-[#05070B]/30 to-transparent z-10" />
      </div>

      {/* Top Right Audio Control */}
      <button
        onClick={toggleAudio}
        className="absolute top-24 right-8 z-30 p-3.5 rounded-full bg-[#0B1220]/80 hover:bg-[#111A26] border border-[#F2F5F7]/20 text-[#D7E0E8] hover:text-[#D6A84F] backdrop-blur-md transition-all duration-300 cursor-pointer shadow-2xl"
        aria-label={isMuted ? "Unmute Audio" : "Mute Audio"}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-[#D6A84F]" />}
      </button>

      {/* ── SpaceX-Style Bottom-Left Foreground Typography ── */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 pb-16 lg:pb-24">
        <div className="max-w-2xl space-y-4 text-left">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0B1220]/85 border border-[#F2F5F7]/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#D6A84F] animate-pulse" />
            <span className="text-mono text-xs font-semibold text-[#D6A84F] tracking-widest uppercase">
              NAVAL AEROSPACE // OFFICIAL CINEMATIC REVEAL
            </span>
          </div>

          {/* Large Bold SpaceX-Style Title */}
          <h2 className="font-heading font-extrabold text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-[#F2F5F7] tracking-tight uppercase drop-shadow-2xl">
            THE REVEAL <br />
            <span className="text-[#D6A84F]">OF NAVGAL</span>
          </h2>

          <p className="text-body-lg text-[#D7E0E8] text-sm sm:text-base max-w-lg leading-relaxed drop-shadow-md">
            Witness the official reveal of Navgal Aerospace — pioneering advanced in-space propulsion and orbital infrastructure.
          </p>

          {/* Action Button */}
          <div className="pt-3">
            <button
              onClick={scrollToHero}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D6A84F] hover:bg-[#E6C46A] text-[#05070B] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase rounded transition-all duration-300 shadow-2xl shadow-[#D6A84F]/30 group cursor-pointer"
            >
              <span>Explore Navgal</span>
              <ArrowDown className="w-4 h-4 text-[#05070B] transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
