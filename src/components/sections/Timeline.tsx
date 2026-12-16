"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timelineData } from "@/data/content";

interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  details: string;
  type: "education" | "work" | "achievement";
  icon: string;
}

const typeColors = { education: "#00D4FF", work: "#00F5D4", achievement: "#F5A623" };
const typeLabels = { education: "Education", work: "Experience", achievement: "Achievement" };

export default function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.7"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const items: TimelineItem[] = [
    ...timelineData.education.map((item: any) => ({ ...item, type: "education" as const })),
    ...timelineData.experience.map((item: any) => ({ ...item, type: "work" as const })),
    ...timelineData.certifications.map((item: any, i: number) => ({
      id: `cert-${i}`, type: "achievement" as const, period: item.year,
      title: item.name, institution: item.issuer, details: "", icon: item.icon,
    })),
  ];

  return (
    <section id="timeline" className="relative section" style={{ backgroundColor: "#0A0A0F" }}>
      <div className="container px-6 max-w-3xl">
        <h2 className="font-display font-bold tracking-tight text-center mb-16"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F5F5F7" }}>
          Where I've <span style={{ color: "#00F5D4" }}>been</span>
        </h2>
        <ol ref={listRef} className="relative space-y-8 pl-8" style={{ listStyle: "none" }}>
          <motion.span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-0.5"
            style={{ scaleY: lineScale, originY: 0, backgroundColor: "#00F5D4" }} />
          {items.map((item) => (
            <motion.li key={item.id} className="p-6 rounded-2xl"
              style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}>
              <p className="font-mono text-xs mb-2" style={{ color: typeColors[item.type] }}>
                {typeLabels[item.type]}, {item.period}
              </p>
              <h3 className="font-display font-bold text-lg" style={{ color: "#F5F5F7" }}>{item.title}</h3>
              <p className="font-body text-sm" style={{ color: "#888899" }}>{item.institution}</p>
              {item.details && <p className="font-body text-sm mt-3" style={{ color: "#CCCCCC" }}>{item.details}</p>}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
