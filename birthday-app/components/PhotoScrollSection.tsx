"use client";

import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const photoQuotes = [
  { src: "/photos/IMG-20251021-WA0007.jpg", quote: "With you, every moment becomes a memory I want to keep forever", landscape: false },
  { src: "/photos/IMG-20251021-WA0016.jpg", quote: "Anushka, you make the ordinary feel extraordinary", landscape: false },
  { src: "/photos/IMG-20251021-WA0019.jpg", quote: "My favorite smile in the entire universe 🌸", landscape: false },
  { src: "/photos/IMG-20251021-WA0022.jpg", quote: "You're the dream I never want to wake up from", landscape: false },
  { src: "/photos/IMG-20251021-WA0024.jpg", quote: "Every love story is beautiful, but ours is my favorite", landscape: false },
  { src: "/photos/IMG-20260219-WA0023.jpg", quote: "Anushka, you are the reason I believe in forever", landscape: false },
  { src: "/photos/IMG-20260306-WA0016.jpg", quote: "In your eyes I found my home", landscape: false },
  { src: "/photos/IMG20240828144706.jpg", quote: "Where it all began — and I've been falling for you ever since", landscape: true },
  { src: "/photos/IMG20241201151429_01.jpg", quote: "Pure magic happens whenever you are near", landscape: true },
  { src: "/photos/IMG20241201155925.jpg", quote: "With you, life feels like a beautiful dream", landscape: true },
  { src: "/photos/IMG20250320192718.jpg", quote: "Anushka, every sunset is more beautiful because I share it with you", landscape: true },
  { src: "/photos/IMG20250320203236.jpg", quote: "Stars shine brighter when I'm looking at them with you", landscape: true },
  { src: "/photos/IMG20250524163821.jpg", quote: "You are my sunshine on the cloudiest days", landscape: true },
  { src: "/photos/IMG20250607083442.jpg", quote: "Every morning feels brighter because of you, Anushka", landscape: true },
  { src: "/photos/IMG20250607083449.jpg", quote: "You illuminate every corner of my life 💡", landscape: true },
  { src: "/photos/IMG20250609123015.jpg", quote: "Together is my favorite place to be", landscape: true },
  { src: "/photos/IMG20251127191139.jpg", quote: "My reason to smile, today and always", landscape: false },
  { src: "/photos/Snapchat-1266243885.jpg", quote: "Beautiful in every way — inside and out 🦋", landscape: false },
  { src: "/photos/Snapchat-1320196034.jpg", quote: "Effortlessly the most gorgeous person I know", landscape: false },
  { src: "/photos/Snapchat-1441701937.jpg", quote: "Anushka, you take my breath away every single time 💫", landscape: false },
  { src: "/photos/Snapchat-1665873609.jpg", quote: "My heart beats for you and only you 💝", landscape: false },
  { src: "/photos/Snapchat-744045304.jpg", quote: "My favorite human in the entire world 🫶", landscape: false },
  { src: "/photos/Snapchat-924934983.jpg", quote: "I loved you yesterday, I love you today, I'll love you forever 💗", landscape: false, rotate: -90 },
];

function PhotoCard({ src, quote, landscape, rotate, index }: { src: string; quote: string; landscape: boolean; rotate?: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12%" });
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.65, 1]);
  const rotateYScroll = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -25 : 25, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1]);
  const yScroll = useTransform(scrollYProgress, [0, 1], [150, 0]);

  // Spring animations for interactive 3D
  const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 30); // Rotate up to 30deg
    mouseY.set(y * -30);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={ref}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        perspective: "1500px",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
    >
      {/* Quote above photo */}
      <motion.p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", textAlign: "center",
          fontSize: "clamp(1.2rem, 3vw, 1.8rem)", marginBottom: "40px", maxWidth: "600px", lineHeight: "1.8",
          color: "#5a0040", opacity,
          transform: hovered ? "translateZ(50px)" : "translateZ(0)",
          transition: "transform 0.4s ease-out"
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
      >
        &ldquo;{quote}&rdquo;
      </motion.p>

      {/* Photo — centered, rounded, 3D interactive */}
      <motion.div
        style={{ 
          scale, rotateY: hovered ? mouseX : rotateYScroll, rotateX: mouseY, opacity, y: yScroll,
          zIndex: hovered ? 50 : 1,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          style={{
            position: "relative", overflow: "hidden", borderRadius: "32px",
            width: landscape ? "min(90vw, 600px)" : "min(85vw, 420px)",
            height: landscape ? "min(65vw, 420px)" : "min(120vw, 580px)",
            boxShadow: hovered 
              ? "0 50px 100px rgba(214,0,110,0.3), 0 0 40px rgba(255,180,230,0.4)" 
              : "0 30px 80px rgba(214,0,110,0.15), 0 0 0 3px rgba(255,180,230,0.2)",
            transition: "all 0.5s ease-out",
            transform: hovered ? "translateZ(80px)" : "translateZ(0)",
          }}
        >
          <div style={{ 
            position: "relative", width: "100%", height: "100%",
            transform: rotate ? `rotate(${rotate}deg) scale(1.6)` : "scale(1.05)",
            transition: "transform 0.5s ease-in-out"
          }}>
            <Image src={src} alt="Memory" fill className="object-cover" sizes="600px" loading="lazy" />
          </div>
          {/* Shine effect */}
          {hovered && (
            <motion.div
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)",
                pointerEvents: "none", zIndex: 10
              }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            />
          )}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to top, rgba(100,0,50,0.3), transparent)", zIndex: 2 }} />
        </div>
      </motion.div>

      {/* Animated 3D Floating Hearts under photo */}
      <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
        {[1, 2, 3].map(i => (
          <motion.div
            key={i}
            animate={{ y: [0, -15, 0], rotate: [0, 360, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontSize: "1.5rem", opacity: 0.6 }}
          >
            {["💖", "💕", "🌸"][i-1]}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function PhotoScrollSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="gallery" ref={sectionRef} style={{ position: "relative", padding: "100px 0", background: "#fff9fc", overflow: "hidden" }}>
      {/* Scroll Background Parallax Hearts */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute", top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
            fontSize: `${1 + Math.random() * 2}rem`, opacity: 0.1, zIndex: 0
          }}
          animate={{ y: [0, -40, 0], x: [0, Math.random() * 20, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
        >
          {["💖", "💕", "🌸", "✨"][i % 4]}
        </motion.div>
      ))}

      <div style={{ width: "100%", textAlign: "center", padding: "0 24px", marginBottom: "60px", position: "relative", zIndex: 10 }}>
        <motion.h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "bold", fontStyle: "italic",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            textShadow: "0 10px 30px rgba(214,0,110,0.1)"
          }}
          initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: 30 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Our Beautiful Memories 📸
        </motion.h2>
        <motion.p
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#d6006e", marginTop: "16px", fontSize: "1.3rem" }}
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.85 } : {}} transition={{ delay: 0.4 }}
        >
          Every picture holds a piece of my heart, Anushka
        </motion.p>
      </div>

      {photoQuotes.map((item, idx) => (
        <PhotoCard key={idx} src={item.src} quote={item.quote} landscape={item.landscape} rotate={item.rotate} index={idx} />
      ))}
    </section>
  );
}
