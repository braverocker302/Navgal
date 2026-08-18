"use client";

import { useState, useEffect } from "react";

const SYSTEMS = [
  { name: "VISUAL SYSTEM", delay: 200 },
  { name: "NAVIGATION", delay: 500 },
  { name: "MISSION DATA", delay: 800 },
  { name: "PROPULSION", delay: 1100 },
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [systemStates, setSystemStates] = useState<boolean[]>(
    SYSTEMS.map(() => false)
  );
  const [ready, setReady] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Sequentially activate systems
    SYSTEMS.forEach((sys, i) => {
      setTimeout(() => {
        setSystemStates((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
        setProgress(((i + 1) / SYSTEMS.length) * 100);
      }, sys.delay);
    });

    // Mark ready
    setTimeout(() => setReady(true), 1600);

    // Fade out
    setTimeout(() => setFadeOut(true), 2200);

    // Complete
    setTimeout(() => onComplete(), 2800);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-deep-space flex items-center justify-center transition-opacity duration-600 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center space-y-8">
        {/* Logo mark */}
        <div className="font-heading text-2xl font-bold tracking-[0.3em] text-lunar-white animate-fade-in">
          NAVGAL
        </div>

        {/* Subtitle */}
        <p className="text-mono text-moon-gray/60 text-xs animate-fade-in">
          INITIALIZING MISSION SYSTEMS...
        </p>

        {/* Systems */}
        <div className="space-y-3 w-64 mx-auto">
          {SYSTEMS.map((sys, i) => (
            <div
              key={sys.name}
              className="flex items-center justify-between text-xs"
            >
              <span
                className={`text-mono transition-colors duration-500 ${
                  systemStates[i] ? "text-lunar-white" : "text-moon-gray/30"
                }`}
              >
                {sys.name}
              </span>
              <span
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  systemStates[i]
                    ? "bg-aerospace-gold shadow-[0_0_6px_rgba(214,168,79,0.5)]"
                    : "bg-moon-gray/20"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-64 mx-auto">
          <div className="progress-bar">
            <div
              className="progress-bar-fill transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Ready state */}
        {ready && (
          <p className="text-mono text-aerospace-gold text-xs animate-fade-in tracking-widest font-semibold">
            READY
          </p>
        )}
      </div>
    </div>
  );
}
