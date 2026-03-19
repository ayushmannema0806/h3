"use client";

import dynamic from "next/dynamic";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  
  // Interactive 3D tilt for hero content
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  
  const mouseX = useSpring(useTransform(x, [0, 1], [-20, 20]), { stiffness: 100, damping: 30 });
  const mouseY = useSpring(useTransform(y, [0, 1], [15, -15]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    setHovered(false);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #1a0010 0%, #3d0030 35%, #750050 70%, #b5006e 100%)",
        perspective: "2000px",
      }}
    >
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23ff4db8' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 25% 50%, rgba(255,100,200,0.18) 0%, transparent 60%), radial-gradient(circle at 75% 30%, rgba(255,75,184,0.12) 0%, transparent 50%)" }} />

      <ThreeScene />

      <div className="absolute bottom-0 left-0 right-0 h-48" style={{ background: "linear-gradient(to top, #fff9fc, transparent)" }} />

      {/* Content - 3D Tilt Wrapper */}
      <motion.div 
        className="relative z-10 text-center px-6 w-full flex flex-col items-center justify-center"
        style={{ rotateX: mouseY, rotateY: mouseX, transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="w-36 h-36 md:w-44 md:h-44 rounded-full mb-8 relative mx-auto"
          style={{ border: "1px solid rgba(255,180,220,0.3)", animation: "ringPulse 3s ease-in-out infinite", transform: "translateZ(100px)" }}
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute rounded-full" style={{ inset: "-20px", border: "1px solid rgba(255,180,220,0.2)", animation: "ringPulse 3s ease-in-out 0.5s infinite" }} />
          <div className="absolute rounded-full" style={{ inset: "-60px", border: "1px solid rgba(255,180,220,0.05)", animation: "ringPulse 3s ease-in-out 1.2s infinite" }} />
        </motion.div>

        <motion.p
          className="font-script text-pink-200 mb-4 mx-auto"
          style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", transform: "translateZ(80px)" }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}
        >
          To the most beautiful soul...
        </motion.p>

        <motion.h1
          className="font-display font-bold italic leading-tight text-white mb-2 mx-auto"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)", textShadow: "0 10px 50px rgba(255,100,200,0.6)", transform: "translateZ(120px)" }}
          initial={{ opacity: 0, y: 60, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Happy Birthday
        </motion.h1>

        <motion.h1
          className="font-display font-bold italic leading-tight mb-8 mx-auto"
          style={{ fontSize: "clamp(3.5rem, 12vw, 8rem)", transform: "translateZ(150px)" }}
          initial={{ opacity: 0, y: 60, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="gradient-text-light text-glow" style={{ animation: "textGlow 3s ease-in-out infinite" }}>Anushka 💕</span>
        </motion.h1>

        <motion.div
          style={{ transform: "translateZ(60px)" }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1 }}
        >
           <p className="font-serif-custom text-pink-200 tracking-widest uppercase mb-12 text-lg">20.3.2026</p>
        </motion.div>

        <motion.a
          href="#letter"
          className="inline-block px-12 py-5 rounded-full text-white font-normal tracking-widest uppercase text-base mx-auto"
          style={{ 
            background: "linear-gradient(135deg, #ff4db8, #d6006e)", 
            boxShadow: "0 12px 40px rgba(214,0,110,0.5)",
            transform: "translateZ(180px)" 
          }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.4 }}
          whileHover={{ scale: 1.1, y: -5, boxShadow: "0 20px 60px rgba(214,0,110,0.7)" }}
          whileTap={{ scale: 0.95 }}
        >
          Open Your Gift ↓
        </motion.a>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-pink-200 text-xs tracking-widest uppercase mb-3 opacity-60">Scroll to explore</span>
        <div className="w-1.5 h-1.5 rounded-full bg-pink-100" style={{ boxShadow: "0 0 15px #ff4db8", animation: "scrollBounce 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}
