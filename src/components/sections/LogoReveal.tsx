"use client";

import { useState, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Image from "next/image";

interface LogoRevealProps {
  onComplete: () => void;
  videoUrl?: string;
}

export default function LogoReveal({
  onComplete,
  videoUrl = "/assets/branding/Logo Video.mp4",
}: LogoRevealProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleFinish = useCallback(() => {
    setFadeOut(true);
    setTimeout(() => onComplete(), 700);
  }, [onComplete]);

  // Reduced motion fallback: show primary logo briefly
  if (reducedMotion) {
    return (
      <div
        className={`fixed inset-0 z-[100] bg-deep-space flex items-center justify-center transition-opacity duration-500 ${
          fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Image
          src="/assets/branding/Primary Logo.png"
          alt="Navgal Aerospace"
          width={320}
          height={80}
          priority
          className="animate-fade-in"
          onLoad={() => {
            setTimeout(handleFinish, 1600);
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-[100] bg-deep-space flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        autoPlay
        playsInline
        onEnded={handleFinish}
        onError={() => {
          setTimeout(handleFinish, 1200);
        }}
        className="w-full h-full object-cover"
      />

      {/* Skip button */}
      <button
        onClick={handleFinish}
        className="absolute bottom-8 right-8 z-10 text-mono text-[10px] text-platinum/70 hover:text-ice-white border border-lunar-white/20 hover:border-titanium px-4 py-2 rounded bg-space-navy/60 backdrop-blur-md transition-all duration-300 tracking-widest uppercase cursor-pointer"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
