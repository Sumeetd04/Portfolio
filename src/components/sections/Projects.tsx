"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { projectsData } from "@/data/content";

interface Project {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tech: string[];
  images: {
    thumbnail: string;
    hero: string;
    screenshots: string[];
  };
  links: {
    repo: string;
    demo: string;
    caseStudy: string;
  };
  featured: boolean;
  role: string;
  context: string;
  stats: { label: string; value: string }[];
}

function ProjectVisualFallback({ projectId, hovered }: { projectId: string; hovered: boolean }) {
  const accent =
    projectId === "urban-heat"
      ? "#FF6B9D"
      : projectId === "ai-attendance"
      ? "#00D4FF"
      : projectId === "scholarship-hub"
      ? "#22D39E"
      : "#00F5D4";

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 75% 25%, ${accent}1F 0%, transparent 55%), linear-gradient(135deg, #0D0E16 0%, #131522 100%)`,
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Project-themed vector illustration */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out"
        style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
      >
        {projectId === "apix" && (
          <svg width="240" height="100" viewBox="0 0 240 100" fill="none" className="opacity-80">
            <path
              d="M12 78 L48 62 L84 68 L120 38 L156 46 L192 22 L228 28"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 78 L48 62 L84 68 L120 38 L156 46 L192 22 L228 28 L228 92 L12 92 Z"
              fill={`${accent}1A`}
            />
            {[48, 84, 120, 156, 192].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={[62, 68, 38, 46, 22][idx]}
                r="3.5"
                fill="#0A0A0F"
                stroke={accent}
                strokeWidth="2"
              />
            ))}
          </svg>
        )}
        {projectId === "urban-heat" && (
          <svg width="220" height="110" viewBox="0 0 220 110" fill="none" className="opacity-80">
            <circle cx="110" cy="55" r="42" stroke={accent} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="110" cy="55" r="28" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="110" cy="55" r="14" fill={`${accent}33`} stroke={accent} strokeWidth="2" />
            <circle cx="152" cy="36" r="8" fill="#00F5D426" stroke="#00F5D4" strokeWidth="1.5" />
            <circle cx="72" cy="70" r="6" fill="#F5A62333" stroke="#F5A623" strokeWidth="1.5" />
          </svg>
        )}
        {projectId === "ai-attendance" && (
          <svg width="220" height="110" viewBox="0 0 220 110" fill="none" className="opacity-80">
            <rect x="75" y="20" width="70" height="70" rx="14" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="110" cy="48" r="11" stroke={accent} strokeWidth="2" />
            <path d="M90 76 C94 64, 126 64, 130 76" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <line x1="65" y1="55" x2="155" y2="55" stroke="#00F5D4" strokeOpacity="0.55" strokeWidth="1.5" />
          </svg>
        )}
        {projectId === "scholarship-hub" && (
          <svg width="220" height="110" viewBox="0 0 220 110" fill="none" className="opacity-80">
            <rect x="52" y="28" width="116" height="58" rx="10" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="66" y="38" width="88" height="12" rx="4" fill={`${accent}26`} />
            <rect x="66" y="58" width="52" height="8" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x="66" y="72" width="70" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          </svg>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isActive,
}: {
  project: Project;
  index: number;
  isActive: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      ref={cardRef}
      className="relative flex-shrink-0"
      style={{ width: "380px", height: "540px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } }}
    >
      <div
        className="relative rounded-2xl overflow-hidden flex flex-col"
        style={{
          backgroundColor: "#12121A",
          border: hovered
            ? "1px solid rgba(0, 245, 212, 0.35)"
            : "1px solid rgba(255, 255, 255, 0.08)",
          height: "100%",
          transform: hovered ? "scale(1.015)" : "scale(1)",
          boxShadow: hovered ? "0 18px 40px rgba(0, 0, 0, 0.45)" : "none",
          transition: "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Project Image / Visual Header */}
        <div
          className="relative aspect-video shrink-0 overflow-hidden"
          style={{
            backgroundColor: "#0A0A0F",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          {project.images.thumbnail && !imgFailed ? (
            <Image
              src={project.images.thumbnail}
              alt={project.title}
              fill
              className="object-cover transition-all duration-500 ease-out"
              style={{
                transform: hovered ? "scale(1.08)" : "scale(1)",
                filter: isActive ? "none" : "grayscale(0.3) brightness(0.75)",
              }}
              sizes="380px"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <ProjectVisualFallback projectId={project.id} hovered={hovered} />
          )}

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, rgba(10, 10, 15, 0.35) 0%, transparent 45%, rgba(10, 10, 15, 0.92) 100%)",
              opacity: hovered ? 0.85 : 1,
              transition: "opacity 0.3s ease",
            }}
          />

          {/* Top Bar: Role badge + Index (non-overlapping) */}
          <div className="relative z-10 flex items-center justify-between gap-2 p-4">
            <span
              className="px-3 py-1 rounded-full font-mono text-[11px] truncate max-w-[260px] backdrop-blur-md"
              style={{
                backgroundColor: "rgba(255, 107, 157, 0.14)",
                border: "1px solid rgba(255, 107, 157, 0.32)",
                color: "#FF85B3",
              }}
              title={project.role}
            >
              {project.role}
            </span>
            <span
              className="px-2 py-0.5 rounded-md font-mono text-[11px] shrink-0 backdrop-blur-md"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#A8A8B3",
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Hover actions */}
          <motion.div
            className="absolute bottom-3.5 left-4 right-4 z-10 flex gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 16 }}
            transition={{ duration: 0.2 }}
          >
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-body text-sm font-medium backdrop-blur-md transition-all"
                style={{
                  backgroundColor: "rgba(18, 18, 26, 0.85)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "#F5F5F7",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0, 245, 212, 0.14)";
                  e.currentTarget.style.borderColor = "#00F5D4";
                  e.currentTarget.style.color = "#00F5D4";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(18, 18, 26, 0.85)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.14)";
                  e.currentTarget.style.color = "#F5F5F7";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                Code
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-body text-sm font-medium transition-all"
                style={{
                  backgroundColor: "#00F5D4",
                  color: "#0A0A0F",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#00D4B8";
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#00F5D4";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                Demo
              </a>
            )}
          </motion.div>
        </div>

        {/* Project Info */}
        <div className="p-6 flex-1 flex flex-col">
          <motion.h3
            className="font-display font-bold text-lg mb-2 line-clamp-2"
            style={{ color: "#F5F5F7" }}
          >
            {project.title}
          </motion.h3>
          <motion.p
            className="font-body text-sm mb-4 line-clamp-2"
            style={{ color: "#888899", lineHeight: 1.55 }}
          >
            {project.shortDesc}
          </motion.p>

          {/* Clean Tech Stack Pills (no overlap) */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md font-mono text-[11px]"
                style={{
                  backgroundColor: "rgba(0, 245, 212, 0.1)",
                  border: "1px solid rgba(0, 245, 212, 0.24)",
                  color: "#00F5D4",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto">
            {/* Metrics */}
            {project.stats.length > 0 && (
              <motion.div
                className="grid grid-cols-3 gap-3 mb-3.5 pt-3"
                style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {project.stats.slice(0, 3).map((metric) => (
                  <div key={metric.label} className="flex flex-col items-start">
                    <span className="font-display font-bold truncate max-w-full" style={{ fontSize: "1.15rem", color: "#00F5D4" }}>
                      {metric.value}
                    </span>
                    <span className="font-mono text-[11px] truncate max-w-full" style={{ color: "#666677" }}>
                      {metric.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Team & Duration */}
            <motion.div
              className="flex items-center gap-2 text-xs font-mono"
              style={{ color: "#666677" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span className="truncate">{project.context}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(null);

  const contentProgress = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);

  // Create derived motion values to avoid .get() in render
  const contentTranslateY = useTransform(contentProgress, [0, 1], [50, 0]);
  const indicatorTranslateY = useTransform(contentProgress, [0, 1], [30, 0]);

  // Scroll snap helper
  const scrollToProject = (index: number) => {
    if (scrollContainer) {
      const cardWidth = 380 + 24; // card width + gap
      scrollContainer.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative section"
      style={{ backgroundColor: "#0A0A0F", minHeight: "100vh" }}
    >
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          style={{
            opacity: contentProgress,
            y: contentTranslateY,
          }}
          className="mb-12"
        >
          <motion.p
            className="font-mono text-sm tracking-widest mb-4"
            style={{ color: "#00F5D4" }}
          >
            Featured Work
          </motion.p>
          <motion.h2
            className="font-display font-bold tracking-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#F5F5F7",
              lineHeight: 1.1,
            }}
          >
            Projects that
            <br />
            <span style={{ color: "#00F5D4" }}>matter</span>
          </motion.h2>
          <motion.p
            className="font-body mt-6 max-w-xl"
            style={{ color: "#888899", lineHeight: 1.7, fontSize: "1.125rem" }}
          >
            A selection of production-grade systems, ML pipelines, and interfaces I've architected — from statistical airfare indices to real-time ML serving infrastructure.
          </motion.p>
        </motion.div>

        {/* Horizontal Scroll */}
        <div
          ref={setScrollContainer}
          className="overflow-x-auto pb-8 -mx-6 px-6"
          style={{
            scrollSnapType: "x mandatory",
            scrollbarWidth: "thin",
            scrollbarColor: "#00F5D4 transparent",
          }}
        >
          <motion.div
            className="flex gap-6"
            style={{
              scrollSnapType: "x mandatory",
            }}
          >
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isActive={index === activeIndex}
              />
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{
            opacity: contentProgress,
            y: indicatorTranslateY,
          }}
          className="flex items-center justify-center gap-4"
        >
          <div className="flex items-center gap-2">
            {projectsData.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToProject(index)}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: index === activeIndex ? "#00F5D4" : "rgba(255, 255, 255, 0.2)",
                  width: index === activeIndex ? "24px" : "8px",
                }}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Project Detail Modal Placeholder */}
        <div className="hidden" id="project-detail" />
      </div>

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{
          background: "radial-gradient(circle, rgba(255, 107, 157, 0.06) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}