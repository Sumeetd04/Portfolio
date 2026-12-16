"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Hero = dynamic(() => import("@/components/sections/Hero").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0A0A0F" }} />,
});

const About = dynamic(() => import("@/components/sections/About").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

const Skills = dynamic(() => import("@/components/sections/Skills").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

const Projects = dynamic(() => import("@/components/sections/Projects").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

const OpenSource = dynamic(() => import("@/components/sections/OpenSource").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

const Timeline = dynamic(() => import("@/components/sections/Timeline").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

const Contact = dynamic(() => import("@/components/sections/Contact").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="section" style={{ backgroundColor: "#0A0A0F" }} />,
});

export function Sections() {
  return (
    <>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0A0A0F" }} />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <About />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <OpenSource />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <Timeline />
      </Suspense>
      <Suspense fallback={<div className="section" style={{ backgroundColor: "#0A0A0F" }} />}>
        <Contact />
      </Suspense>
    </>
  );
}