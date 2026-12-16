"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // autoRaf runs the frame loop; anchors makes #links scroll smoothly (offset = navbar height)
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 }, duration: 1.1 });
    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
