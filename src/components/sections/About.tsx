"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface AboutData {
  name: string;
  tagline: string;
  bio: string[];
  highlights: Array<{ label: string; value: string }>;
  photo?: string;
}

const aboutData: AboutData = {
  name: "Sumeet Dhangare",
  tagline: "Trainee Software Engineer · AI/ML Engineer",
  bio: [
    "I'm a final-year Computer Science student (B.Tech 2027) at CSMSS Chh. Shahu College of Engineering, passionate about building intelligent systems that solve real-world problems at scale.",
    "My journey spans from competitive programming to production-grade ML pipelines. I've led a 4-person team delivering APIx — a statistical airfare index with 33 REST endpoints, deterministic verification, and a 13-screen React dashboard for SIH 2026.",
    "I thrive at the intersection of software engineering and machine learning, with deep experience in FastAPI, PostgreSQL, React/TypeScript, and modern MLOps practices. Currently exploring LLM fine-tuning, RAG systems, and scalable inference architectures.",
  ],
  highlights: [
    { label: "Years Coding", value: "5+" },
    { label: "Projects Shipped", value: "8+" },
    { label: "GitHub Contributions", value: "200+" },
    { label: "Tech Stack", value: "20+" },
  ],
  photo: "/profile-photo.jpg",
};

function Photo({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative w-full max-w-[340px] mx-auto"
      style={{ perspective: 900 }}
    >
      {/* Ambient pulsing glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: hovered ? 0.55 : [0.22, 0.42, 0.22],
          scale: hovered ? 1.04 : [0.97, 1.02, 0.97],
        }}
        transition={
          hovered
            ? { duration: 0.35 }
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute -inset-3 rounded-3xl blur-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(0, 245, 212, 0.28), rgba(0, 212, 255, 0.08) 60%, transparent 80%)",
        }}
      />

      {/* Floating + 3D tilt frame */}
      <motion.div
        ref={containerRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          backgroundColor: "#14141E",
          border: hovered
            ? "1px solid rgba(0, 245, 212, 0.65)"
            : "1px solid rgba(0, 245, 212, 0.3)",
          boxShadow: hovered
            ? "0 20px 45px rgba(0, 0, 0, 0.55), 0 0 28px rgba(0, 245, 212, 0.18)"
            : "0 14px 35px rgba(0, 0, 0, 0.45)",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl flex items-center justify-center"
      >
        {src && !failed ? (
          <>
            <motion.div
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <motion.img
                src={src}
                alt="Sumeet Dhangare"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover object-[50%_12%]"
                onError={() => setFailed(true)}
              />
            </motion.div>
            {/* Subtle bottom vignette to blend with dark theme */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10, 10, 15, 0.04) 0%, transparent 55%, rgba(10, 10, 15, 0.78) 100%)",
              }}
            />
            {/* Subtle diagonal sheen sweep on hover */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                x: hovered ? "140%" : "-140%",
                opacity: hovered ? 0.35 : 0,
              }}
              transition={{ duration: 0.75, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/2 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 20%, rgba(0, 245, 212, 0.28) 50%, transparent 80%)",
              }}
            />
          </>
        ) : (
          <span className="font-display font-bold text-4xl" style={{ color: "#00F5D4" }}>
            SD
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section" style={{ backgroundColor: "#0A0A0F" }}>
        <div className="container px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="lg:sticky lg:top-28">
              <Photo src={aboutData.photo} />
            </div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <motion.p
                className="font-mono text-sm tracking-widest mb-4"
                style={{ color: "#00F5D4" }}
              >
                About Me
              </motion.p>

              <motion.h2
                className="font-display font-bold tracking-tight mb-6"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  color: "#F5F5F7",
                  lineHeight: 1.1,
                }}
              >
                Building intelligent systems
                <br />
                <span style={{ color: "#00F5D4" }}>that scale</span>
              </motion.h2>

              <motion.div
                className="space-y-6 text-lg"
                style={{ color: "#A8A8B3", lineHeight: 1.8 }}
              >
                {aboutData.bio.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </motion.div>

              {/* Highlights */}
              <motion.div
                style={{
                  borderTop: "1px solid #2A2A3A",
                }}
                className="grid grid-cols-2 gap-6 mt-10 pt-8"
              >
                {aboutData.highlights.map((highlight, i) => (
                  <motion.div
                    key={highlight.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                    className="text-center"
                  >
                    <div
                      className="font-display font-bold mb-1"
                      style={{
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        color: "#00F5D4",
                        lineHeight: 1,
                      }}
                    >
                      {highlight.value}
                    </div>
                    <div className="font-mono text-xs tracking-wider" style={{ color: "#707080" }}>
                      {highlight.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
    </section>
  );
}
