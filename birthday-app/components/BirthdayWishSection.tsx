"use client";

import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef, useCallback, useState } from "react";

export default function BirthdayWishSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showCanvas, setShowCanvas] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Interactive 3D tilt
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const mouseX = useSpring(useTransform(x, [0, 1], [-12, 12]), { stiffness: 100, damping: 30 });
  const mouseY = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 100, damping: 30 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardScale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const cardRotateXScroll = useTransform(scrollYProgress, [0, 0.3], [15, 0]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5); y.set(0.5); setHovered(false);
  };

  const launchConfetti = useCallback(() => {
    setShowCanvas(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ff4db8", "#d6006e", "#ff85c8", "#ffb3e0", "#ffffff", "#ff1a6e", "#ffd6ec", "#c2185b", "#f48fb1", "#f5c842", "#ffdd55"];

    interface P { x: number; y: number; r: number; c: string; a: number; vx: number; vy: number; va: number; s: string; o: number; }
    let particles: P[] = [];
    let running = true;

    for (let i = 0; i < 300; i++) {
      setTimeout(() => {
        particles.push({ x: Math.random() * canvas.width, y: -10, r: 4 + Math.random() * 8, c: colors[Math.floor(Math.random() * colors.length)], a: Math.random() * Math.PI * 2, vx: (Math.random() - 0.5) * 8, vy: 2 + Math.random() * 8, va: (Math.random() - 0.5) * 0.2, s: Math.random() > 0.4 ? "c" : "r", o: 1 });
      }, i * 6);
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.a += p.va;
        if (p.y > canvas.height - 40) p.o -= 0.015;
        ctx.save(); ctx.globalAlpha = Math.max(p.o, 0); ctx.fillStyle = p.c;
        ctx.translate(p.x, p.y); ctx.rotate(p.a);
        if (p.s === "c") { ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); }
        ctx.restore();
      });
      particles = particles.filter(p => p.o > 0);
      if (particles.length > 0 || running) requestAnimationFrame(animate);
      else setShowCanvas(false);
    }
    animate();
    setTimeout(() => { running = false; }, 3500);
  }, []);

  return (
    <section
      id="wish"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{
        position: "relative", padding: "140px 0", overflow: "hidden", textAlign: "center",
        background: "linear-gradient(160deg, #1a0010 0%, #3d0030 35%, #750050 70%, #b5006e 100%)",
        perspective: "2000px"
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 50%, rgba(255,100,200,0.2) 0%, transparent 60%), radial-gradient(circle at 70% 30%, rgba(255,75,184,0.15) 0%, transparent 50%)" }} />

      {/* Floating 3D hearts Scattered */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, fontSize: `${2 + Math.random() * 3}rem`, opacity: 0.15 }}
          animate={{ y: [0, -40, 0], x: [0, Math.random() * 20, 0], rotate: [0, 360, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 6 + Math.random() * 4, repeat: Infinity }}
        >
          {["💖", "💕", "🌸", "✨", "💗"][i % 5]}
        </motion.div>
      ))}

      <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 10 }}>
        <motion.div
          style={{
            background: "rgba(255,255,255,0.06)", backdropFilter: "blur(32px)", border: "1px solid rgba(255,180,230,0.25)",
            borderRadius: "48px", padding: "80px 48px",
            transformStyle: "preserve-3d",
            rotateX: hovered ? mouseY : cardRotateXScroll, rotateY: mouseX, scale: cardScale,
            boxShadow: hovered ? "0 60px 120px rgba(0,0,0,0.5), 0 0 60px rgba(214,0,110,0.4)" : "0 30px 80px rgba(0,0,0,0.4)",
            transition: "box-shadow 0.5s ease-out"
          }}
          initial={{ opacity: 0, y: 100, rotateX: 20 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", fontSize: "2.5rem", marginBottom: "32px", animation: "candleFlicker 2s ease-in-out infinite", transform: "translateZ(80px)" }}>🕯️🕯️🕯️</div>
          
          <motion.div 
            style={{ fontSize: "7rem", marginBottom: "40px", animation: "cakeBounce 2.5s ease-in-out infinite", transform: "translateZ(120px)" }}
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
          >
            🎂
          </motion.div>

          <motion.h2
            style={{ fontFamily: "'Great Vibes', cursive", color: "white", marginBottom: "16px", fontSize: "clamp(3.5rem, 10vw, 6.5rem)", lineHeight: 1.1, textShadow: "0 10px 50px rgba(255,100,200,0.7)", transform: "translateZ(150px)" }}
            className="text-glow"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
          >
            Happy Birthday
          </motion.h2>

          <motion.p 
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "bold", fontStyle: "italic", color: "rgba(255,180,230,1)", fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "48px", transform: "translateZ(100px)", textShadow: "0 5px 20px rgba(0,0,0,0.5)" }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
          >
            Anushka 💕
          </motion.p>

          <motion.p
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "rgba(255,255,255,0.95)", marginBottom: "40px", lineHeight: "1.9", fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)", maxWidth: "550px", margin: "0 auto 48px auto", transform: "translateZ(60px)" }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}
          >
            Anushka, may your day be as magical as you are. May every wish you make come true. And may you always know how deeply, completely, and endlessly you are loved.
          </motion.p>

          <motion.p 
            style={{ fontFamily: "'Great Vibes', cursive", color: "rgba(255,180,230,0.9)", fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "64px", transform: "translateZ(110px)" }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 1.1 }}
          >
            With all my love, forever 💗
          </motion.p>

          <motion.button
            style={{
              padding: "24px 60px", borderRadius: "9999px", color: "white", fontFamily: "'Lato', sans-serif",
              fontSize: "1.2rem", fontWeight: "bold", letterSpacing: "0.2em", cursor: "pointer", border: "none",
              background: "linear-gradient(135deg, #ff4db8, #d6006e)", boxShadow: "0 15px 50px rgba(214,0,110,0.6)",
              transform: "translateZ(200px)"
            }}
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.3 }}
            whileHover={{ scale: 1.15, y: -6, boxShadow: "0 25px 70px rgba(214,0,110,0.8)" }}
            whileTap={{ scale: 0.95 }}
            onClick={launchConfetti}
          >
            🎊 Celebrate! 🎊
          </motion.button>
        </motion.div>
      </div>

      <canvas ref={canvasRef} id="confetti-canvas" style={{ display: showCanvas ? "block" : "none" }} />
    </section>
  );
}
