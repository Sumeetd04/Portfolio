"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { openSourceData } from "@/data/content";

export default function OpenSource() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });

  const contentProgress = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  // Create derived motion values to avoid .get() in render
  const headerTranslateY = useTransform(contentProgress, [0, 1], [50, 0]);

  return (
    <section
      ref={sectionRef}
      id="opensource"
      className="relative section"
      style={{ backgroundColor: "#0A0A0F", minHeight: "100vh" }}
    >
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          style={{
            opacity: contentProgress,
            y: headerTranslateY,
          }}
          className="mb-12"
        >
          <motion.p
            className="font-mono text-sm tracking-widest mb-4"
            style={{ color: "#00F5D4" }}
          >
            Open Source
          </motion.p>
          <motion.h2
            className="font-display font-bold tracking-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#F5F5F7",
              lineHeight: 1.1,
            }}
          >
            Building in
            <br />
            <span style={{ color: "#00F5D4" }}>the open</span>
          </motion.h2>
          <motion.p
            className="font-body mt-6 max-w-xl"
            style={{ color: "#888899", lineHeight: 1.7, fontSize: "1.125rem" }}
          >
            Pull requests I have opened in open-source projects, with their current status.
          </motion.p>
        </motion.div>

        <ul className="space-y-4" style={{ listStyle: "none" }}>
          {openSourceData.mergedPRs.map((pr) => (
            <li key={pr.id}>
              <a href={pr.url} target="_blank" rel="noopener noreferrer" className="block p-6 rounded-2xl"
                style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="font-mono text-xs mb-2" style={{ color: "#00F5D4" }}>{pr.org}/{pr.repo} #{pr.number}, {pr.status}</p>
                <h3 className="font-display font-bold" style={{ color: "#F5F5F7" }}>{pr.title}</h3>
                <p className="font-body text-sm mt-2" style={{ color: "#888899" }}>{pr.description}</p>
              </a>
            </li>
          ))}
        </ul>
        <a href="https://github.com/Sumeetd04" target="_blank" rel="noopener noreferrer"
          className="inline-block mt-8 font-mono text-sm" style={{ color: "#00F5D4" }}>
          View my GitHub profile
        </a>
      </div>

      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.06) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}