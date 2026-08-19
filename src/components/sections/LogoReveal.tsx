"use client";

import { useState, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Image from "next/image";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";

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
  const [isMuted, setIsMuted] = useState(true);
  const reducedMotion = useReducedMotion();

  const handleFinish = useCallback(() => {
    setFadeOut(true);
    setTimeout(() => onComplete(), 600);
  }, [onComplete]);

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Reduced motion fallback: show primary logo briefly
  if (reducedMotion) {
    return (
      <div
        className={`fixed inset-0 z-[100] bg-[#05070B] flex items-center justify-center transition-opacity duration-500 ${
          fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Image
          src="/assets/branding/Primary Logo.png"
          alt="Navgal Aerospace"
          width={320}
          height={80}
          priority
          className="animate-fade-in object-contain"
          onLoad={() => {
            setTimeout(handleFinish, 1600);
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#05070B] flex items-center justify-center overflow-hidden transition-opacity duration-700 w-full h-full ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        muted={isMuted}
        autoPlay
        playsInline
        onEnded={handleFinish}
        onError={() => {
          setTimeout(handleFinish, 1200);
        }}
        className="w-full h-full object-cover"
      />

      {/* Top right Audio toggle */}
      <button
        onClick={toggleAudio}
        className="absolute top-8 right-8 z-10 p-3 rounded-full bg-[#0B1220]/80 hover:bg-[#111A26] border border-[#F2F5F7]/15 text-[#D7E0E8] hover:text-[#D6A84F] backdrop-blur-md transition-all duration-300 cursor-pointer shadow-xl"
        aria-label={isMuted ? "Unmute Audio" : "Mute Audio"}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D6A84F]" />}
      </button>

      {/* Bottom right Skip button */}
      <button
        onClick={handleFinish}
        className="absolute bottom-8 right-8 z-10 flex items-center gap-2 text-mono text-xs text-[#D7E0E8] hover:text-[#D6A84F] border border-[#F2F5F7]/20 hover:border-[#D6A84F]/50 px-5 py-2.5 rounded bg-[#0B1220]/85 backdrop-blur-md transition-all duration-300 tracking-widest uppercase cursor-pointer shadow-2xl group"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
}
