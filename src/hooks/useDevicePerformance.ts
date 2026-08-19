"use client";

import { useState, useEffect } from "react";

export type PerformanceTier = "high" | "medium" | "low";

export function useDevicePerformance(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>("high");

  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as unknown as Record<string, unknown>).deviceMemory as number | undefined;

    if (isMobile || cores <= 2 || (memory !== undefined && memory <= 2)) {
      setTier("low");
    } else if (cores <= 4 || (memory !== undefined && memory <= 4)) {
      setTier("medium");
    } else {
      setTier("high");
    }
  }, []);

  return tier;
}
