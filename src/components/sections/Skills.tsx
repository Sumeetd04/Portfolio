"use client";

import { motion } from "framer-motion";

const skillsData = [
  { category: "AI/ML & Data Science", color: "#00F5D4", skills: [
    { name: "Python", level: 95 },
    { name: "PyTorch", level: 90 },
    { name: "TensorFlow", level: 85 },
    { name: "Scikit-learn", level: 90 },
    { name: "Pandas/NumPy", level: 95 },
    { name: "MLOps", level: 80 },
    { name: "LLM Fine-tuning", level: 75 },
    { name: "RAG Systems", level: 70 },
    { name: "Computer Vision", level: 80 },
    { name: "NLP", level: 75 },
  ]},
  { category: "Backend & APIs", color: "#00D4FF", skills: [
    { name: "FastAPI", level: 95 },
    { name: "PostgreSQL", level: 90 },
    { name: "SQLAlchemy", level: 85 },
    { name: "Redis", level: 80 },
    { name: "Docker", level: 85 },
    { name: "Kubernetes", level: 70 },
    { name: "AWS/GCP", level: 75 },
    { name: "REST/GraphQL", level: 90 },
    { name: "WebSockets", level: 80 },
    { name: "Testing (pytest)", level: 85 },
  ]},
  { category: "Frontend & UI", color: "#FF6B9D", skills: [
    { name: "React/Next.js", level: 90 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Framer Motion", level: 85 },
    { name: "GSAP", level: 80 },
    { name: "Three.js/R3F", level: 75 },
    { name: "State Management", level: 85 },
    { name: "Testing (Vitest)", level: 80 },
    { name: "Accessibility", level: 85 },
    { name: "Performance", level: 80 },
  ]},
  { category: "DevOps & Tools", color: "#F5A623", skills: [
    { name: "Git/GitHub", level: 95 },
    { name: "CI/CD", level: 85 },
    { name: "Linux/Shell", level: 90 },
    { name: "Vercel/Netlify", level: 90 },
    { name: "Monitoring", level: 75 },
    { name: "Database Design", level: 85 },
    { name: "System Design", level: 80 },
    { name: "Code Review", level: 90 },
    { name: "Documentation", level: 85 },
    { name: "Agile/Scrum", level: 85 },
  ]},
];

export default function Skills() {
  return (
    <section id="skills" className="relative section" style={{ backgroundColor: "#0A0A0F" }}>
      <div className="container px-6">
        <h2 className="font-display font-bold tracking-tight text-center mb-16"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F5F5F7" }}>
          My <span style={{ color: "#00F5D4" }}>toolkit</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {skillsData.map((cat) => (
            <motion.div key={cat.category} className="p-6 rounded-2xl"
              style={{ backgroundColor: "rgba(255,255,255,0.02)", border: `1px solid ${cat.color}40` }}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}>
              <h3 className="font-display font-bold mb-4" style={{ color: cat.color }}>{cat.category}</h3>
              <ul className="flex flex-wrap gap-2" style={{ listStyle: "none" }}>
                {cat.skills.map((skill) => (
                  <li key={skill.name} className="px-3 py-1 rounded-full font-mono text-xs"
                    style={{ color: "#F5F5F7", backgroundColor: "rgba(255,255,255,0.05)" }}>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
