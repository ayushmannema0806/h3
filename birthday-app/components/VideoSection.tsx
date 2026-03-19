"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const v1Scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const v1RotateX = useTransform(scrollYProgress, [0, 0.3], [12, 0]);
  const v1Y = useTransform(scrollYProgress, [0, 0.3], [60, 0]);

  return (
    <section
      id="video"
      ref={ref}
      style={{
        position: "relative",
        padding: "112px 0",
        overflow: "hidden",
        background: "linear-gradient(180deg, #fff9fc 0%, #1a0010 100%)",
      }}
    >
      {/* Animated hearts */}
      <motion.div style={{ position: "absolute", top: "5%", left: "8%", fontSize: "3rem", opacity: 0.12 }} animate={{ y: [0, -30, 0], rotate: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity }}>💗</motion.div>
      <motion.div style={{ position: "absolute", top: "15%", right: "10%", fontSize: "2rem", opacity: 0.1 }} animate={{ y: [0, -20, 0], rotate: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}>💕</motion.div>
      <motion.div style={{ position: "absolute", bottom: "10%", left: "5%", fontSize: "2.5rem", opacity: 0.08 }} animate={{ y: [0, -25, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 2 }}>🌹</motion.div>

      <div style={{ width: "100%", maxWidth: "900px", margin: "0 auto", padding: "0 24px" }}>
        <motion.h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "bold", fontStyle: "italic", textAlign: "center", marginBottom: "16px",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            background: "linear-gradient(135deg, #ff85c8, #ffffff, #ff85c8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: 'text'
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          Special Moments With Anushka 🎬
        </motion.h2>
        <motion.p
          style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "rgba(255,180,220,0.85)", marginBottom: "64px", fontSize: "1.1rem" }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.85 } : {}}
          transition={{ delay: 0.2 }}
        >
          These moments are just for you, Anushka...
        </motion.p>

        {/* Video 1 — centered */}
        <motion.div
          style={{ maxWidth: "720px", margin: "0 auto 80px auto", perspective: "1500px" }}
        >
          <motion.div style={{ scale: v1Scale, rotateX: v1RotateX, y: v1Y }}>
            <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 70px rgba(214,0,110,0.3)" }}>
              <video controls preload="metadata" poster="/photos/IMG20250320203236.jpg" style={{ width: "100%", display: "block", borderRadius: "24px" }}>
                <source src="/photos/VID20251211164641.mp4" type="video/mp4" />
              </video>
              <div className="video-glow" />
            </div>
          </motion.div>
        </motion.div>

        {/* Video 2 — landscape mode, rotated to fix sideways orientation */}
        <motion.div
          style={{ 
            maxWidth: "720px", 
            margin: "0 auto",
            perspective: "1500px"
          }}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ 
            position: "relative", 
            borderRadius: "24px", 
            overflow: "hidden", 
            boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 70px rgba(214,0,110,0.25)",
            aspectRatio: "16/9", // Force landscape aspect ratio
            background: "#000"
          }}>
            <video 
              controls 
              preload="metadata" 
              style={{ 
                width: "100%", 
                height: "100%",
                display: "block", 
                borderRadius: "24px",
                transform: "rotate(-90deg) scale(1.78)", // Rotate -90deg and scale to fit landscape container
                objectFit: "contain"
              }}
            >
              <source src="/photos/WhatsApp Video 2026-03-19 at 10.28.47 PM.mp4" type="video/mp4" />
            </video>
            <div className="video-glow" />
          </div>
        </motion.div>

        <motion.p
          style={{ textAlign: "center", fontFamily: "'Great Vibes', cursive", color: "rgba(255,180,220,0.7)", fontSize: "1.6rem", marginTop: "48px" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Anushka, these memories mean everything to me 💕
        </motion.p>
      </div>
    </section>
  );
}
