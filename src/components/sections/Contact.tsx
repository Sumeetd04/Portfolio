"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { contactData } from "@/data/content";

const emailValue = contactData.social.find(s => s.name === "Email")?.href?.replace("mailto:", "") || "";
const githubValue = contactData.social.find(s => s.name === "GitHub")?.href || "";
const linkedinValue = contactData.social.find(s => s.name === "LinkedIn")?.href || "";

function Marquee({ text, speed = 30, direction = "left", paused = false }: {
  text: string;
  speed?: number;
  direction?: "left" | "right";
  paused?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.offsetWidth);
    }
    if (contentRef.current) {
      setContentWidth(contentRef.current.scrollWidth);
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) setWidth(containerRef.current.offsetWidth);
      if (contentRef.current) setContentWidth(contentRef.current.scrollWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const safeContentWidth = Math.max(1, contentWidth);
  const repeatCount = Math.max(2, Math.ceil(width / safeContentWidth) + 2);
  const duration = Math.max(8, (safeContentWidth + width) / speed);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden"
      style={{ whiteSpace: "nowrap" }}
      onMouseEnter={() => contentRef.current && (contentRef.current.style.animationPlayState = "paused")}
      onMouseLeave={() => contentRef.current && (contentRef.current.style.animationPlayState = "running")}
    >
      <motion.div
        ref={contentRef}
        className="flex items-center gap-8"
        style={{
          animationName: paused ? "none" : "marquee",
          animationDuration: `${duration}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {Array.from({ length: repeatCount }).map((_, i) => (
          <span key={i} className="font-display font-bold whitespace-nowrap" style={{ color: "#00F5D4", fontSize: "clamp(2rem, 5vw, 4rem)" }}>
            {text}
          </span>
        ))}
      </motion.div>
      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  variant = "primary",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  [key: string]: any;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const currentRef = ref.current || anchorRef.current;
    const rect = currentRef?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    if (currentRef) {
      currentRef.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }
  };

  const handleMouseLeave = () => {
    const currentRef = ref.current || anchorRef.current;
    if (currentRef) {
      currentRef.style.transform = "translate(0, 0)";
    }
  };

  const baseStyles: React.CSSProperties = {
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    padding: "1rem 2rem",
    borderRadius: "9999px",
    fontFamily: "var(--font-body)",
    fontSize: "0.875rem",
    fontWeight: 500,
    letterSpacing: "0.02em",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    cursor: "pointer",
    border: "none",
    backgroundColor: "transparent",
    textDecoration: "none",
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: "#00F5D4",
      color: "#0A0A0F",
      boxShadow: "0 4px 20px rgba(0, 245, 212, 0.3)",
    },
    secondary: {
      backgroundColor: "transparent",
      color: "#F5F5F7",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      boxShadow: "none",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "#00F5D4",
      border: "1px solid rgba(0, 245, 212, 0.3)",
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
    ...(hovered && variant === "primary" && {
      boxShadow: "0 8px 30px rgba(0, 245, 212, 0.5)",
      transform: "scale(1.02)",
    }),
    ...(hovered && variant === "secondary" && {
      borderColor: "#00F5D4",
      color: "#00F5D4",
      backgroundColor: "rgba(0, 245, 212, 0.05)",
    }),
    ...(hovered && variant === "ghost" && {
      backgroundColor: "rgba(0, 245, 212, 0.1)",
      borderColor: "#00F5D4",
    }),
  };

  const inner = (
    <>
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundColor: variant === "primary" ? "#00D4B8" : "rgba(255, 255, 255, 0.1)",
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      />
    </>
  );

  const sharedProps = {
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onMouseMove: handleMouseMove,
    style: combinedStyles,
    className,
    ...props,
  } as const;

  if (href) {
    return (
      <a ref={anchorRef} href={href} {...sharedProps}>
        {inner}
      </a>
    );
  }

  return (
    <button ref={ref} {...sharedProps}>
      {inner}
    </button>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleCopy = async () => {
    try {
      const email = contactData.social.find(s => s.name === "Email")?.href?.replace("mailto:", "") || "";
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center gap-3 px-6 py-4 rounded-2xl font-body transition-all"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        border: `1px solid ${hovered ? "#00F5D4" : "rgba(255, 255, 255, 0.06)"}`,
        color: hovered ? "#00F5D4" : "#F5F5F7",
        cursor: "pointer",
      }}
      aria-label={copied ? "Copied to clipboard" : "Copy email address"}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: "rgba(0, 245, 212, 0.15)" }}
      >
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00F5D4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ scale: copied ? [1, 1.2, 1] : 1, rotate: copied ? [0, 10, -10, 0] : 0 }}
          transition={{ duration: 0.4 }}
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </motion.svg>
      </div>
      <div className="text-left">
        <div className="font-mono text-xs tracking-wider" style={{ color: "#666677" }}>
          {copied ? "Copied!" : "Copy Email"}
        </div>
        <div className="font-body text-sm font-medium" style={{ color: copied ? "#00F5D4" : "#F5F5F7" }}>
          {emailValue}
        </div>
      </div>
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          backgroundColor: "rgba(0, 245, 212, 0.1)",
          opacity: copied ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
    </button>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 20) newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const body = `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`;
    window.location.href = `mailto:${emailValue}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "1rem 1.25rem",
    borderRadius: "12px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    color: "#F5F5F7",
    fontFamily: "var(--font-body)",
    fontSize: "1rem",
    transition: "all 0.2s ease",
    outline: "none",
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-mono text-xs tracking-wider mb-2" style={{ color: "#888899" }}>
            Name
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onBlur={() => validate()}
            className="w-full"
            style={{
              ...inputStyle,
              borderColor: errors.name ? "#FF6B9D" : "rgba(255, 255, 255, 0.1)",
              boxShadow: errors.name ? "0 0 0 3px rgba(255, 107, 157, 0.1)" : "none",
            }}
            placeholder="Your name"
            autoComplete="name"
          />
          {errors.name && <p className="font-body text-xs mt-1" style={{ color: "#FF6B9D" }}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block font-mono text-xs tracking-wider mb-2" style={{ color: "#888899" }}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onBlur={() => validate()}
            className="w-full"
            style={{
              ...inputStyle,
              borderColor: errors.email ? "#FF6B9D" : "rgba(255, 255, 255, 0.1)",
              boxShadow: errors.email ? "0 0 0 3px rgba(255, 107, 157, 0.1)" : "none",
            }}
            placeholder="your@email.com"
            autoComplete="email"
          />
          {errors.email && <p className="font-body text-xs mt-1" style={{ color: "#FF6B9D" }}>{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block font-mono text-xs tracking-wider mb-2" style={{ color: "#888899" }}>
          Subject
          <span className="font-mono text-xs ml-1" style={{ color: "#666677" }}>[{formData.subject.length}/100]</span>
        </label>
        <input
          id="subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value.slice(0, 100) })}
          onBlur={() => validate()}
          className="w-full"
          style={{
            ...inputStyle,
            borderColor: errors.subject ? "#FF6B9D" : "rgba(255, 255, 255, 0.1)",
            boxShadow: errors.subject ? "0 0 0 3px rgba(255, 107, 157, 0.1)" : "none",
          }}
          placeholder="What's this about?"
          maxLength={100}
        />
        {errors.subject && <p className="font-body text-xs mt-1" style={{ color: "#FF6B9D" }}>{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block font-mono text-xs tracking-wider mb-2" style={{ color: "#888899" }}>
          Message
          <span className="font-mono text-xs ml-1" style={{ color: "#666677" }}>[{formData.message.length}/5000]</span>
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value.slice(0, 5000) })}
          onBlur={() => validate()}
          rows={5}
          className="w-full resize-none font-body"
          style={{
            ...inputStyle,
            borderColor: errors.message ? "#FF6B9D" : "rgba(255, 255, 255, 0.1)",
            boxShadow: errors.message ? "0 0 0 3px rgba(255, 107, 157, 0.1)" : "none",
            lineHeight: 1.6,
          }}
          placeholder="Tell me about your project, role, or just say hi..."
          maxLength={5000}
        />
        {errors.message && <p className="font-body text-xs mt-1" style={{ color: "#FF6B9D" }}>{errors.message}</p>}
      </div>

      <div className="flex items-center gap-4 pt-4">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 rounded-full font-body font-medium"
          style={{ backgroundColor: "#00F5D4", color: "#0A0A0F", cursor: "pointer" }}
        >
          Open in email app
        </motion.button>
      </div>
    </form>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailValue);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const contentProgress = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const formProgress = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);

  // Create derived motion values to avoid .get() in render
  const contentOpacity = contentProgress;
  const contentTranslateY = useTransform(contentProgress, [0, 1], [50, 0]);
  const formOpacity = formProgress;
  const formTranslateY = useTransform(formProgress, [0, 1], [50, 0]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative section"
      style={{ backgroundColor: "#0A0A0F", minHeight: "100vh" }}
    >
      {/* Marquee at top */}
      <div className="absolute top-2 left-0 right-0 z-0 opacity-[0.06] pointer-events-none">
        <Marquee text="GET IN TOUCH  •  HIRE ME  •  LET'S BUILD  •  GET IN TOUCH  •  HIRE ME  •  LET'S BUILD  •  " speed={25} />
      </div>

      <div className="container relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            style={{
              opacity: contentOpacity,
              y: contentTranslateY,
            }}
          >
            <motion.p
              className="font-mono text-sm tracking-widest mb-4"
              style={{ color: "#00F5D4" }}
            >
              Contact
            </motion.p>
            <motion.h2
              className="font-display font-bold tracking-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "#F5F5F7",
                lineHeight: 1.1,
              }}
            >
              Let's build
              <br />
              <span style={{ color: "#00F5D4" }}>something great</span>
            </motion.h2>

            <motion.p
              className="font-body mb-10"
              style={{ color: "#888899", lineHeight: 1.7, fontSize: "1.125rem" }}
            >
              I'm currently open to Trainee Software Engineer and AI/ML Engineer roles.
              Whether you have a project in mind, a role to discuss, or just want to chat about
              the latest in ML systems — I'd love to hear from you.
            </motion.p>

            {/* Contact Methods */}
            <motion.div
              className="space-y-4 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {[
                { label: "Email", value: emailValue, icon: "mail", action: "copy" },
                { label: "GitHub", value: githubValue.replace("https://github.com/", ""), icon: "github", action: "link", href: githubValue },
                { label: "LinkedIn", value: linkedinValue.replace("https://linkedin.com/in/", ""), icon: "linkedin", action: "link", href: linkedinValue },
              ].map((item) => (
                <button
                  type="button"
                  key={item.label}
                  className="w-full text-left flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer group"
                  style={{
                    backgroundColor: item.action === "copy" && copiedEmail ? "rgba(0, 245, 212, 0.08)" : "rgba(255, 255, 255, 0.02)",
                    border: item.action === "copy" && copiedEmail ? "1px solid rgba(0, 245, 212, 0.5)" : "1px solid rgba(255, 255, 255, 0.04)",
                  }}
                  onClick={() => {
                    if (item.action === "copy") {
                      handleCopyEmail();
                    } else if (item.action === "link" && item.href) {
                      window.open(item.href, "_blank", "noopener,noreferrer");
                    }
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(0, 245, 212, 0.3)";
                    e.currentTarget.style.backgroundColor = "rgba(0, 245, 212, 0.03)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = item.action === "copy" && copiedEmail ? "rgba(0, 245, 212, 0.5)" : "rgba(255, 255, 255, 0.04)";
                    e.currentTarget.style.backgroundColor = item.action === "copy" && copiedEmail ? "rgba(0, 245, 212, 0.08)" : "rgba(255, 255, 255, 0.02)";
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(0, 245, 212, 0.15)" }}
                  >
                    {item.icon === "mail" && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00F5D4" strokeWidth="2">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="M22 6L12 13L2 6" />
                      </svg>
                    )}
                    {item.icon === "github" && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#00F5D4">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.579v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                    )}
                    {item.icon === "linkedin" && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#00F5D4">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs tracking-wider" style={{ color: "#666677" }}>{item.label}</div>
                    <div className="font-body text-sm font-medium truncate" style={{ color: "#F5F5F7", maxWidth: "240px" }}>{item.value}</div>
                  </div>
                  {item.action === "copy" && (
                    <span className="ml-auto font-mono text-xs shrink-0" style={{ color: "#00F5D4" }}>
                      {copiedEmail ? "Copied!" : "Click to copy"}
                    </span>
                  )}
                </button>
              ))}
            </motion.div>

            {/* Copy Email Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <CopyEmailButton />
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            style={{
              opacity: formOpacity,
              y: formTranslateY,
            }}
          >
            <motion.div
              className="p-8 rounded-3xl"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.04)",
                backdropFilter: "blur(20px)",
              }}
            >
              <motion.h3
                className="font-display font-bold mb-2"
                style={{ color: "#F5F5F7", fontSize: "1.75rem" }}
              >
                Send a message
              </motion.h3>
              <motion.p
                className="font-body mb-8"
                style={{ color: "#888899", lineHeight: 1.6 }}
              >
                I read every message personally and typically respond within 24 hours.
              </motion.p>
              <ContactForm />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="container relative z-10 mt-24 pt-8 pb-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs"
        style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)", color: "#707080" }}
      >
        <span>© {new Date().getFullYear()} Sumeet Dhangare · Built with Next.js &amp; Three.js</span>
        <a href="#home" className="hover:underline" style={{ color: "#00F5D4" }}>
          Back to top ↑
        </a>
      </footer>

      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{
          background: "radial-gradient(circle, rgba(255, 107, 157, 0.06) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}