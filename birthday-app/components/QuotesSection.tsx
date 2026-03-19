"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const quotes = [
  "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
  "You are my today and all of my tomorrows.",
  "If I know what love is, it is because of you.",
  "Whatever our souls are made of, yours and mine are the same.",
  "You are the finest, loveliest, tenderest, and most beautiful person I have ever known — and even that is an understatement.",
  "I would rather spend one lifetime with you, than face all the ages of this world alone.",
  "I loved her against reason, against promise, against peace, against hope, against happiness, against all discouragement that could be.",
  "You have bewitched me, body and soul, and I love… I love… I love you.",
  "Take love, multiply it by infinity and take it to the depths of forever — and you still have only a glimpse of how I feel for you.",
  "The best thing to hold onto in life is each other.",
  "You don't love someone for their looks, but because they sing a song only you can hear.",
  "I have found the one whom my soul loves.",
];

function QuoteCard({ text, index }: { text: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <motion.div
      ref={ref}
      style={{ perspective: "1000px" }}
      initial={{ opacity: 0, y: 70, rotateX: 20, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,180,230,0.2)",
          borderRadius: "24px",
          padding: "32px 36px",
          position: "relative",
          overflow: "hidden",
          height: "100%",
          transform: hovered
            ? `rotateY(${mousePos.x * 15}deg) rotateX(${-mousePos.y * 15}deg) translateZ(15px) scale(1.02)`
            : "rotateY(0) rotateX(0)",
          transition: "transform 0.3s ease-out, box-shadow 0.4s",
          boxShadow: hovered ? "0 30px 70px rgba(214,0,110,0.2)" : "0 8px 30px rgba(214,0,110,0.06)",
          cursor: "default",
        }}
        onMouseMove={handleMouse}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setMousePos({ x: 0, y: 0 }); }}
      >
        {/* Top gradient bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "3px",
          borderRadius: "24px 24px 0 0",
          background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)",
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }} />

        {/* Shine */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", borderRadius: "24px",
          opacity: hovered ? 0.15 : 0,
          background: `radial-gradient(500px circle at ${(mousePos.x + 0.5) * 100}% ${(mousePos.y + 0.5) * 100}%, rgba(255,77,184,0.3), transparent 40%)`,
          transition: "opacity 0.3s",
        }} />

        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "rgba(255,180,230,0.3)", fontSize: "4rem", lineHeight: "1", display: "block", marginBottom: "8px" }}>&ldquo;</span>
        <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8", textAlign: "center", color: "#3d0028" }}>
          {text}
        </p>
        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "rgba(255,180,230,0.3)", fontSize: "4rem", lineHeight: "1", display: "block", marginTop: "8px", textAlign: "right" }}>&rdquo;</span>
      </div>
    </motion.div>
  );
}

export default function QuotesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="quotes"
      ref={ref}
      style={{
        position: "relative",
        padding: "112px 0",
        overflow: "hidden",
        background: "linear-gradient(180deg, #fff9fc 0%, #fff0f8 100%)",
      }}
    >
      {/* Floating hearts background */}
      <motion.div
        style={{ position: "absolute", top: "10%", left: "5%", fontSize: "3rem", opacity: 0.15 }}
        animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >💖</motion.div>
      <motion.div
        style={{ position: "absolute", top: "30%", right: "8%", fontSize: "2.5rem", opacity: 0.12 }}
        animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >💕</motion.div>
      <motion.div
        style={{ position: "absolute", bottom: "15%", left: "12%", fontSize: "2rem", opacity: 0.1 }}
        animate={{ y: [0, -25, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      >🌸</motion.div>
      <motion.div
        style={{ position: "absolute", bottom: "20%", right: "15%", fontSize: "2.5rem", opacity: 0.12 }}
        animate={{ y: [0, -18, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
      >✨</motion.div>

      <div style={{ width: "100%", maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <motion.h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: "bold",
            fontStyle: "italic",
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          Words That Remind Me of Anushka
        </motion.h2>
        <motion.p
          style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#d6006e", marginBottom: "64px", fontSize: "1.1rem" }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.85 } : {}}
          transition={{ delay: 0.3 }}
        >
          Every quote feels like it was written about you
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px" }}>
          {quotes.map((q, i) => (
            <QuoteCard key={i} text={q} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
