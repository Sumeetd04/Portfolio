"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, Easing } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
  name?: string;
}

const NAME = "SUMEET DHANGARE";
const NAME_PARTS = ["SUMEET", "DHANGARE"];

export function Preloader({ onComplete, name = NAME }: PreloaderProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [progress, setProgress] = useState(0);

  const finishPreloader = useCallback(() => {
    try {
      sessionStorage.setItem("portfolio_preloader_seen", "1");
    } catch {
      // ignore storage errors
    }
    setIsLoaded(true);
    onComplete();
  }, [onComplete]);

  const startAnimation = useCallback(() => {
    const duration = 750;
    const startTime = performance.now();
    let frameId = 0;

    const animateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressValue = Math.min(elapsed / duration, 1);
      setProgress(progressValue);

      if (progressValue < 1) {
        frameId = requestAnimationFrame(animateProgress);
      } else {
        setShowContent(true);
        setTimeout(() => {
          finishPreloader();
        }, 450);
      }
    };

    frameId = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(frameId);
  }, [finishPreloader]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("portfolio_preloader_seen") === "1") {
        finishPreloader();
        return;
      }
    } catch {
      // ignore storage errors
    }

    let cleanupAnim: (() => void) | undefined;
    const timer = setTimeout(() => {
      cleanupAnim = startAnimation();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishPreloader();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      cleanupAnim?.();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [startAnimation, finishPreloader]);

  const customEase = [0.34, 1.56, 0.64, 1] as const;
const customEaseExit = [0.4, 0, 0.2, 1] as const;

const letterVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -90, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: customEase,
    },
  }),
  exit: (i: number) => ({
    opacity: 0,
    y: -30,
    rotateX: 90,
    scale: 0.8,
    transition: {
      duration: 0.4,
      delay: i * 0.03,
      ease: customEaseExit,
    },
  }),
};

const lineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, delay: 0.2, ease: customEase },
  },
  exit: {
    scaleX: 0,
    originX: 1,
    transition: { duration: 0.5, ease: customEaseExit },
  },
};

const progressVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: (progress: number) => ({
    scaleX: progress,
    originX: 0,
    transition: { duration: 0.1, ease: "linear" as Easing },
  }),
};

  if (isLoaded) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center"
        style={{ backgroundColor: "#0A0A0F" }}
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={{
          hidden: { opacity: 1 },
          visible: { opacity: 1 },
          exit: { opacity: 0, transition: { duration: 0.5 } },
        }}
      >
        {/* Progress bar at top */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: "rgba(0, 245, 212, 0.1)" }}
          aria-hidden="true"
        >
          <motion.div
            className="h-full"
            style={{ backgroundColor: "#00F5D4", transformOrigin: "left center" }}
            variants={progressVariants}
            initial="hidden"
            animate="visible"
            custom={progress}
          />
        </motion.div>

        {/* Main content */}
        <div className="flex flex-col items-center gap-8 text-center px-6">
          {/* Name animation */}
          <AnimatePresence mode="wait">
            {showContent && (
              <motion.div
                key="name"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                  },
                  exit: { opacity: 0, transition: { staggerChildren: 0.03, staggerDirection: -1 } },
                }}
              >
                <div className="flex flex-col items-center gap-2">
                  {NAME_PARTS.map((part, partIndex) => (
                    <motion.div
                      key={part}
                      className="flex gap-1"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.02em" }}
                    >
                      {part.split("").map((char, charIndex) => (
                        <motion.span
                          key={`${part}-${charIndex}`}
                          variants={letterVariants}
                          style={{ display: "inline-block", color: "#F5F5F7" }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Divider line */}
          <AnimatePresence mode="wait">
            {showContent && (
              <motion.div
                key="divider"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={lineVariants}
                className="w-32 h-px"
                style={{ backgroundColor: "#00F5D4" }}
              />
            )}
          </AnimatePresence>

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            {showContent && (
              <motion.p
                key="subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.6, ease: customEase }}
                className="font-mono text-sm tracking-wider"
                style={{ color: "#A8A8B3" }}
              >
                Trainee Software Engineer · AI/ML Engineer
              </motion.p>
            )}
          </AnimatePresence>

          {/* Loading indicator */}
          <AnimatePresence mode="wait">
            {showContent && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.7, ease: customEase }}
                className="flex items-center gap-2"
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "#00F5D4" }}
                  animate={{ scale: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "#00F5D4" }}
                  animate={{ scale: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.15, ease: "easeInOut" }}
                />
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "#00F5D4" }}
                  animate={{ scale: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.3, ease: "easeInOut" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Decorative orbit elements */}
        <AnimatePresence mode="wait">
          {showContent && (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={`orbit-${i}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.5 + i * 0.1,
                    ease: customEase,
                  }}
                  className="absolute rounded-full border"
                  style={{
                    width: `${60 + i * 40}px`,
                    height: `${60 + i * 40}px`,
                    borderColor: "#00F5D4",
                    animation: `rotate ${20 + i * 5}s linear infinite`,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <style jsx global>{`
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
        <button
          type="button"
          onClick={finishPreloader}
          className="absolute bottom-6 right-6 px-3 py-1.5 rounded-full font-mono text-xs transition-colors"
          style={{
            color: "#A8A8B3",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            cursor: "pointer",
          }}
        >
          Skip
        </button>
      </motion.div>
    </AnimatePresence>
  );
}