"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, animate } from "framer-motion";

interface MagneticCursorProps {
  children: React.ReactNode;
  enabled?: boolean;
}

export function MagneticCursor({
  children,
  enabled = true,
}: MagneticCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorInnerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorStyle, setCursorStyle] = useState<React.CSSProperties>({
    x: 0,
    y: 0,
    scale: 1,
    borderColor: "rgba(0, 245, 212, 0.5)",
    backgroundColor: "rgba(0, 245, 212, 0.1)",
  });

  const magneticElementsRef = useRef<HTMLElement[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const targetPositionRef = useRef({ x: 0, y: 0 });
  const currentPositionRef = useRef({ x: 0, y: 0 });

  const updateCursorPosition = useCallback((x: number, y: number) => {
    targetPositionRef.current = { x, y };

    if (!animationFrameRef.current) {
      const animateCursor = () => {
        currentPositionRef.current.x +=
          (targetPositionRef.current.x - currentPositionRef.current.x) * 0.15;
        currentPositionRef.current.y +=
          (targetPositionRef.current.y - currentPositionRef.current.y) * 0.15;

        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${currentPositionRef.current.x}px, ${currentPositionRef.current.y}px, 0) translate(-50%, -50%)`;
        }

        const distance = Math.hypot(
          targetPositionRef.current.x - currentPositionRef.current.x,
          targetPositionRef.current.y - currentPositionRef.current.y
        );

        if (distance > 0.5) {
          animationFrameRef.current = requestAnimationFrame(animateCursor);
        } else {
          animationFrameRef.current = null;
        }
      };
      animationFrameRef.current = requestAnimationFrame(animateCursor);
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!enabled) return;
      updateCursorPosition(e.clientX, e.clientY);
    },
    [enabled, updateCursorPosition]
  );

  const handleMouseDown = useCallback(() => {
    setIsClicking(true);
    if (cursorInnerRef.current) {
      animate(cursorInnerRef.current, { scale: 0.8 }, { duration: 0.1, ease: "easeOut" });
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsClicking(false);
    if (cursorInnerRef.current) {
      animate(cursorInnerRef.current, { scale: 1 }, { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] });
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    const magneticElements = document.querySelectorAll<HTMLElement>(
      '[data-magnetic], a, button, [role="button"], .btn, .card, input, textarea, select'
    );
    magneticElementsRef.current = Array.from(magneticElements);

    const handleMagneticMove = (e: MouseEvent) => {
      if (!enabled) return;

      magneticElementsRef.current.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.hypot(distanceX, distanceY);
        const radius = 80;

        if (distance < radius) {
          const strength = (1 - distance / radius) * 0.15;
          const moveX = distanceX * strength;
          const moveY = distanceY * strength;

          el.style.transform = `translate(${moveX}px, ${moveY}px)`;
          el.style.transition = "transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)";

          if (cursorInnerRef.current) {
            animate(cursorInnerRef.current, { scale: 1.5 }, { duration: 0.2, ease: "easeOut" });
          }
          setCursorStyle((prev) => ({
            ...prev,
            borderColor: "rgba(0, 245, 212, 1)",
            backgroundColor: "rgba(0, 245, 212, 0.2)",
          }));
          setIsHovering(true);
        } else {
          el.style.transform = "translate(0, 0)";
          el.style.transition = "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)";

          if (cursorInnerRef.current) {
            animate(cursorInnerRef.current, { scale: 1 }, { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] });
          }
          setCursorStyle((prev) => ({
            ...prev,
            borderColor: "rgba(0, 245, 212, 0.5)",
            backgroundColor: "rgba(0, 245, 212, 0.1)",
          }));
          setIsHovering(false);
        }
      });
    };

    window.addEventListener("mousemove", handleMagneticMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousemove", handleMagneticMove);

      magneticElementsRef.current.forEach((el) => {
        el.style.transform = "";
        el.style.transition = "";
      });

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enabled, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseEnter, handleMouseLeave]);

  if (!enabled) return <>{children}</>;

  return (
    <>
      {children}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: `translate3d(${currentPositionRef.current.x}px, ${currentPositionRef.current.y}px, 0) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      >
        <motion.div
          ref={cursorInnerRef}
          className="rounded-full border-2 transition-colors duration-200"
          style={{
            width: "32px",
            height: "32px",
            borderColor: cursorStyle.borderColor,
            backgroundColor: cursorStyle.backgroundColor,
            boxShadow: isHovering
              ? "0 0 20px rgba(0, 245, 212, 0.4), 0 0 40px rgba(0, 245, 212, 0.2)"
              : "0 0 10px rgba(0, 245, 212, 0.2)",
          }}
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
        />
      </div>
      <style jsx global>{`
        @media (prefers-reduced-motion: reduce) {
          .lenis,
          .lenis-wrapper {
            height: auto !important;
          }
          [data-magnetic],
          a,
          button,
          [role="button"],
          .btn,
          .card,
          input,
          textarea,
          select {
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
}