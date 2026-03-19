"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CursorSparkle() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    if (window.innerWidth < 768) return;

    const sparkles = ["✦", "✧", "✨", "💕", "★", "•"];
    let lastX = 0, lastY = 0;

    function handleMove(e: MouseEvent) {
      if (Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY) < 25) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.random() > 0.4) return;

      const el = document.createElement("div");
      el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
      const sx = (Math.random() - 0.5) * 50;
      const sy = -(20 + Math.random() * 40);
      el.style.cssText = `
        position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
        pointer-events: none; font-size: ${0.6 + Math.random() * 0.7}rem;
        color: #ff4db8; z-index: 99999; transform: translate(-50%,-50%);
        animation: sparkleAway 0.8s ease-out forwards;
        --sx: ${sx}px; --sy: ${sy}px;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }

    document.addEventListener("mousemove", handleMove);
    return () => document.removeEventListener("mousemove", handleMove);
  }, [mounted]);

  if (!mounted) return null;
  return <div ref={containerRef} />;
}
