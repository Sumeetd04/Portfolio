"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";

function HeroContent() {
  const scrollY = useMotionValue<number>(0);
  const pageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end start"],
  });

  const yTransform = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.5, 0]);
  const scaleTransform = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v: number) => {
      scrollY.set(v);
    });
    return unsubscribe;
  }, [scrollYProgress, scrollY]);

  return (
    <section
      ref={pageRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0A0A0F" }}
    >
      {/* WebGL Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 50], fov: 50 }}
          style={{ width: "100%", height: "100%" }}
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        >
          <HeroBackground scrollY={scrollY} />
          <FloatingParticles scrollY={scrollY} />
        </Canvas>
      </div>

      {/* Grain overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{ opacity: 0.03 }} />

      {/* Content */}
      <div className="relative z-20 container px-6">
        <motion.div
          className="text-center"
          style={{
            y: yTransform,
            opacity: opacityTransform,
            scale: scaleTransform,
          }}
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="font-mono text-sm tracking-widest mb-6"
            style={{ color: "#00F5D4" }}
          >
            Hey, I'm
          </motion.p>

          {/* Main Name - Kinetic Typography */}
          <KineticName />

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            className="font-body text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10"
            style={{ color: "#A8A8B3", lineHeight: 1.7 }}
          >
            Final-year Computer Science student (B.Tech 2027) building production-grade
            AI/ML systems & full-stack applications
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="btn btn-primary btn-lg px-8 py-3 data-magnetic"
              data-magnetic="true"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="btn btn-outline btn-lg px-8 py-3 data-magnetic"
              data-magnetic="true"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ pointerEvents: "none" }}
          >
            <motion.p className="font-mono text-xs tracking-widest" style={{ color: "#707080" }}>
              Scroll
            </motion.p>
            <motion.div
              className="w-px h-8"
              style={{ backgroundColor: "#00F5D4" }}
              animate={{ scaleY: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function KineticName() {
  return (
    <motion.h1
      className="font-display font-bold tracking-tight"
      style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)", color: "#F5F5F7", lineHeight: 1 }}
      aria-label="Sumeet Dhangare"
    >
      {["SUMEET", "DHANGARE"].map((word, w) => (
        <span key={word} className="flex justify-center gap-1 mb-2" aria-hidden="true">
          {word.split("").map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (w * 6 + i) * 0.04 }}
              whileHover={{ scale: 1.15, color: "#00F5D4", transition: { duration: 0.15 } }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

function HeroBackground({ scrollY }: { scrollY: ReturnType<typeof useMotionValue<number>> }) {
  const gridRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const geometry = new THREE.PlaneGeometry(200, 200, 100, 100);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScrollY: { value: 0 },
        uColor: { value: new THREE.Color(0x00f5d4) },
        uGridColor: { value: new THREE.Color(0x1a1a2e) },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uScrollY;
        varying vec2 vUv;
        varying float vElevation;

        // Simplex 3D noise
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

        float snoise(vec3 v) {
          const vec2 C = vec2(1.0/6.0, 1.0/3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          vec3 i = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          i = mod289(i);
          vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          float n_ = 1.0/7.0;
          vec3 ns = n_ * D.wyz - D.xzx;
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          vec4 x = x_ * ns.x + ns.yyyy;
          vec4 y = y_ * ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
          p0 *= norm.x;
          p1 *= norm.y;
          p2 *= norm.z;
          p3 *= norm.w;
          vec4  m = max(0.6 - vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)), 0.0);
          m = m * m;
          return 42.0 * dot( m*m, vec4( dot(p0,x.xyz), dot(p1,y.xyz), dot(p2,x.zwx), dot(p3,y.zwx) ));
        }

        void main() {
          vUv = uv;
          vec3 pos = position;
          float noise = snoise(vec3(position.x * 0.05, position.y * 0.05, uTime * 0.1));
          float scrollWave = sin(position.x * 0.1 + uScrollY * 10.0) * 0.5;
          float elevation = noise * 2.0 + scrollWave;
          vElevation = elevation;
          pos.z += elevation;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uGridColor;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float grid = step(0.98, fract(vUv.x * 50.0)) + step(0.98, fract(vUv.y * 50.0));
          vec3 color = mix(uGridColor, uColor, grid * 0.5 + vElevation * 0.1);
          float alpha = 0.15 + grid * 0.3 + vElevation * 0.1;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const grid = new THREE.Mesh(geometry, material);
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = -5;
    gridRef.current.add(grid);
    materialRef.current = material;

    let frameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (materialRef.current) {
        materialRef.current.uniforms.uTime.value += delta;
        materialRef.current.uniforms.uScrollY.value = (scrollY.get() || 0) as number;
      }
      if (gridRef.current) {
        gridRef.current.rotation.z += delta * 0.01;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      gridRef.current?.remove(grid);
      geometry.dispose();
      material.dispose();
    };
  }, [scrollY]);

  return <group ref={gridRef} />;
}

function FloatingParticles({ scrollY }: { scrollY: ReturnType<typeof useMotionValue<number>> }) {
  const holderRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  useEffect(() => {
    const count = 500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 20 + Math.random() * 80;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 20;

      sizes[i] = 0.5 + Math.random() * 1.5;
      alphas[i] = 0.1 + Math.random() * 0.4;
      speeds[i] = 0.1 + Math.random() * 0.3;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

    const material = new THREE.PointsMaterial({
      size: 1,
      vertexColors: false,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0x00f5d4,
    });

    const particles = new THREE.Points(geometry, material);
    particlesRef.current = particles;
    const holder = holderRef.current;
    holder?.add(particles);
    materialRef.current = material;

    let frameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (!particlesRef.current) return;

      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      const speeds = particlesRef.current.geometry.attributes.aSpeed.array as Float32Array;
      const scroll = (scrollY.get() || 0) as number;

      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] += speeds[i] * delta * 10;
        positions[i * 3] += Math.sin(positions[i * 3 + 1] * 0.1 + scroll * 5) * delta * 0.5;

        if (positions[i * 3 + 1] > 50) {
          positions[i * 3 + 1] = -50;
        }
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
      particlesRef.current.rotation.y += delta * 0.02;

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      holder?.remove(particles);
      geometry.dispose();
      material.dispose();
    };
  }, [scrollY]);

  return <group ref={holderRef} />;
}

export default function Hero() {
  return <HeroContent />;
}
