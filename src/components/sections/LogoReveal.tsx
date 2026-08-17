"use client";

import { useState, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Image from "next/image";

interface LogoRevealProps {
  onComplete: () => void;
}

export default function LogoReveal({ onComplete }: LogoRevealProps) {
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
        className={`fixed inset-0 z-[90] bg-deep-space flex items-center justify-center transition-opacity duration-500 ${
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
      className={`fixed inset-0 z-[90] bg-deep-space flex items-center justify-center transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src="/assets/branding/Logo Video.mp4"
        muted
        autoPlay
        playsInline
        onEnded={handleFinish}
        onError={() => {
          setTimeout(handleFinish, 1200);
        }}
        className="max-w-[85vw] max-h-[65vh] object-contain drop-shadow-[0_0_50px_rgba(215,224,232,0.15)]"
      />

      {/* Skip button for convenience */}
      <button
        onClick={handleFinish}
        className="absolute bottom-8 right-8 text-mono text-[10px] text-platinum/50 hover:text-ice-white border border-lunar-white/10 hover:border-titanium px-4 py-2 rounded bg-space-navy/40 backdrop-blur-md transition-all duration-300 tracking-widest uppercase"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
