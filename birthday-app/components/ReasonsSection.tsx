"use client";

import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const reasons = [
  { icon: "🌸", title: "Your Smile", text: "Anushka, your smile lights up every room and melts my heart.", back: "When you smile, the whole world stops and stares." },
  { icon: "💫", title: "Your Soul", text: "Kind, warm, genuine — your soul is the most beautiful I've ever known.", back: "You radiate warmth that heals everyone around you." },
  { icon: "🦋", title: "Your Laugh", text: "It's my favorite sound in the entire universe, Anushka.", back: "Your laughter is the melody of my happiest moments." },
  { icon: "🌹", title: "Your Strength", text: "You face everything with grace and courage that inspires me daily.", back: "You're the strongest person I know, and I'm in awe of you." },
  { icon: "💖", title: "Your Heart", text: "So full of love, empathy, and compassion for everyone around you.", back: "Anushka, your heart holds an ocean of love that amazes me." },
  { icon: "✨", title: "Simply You", text: "Everything about Anushka — the way you are — is why I fall in love over and over.", back: "You are the reason I believe in forever." },
];

function ReasonCard({ icon, title, text, back, index }: { icon: string; title: string; text: string; back: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Interactive 3D tilt
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const mouseX = useSpring(useTransform(x, [0, 1], [-15, 15]), { stiffness: 150, damping: 20 });
  const mouseY = useSpring(useTransform(y, [0, 1], [15, -15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5); y.set(0.5); setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      style={{ perspective: "1500px", rotateY: mouseX, rotateX: mouseY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      initial={{ opacity: 0, y: 80, scale: 0.85 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          position: "relative", cursor: "pointer", transformStyle: "preserve-3d",
          height: "320px",
          transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0)",
        }}
      >
        {/* Front */}
        <div style={{
          position: "absolute", inset: 0, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(24px)",
          border: "1px solid rgba(255,180,230,0.3)", borderRadius: "32px", padding: "32px",
          textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          backfaceVisibility: "hidden", transformStyle: "preserve-3d",
          boxShadow: hovered ? "0 40px 80px rgba(214,0,110,0.15)" : "0 12px 40px rgba(214,0,110,0.06)",
        }}>
          <motion.div style={{ fontSize: "4rem", marginBottom: "20px", transform: "translateZ(60px)" }} animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}>
            {icon}
          </motion.div>
          <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.5rem", color: "#d6006e", marginBottom: "16px", fontWeight: 700, transform: "translateZ(40px)" }}>{title}</h3>
          <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", color: "#3d0028", lineHeight: "1.8", transform: "translateZ(20px)" }}>{text}</p>
          <p style={{ fontSize: "0.8rem", color: "rgba(214,0,110,0.4)", marginTop: "24px", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", transform: "translateZ(10px)" }}>tap to flip 💝</p>
        </div>
        {/* Back */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: "32px", padding: "32px",
          display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
          backfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(1px)",
          background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", boxShadow: "0 25px 70px rgba(214,0,110,0.3)",
        }}>
          <div style={{ transform: "translateZ(50px)" }}>
            <div style={{ fontSize: "4.5rem", marginBottom: "20px" }}>{icon}</div>
            <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.25rem", color: "rgba(255,230,245,1)", fontStyle: "italic", lineHeight: "1.9" }}>{back}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ReasonsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="reasons" ref={ref} style={{ position: "relative", padding: "120px 0", background: "#fff0f8", overflow: "hidden" }}>
      {/* Background Hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, fontSize: "2rem", opacity: 0.1 }}
          animate={{ y: [0, -30, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 7 + Math.random() * 5, repeat: Infinity }}
        >
          {["💖", "💕", "🌸", "✨"][i % 4]}
        </motion.div>
      ))}

      <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 10 }}>
        <motion.h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "bold", fontStyle: "italic",
            textAlign: "center", marginBottom: "16px",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            textShadow: "0 10px 40px rgba(214,0,110,0.1)"
          }}
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Reasons I Love Anushka
        </motion.h2>
        <motion.p
          style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#d6006e", marginBottom: "80px", fontSize: "1.25rem" }}
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.85 } : {}} transition={{ delay: 0.3 }}
        >
          Each one just the beginning of a lifetime together...
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "40px" }}>
          {reasons.map((r, i) => (
            <ReasonCard key={i} icon={r.icon} title={r.title} text={r.text} back={r.back} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
