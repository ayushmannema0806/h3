"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

export default function LoveLetterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isFlipped, setIsFlipped] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -30]);
  const rotateX = useTransform(scrollYProgress, [0, 0.3, 1], [10, 0, -3]);

  return (
    <section id="letter" style={{ position: "relative", padding: "112px 0", background: "#fff9fc" }}>
      {/* Floating hearts */}
      <motion.div style={{ position: "absolute", top: "10%", left: "5%", fontSize: "2.5rem", opacity: 0.12 }} animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity }}>💖</motion.div>
      <motion.div style={{ position: "absolute", top: "25%", right: "8%", fontSize: "2rem", opacity: 0.1 }} animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}>💕</motion.div>
      <motion.div style={{ position: "absolute", bottom: "15%", left: "10%", fontSize: "2rem", opacity: 0.08 }} animate={{ y: [0, -25, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }}>🌸</motion.div>
      <motion.div style={{ position: "absolute", bottom: "20%", right: "5%", fontSize: "2.5rem", opacity: 0.1 }} animate={{ y: [0, -18, 0], scale: [1, 1.1, 1] }} transition={{ duration: 5.5, repeat: Infinity, delay: 0.5 }}>✨</motion.div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: "0 24px" }} ref={ref}>
        <motion.div style={{ perspective: "1500px", width: "100%", maxWidth: "720px" }}>
          <motion.div style={{ y, rotateX }}>
            <motion.div
              onClick={() => setIsFlipped(!isFlipped)}
              style={{
                position: "relative", cursor: "pointer", transformStyle: "preserve-3d",
                transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
              initial={{ opacity: 0, y: 80, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Front */}
              <div style={{
                background: "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,180,230,0.2)", borderRadius: "24px",
                padding: "40px 48px",
                backfaceVisibility: "hidden",
                boxShadow: "0 30px 80px rgba(214,0,110,0.12)",
              }}>
                <div style={{ position: "absolute", top: "20px", left: "24px", color: "rgba(255,180,230,0.5)", fontSize: "1.1rem" }}>✦</div>
                <div style={{ position: "absolute", top: "20px", right: "24px", color: "rgba(255,180,230,0.5)", fontSize: "1.1rem" }}>✦</div>
                <div style={{ position: "absolute", bottom: "20px", left: "24px", color: "rgba(255,180,230,0.5)", fontSize: "1.1rem" }}>✦</div>
                <div style={{ position: "absolute", bottom: "20px", right: "24px", color: "rgba(255,180,230,0.5)", fontSize: "1.1rem" }}>✦</div>

                <motion.p style={{ fontFamily: "'Great Vibes', cursive", textAlign: "center", color: "rgba(214,0,110,0.5)", fontSize: "clamp(1.4rem, 3vw, 1.8rem)", marginBottom: "16px" }} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
                  A Letter For Anushka
                </motion.p>

                <motion.h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "bold", fontStyle: "italic", textAlign: "center", marginBottom: "40px", fontSize: "clamp(2rem, 5vw, 3rem)", background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
                  To You, My Everything
                </motion.h2>

                <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", textAlign: "center", fontSize: "clamp(1rem, 2vw, 1.2rem)", lineHeight: "2", color: "#2d0020" }}>
                  {[
                    "Dear Anushka, every day I wake up grateful that the universe brought you into my life. You are the reason my mornings feel brighter, my laughter feels fuller, and my heart feels whole.",
                    "On this special day, I want you to know — you are extraordinary. Your smile is the most beautiful thing I have ever seen, and your heart is the warmest place I have ever been.",
                    "I love you not just for who you are, but for who I become when I'm with you. You make everything — every ordinary moment — feel like magic.",
                    "Anushka, may this birthday bring you all the joy, love, and magic you so deserve. I promise to love you more with every single day.",
                  ].map((text, i) => (
                    <motion.p key={i} style={{ marginBottom: "24px" }} initial={{ opacity: 0, y: 25 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 + i * 0.2 }}>
                      {text}
                    </motion.p>
                  ))}
                  <motion.p style={{ fontFamily: "'Great Vibes', cursive", color: "#d6006e", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", marginTop: "40px" }} initial={{ opacity: 0, scale: 0.7 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.5, duration: 0.8 }}>
                    Forever yours, with all my love 💗
                  </motion.p>
                </div>
                <p style={{ textAlign: "center", fontSize: "0.75rem", color: "rgba(214,0,110,0.35)", marginTop: "32px", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}>✨ Click to flip the card ✨</p>
              </div>

              {/* Back */}
              <div style={{
                borderRadius: "24px", padding: "40px 48px",
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
                backfaceVisibility: "hidden", transform: "rotateY(180deg)",
                background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", boxShadow: "0 30px 80px rgba(214,0,110,0.35)",
              }}>
                <div>
                  <div style={{ fontSize: "5rem", marginBottom: "24px" }}>💝</div>
                  <p style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "white", marginBottom: "20px" }}>Anushka, you are loved</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.2rem", color: "rgba(255,230,245,0.95)", fontStyle: "italic", lineHeight: "2" }}>
                    more than words could ever say,<br />
                    more than actions could ever show,<br />
                    more than my heart could ever hold.
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "rgba(255,200,230,0.6)", marginTop: "40px", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}>✨ Click to flip back ✨</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
