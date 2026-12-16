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

        {/* Stats summary */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mb-10">
          {[
            { label: "Merged PRs", value: openSourceData.stats.totalMerged, color: "#22D39E" },
            { label: "Open PRs", value: openSourceData.stats.totalOpen, color: "#00D4FF" },
            { label: "Organizations", value: openSourceData.stats.totalOrgs, color: "#00F5D4" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl text-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="font-display font-bold text-2xl" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="font-mono text-xs mt-1" style={{ color: "#707080" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Merged & Open PRs */}
        <ul className="grid md:grid-cols-2 gap-4" style={{ listStyle: "none" }}>
          {([...openSourceData.mergedPRs, ...openSourceData.openPRs] as Array<{
            id: string;
            org: string;
            repo: string;
            title: string;
            number: number;
            url: string;
            date: string;
            status: string;
            language: string;
            description?: string;
          }>).map((pr) => {
            const isMerged = pr.status === "merged";
            const statusColor = isMerged ? "#22D39E" : "#00D4FF";
            const description = pr.description;

            return (
              <li key={pr.id}>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00F5D4]/40"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs truncate" style={{ color: "#A8A8B3" }}>
                      {pr.org}/{pr.repo} #{pr.number}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="px-2 py-0.5 rounded font-mono text-[11px]"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.05)",
                          color: "#A8A8B3",
                        }}
                      >
                        {pr.language}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-full font-mono text-[11px] capitalize"
                        style={{
                          backgroundColor: `${statusColor}1A`,
                          border: `1px solid ${statusColor}4D`,
                          color: statusColor,
                        }}
                      >
                        {pr.status}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-base" style={{ color: "#F5F5F7" }}>
                    {pr.title}
                  </h3>
                  {description && (
                    <p className="font-body text-sm mt-2 line-clamp-2" style={{ color: "#888899" }}>
                      {description}
                    </p>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Organizations */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {openSourceData.organizations.map((org) => (
            <a
              key={org.name}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl transition-all duration-300 hover:border-[#00F5D4]/40"
              style={{
                backgroundColor: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-display font-bold text-sm" style={{ color: "#F5F5F7" }}>
                  {org.name}
                </span>
                <span className="font-mono text-xs" style={{ color: "#00F5D4" }}>
                  {org.prCount} PR{org.prCount > 1 ? "s" : ""}
                </span>
              </div>
              <p className="font-body text-xs" style={{ color: "#707080" }}>
                {org.description}
              </p>
            </a>
          ))}
        </div>

        <a
          href="https://github.com/Sumeetd04"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 font-mono text-sm hover:underline"
          style={{ color: "#00F5D4" }}
        >
          View my GitHub profile →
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