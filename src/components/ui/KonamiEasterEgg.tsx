"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GrainOverlay } from "./PageTransition";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export function KonamiEasterEgg() {
  const [inputSequence, setInputSequence] = useState<string[]>([]);
  const [isActivated, setIsActivated] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [particles, setParticles] = useState<{ x: number; y: number; delay: number; size: number }[]>([]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const key = e.code;
    setInputSequence((prev) => {
      const newSequence = [...prev, key].slice(-KONAMI_CODE.length);
      if (newSequence.join(",") === KONAMI_CODE.join(",")) {
        setIsActivated(true);
        setShowMessage(true);
        triggerCelebration();
        setTimeout(() => setShowMessage(false), 4000);
        return [];
      }
      return newSequence;
    });
  }, []);

  const triggerCelebration = () => {
    const newParticles: { x: number; y: number; delay: number; size: number }[] = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        delay: Math.random() * 0.5,
        size: Math.random() * 8 + 4,
      });
    }
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 3000);
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isActivated && particles.length === 0) return null;

  return (
    <>
      <AnimatePresence>
        {showMessage && (
          <motion.div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none"
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 180 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <motion.div
                className="flex items-center gap-3 px-8 py-4 rounded-2xl"
                style={{
                  backgroundColor: "rgba(10, 10, 15, 0.95)",
                  border: "2px solid #00F5D4",
                  backdropFilter: "blur(20px)",
                }}
                animate={{ boxShadow: [0, 20, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="font-display font-bold text-2xl" style={{ color: "#00F5D4" }}>
                  🎮 KONAMI CODE ACTIVATED
                </span>
              </motion.div>
              <motion.p
                className="font-body text-lg max-w-md"
                style={{ color: "#A8A8B3" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                You found the easter egg! Here's a particle burst 🎉
                <br />
                <span className="font-mono text-xs" style={{ color: "#666677" }}>
                  ↑ ↑ ↓ ↓ ← → ← → B A
                </span>
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="fixed pointer-events-none rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: `hsl(${Math.random() * 60 + 160}, 100%, 50%)`,
              opacity: 0,
              zIndex: 99,
            }}
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: 0,
              scale: 0,
              y: [-particle.size * 2, -window.innerHeight],
              x: [(Math.random() - 0.5) * 200, (Math.random() - 0.5) * 400],
            }}
            transition={{
              duration: 2 + Math.random() * 1.5,
              ease: "easeOut",
              delay: particle.delay,
            }}
          />
        ))}
      </AnimatePresence>

      <GrainOverlay opacity={0.05} className="transition-opacity duration-1000" />
    </>
  );
}

export function useKonamiCode(onActivate: () => void) {
  const [inputSequence, setInputSequence] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.code;
      setInputSequence((prev) => {
        const newSequence = [...prev, key].slice(-KONAMI_CODE.length);
        if (newSequence.join(",") === KONAMI_CODE.join(",")) {
          onActivate();
          return [];
        }
        return newSequence;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onActivate]);
}