"use client";

import { useEffect, useRef, useState } from "react";

export default function FloatingElements() {
  const heartsRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const hContainer = heartsRef.current;
    const pContainer = petalsRef.current;
    if (!hContainer || !pContainer) return;

    const hearts = ["💕", "💗", "💖", "💓", "♥", "💝", "🌸", "💞"];
    const petalColors = [
      "#ffb3d9", "#ff85c2", "#ff6db8", "#ffd6ec",
      "#ffe0f0", "#ff99cc", "#ffc2e0", "#ffaad5",
    ];

    function createHeart() {
      if (!hContainer) return;
      const el = document.createElement("span");
      el.style.cssText = `
        position: absolute; bottom: -60px; pointer-events: none; opacity: 0;
        left: ${Math.random() * 100}%;
        font-size: ${0.7 + Math.random() * 1.2}rem;
        animation: floatUp ${8 + Math.random() * 12}s linear ${Math.random() * 3}s 1 forwards;
        --drift: ${(Math.random() - 0.5) * 120}px;
        --rot: ${(Math.random() - 0.5) * 120}deg;
        filter: drop-shadow(0 2px 8px rgba(233,30,140,0.35));
      `;
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      hContainer.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    }

    function createPetal() {
      if (!pContainer) return;
      const el = document.createElement("div");
      const size = 8 + Math.random() * 12;
      el.style.cssText = `
        position: absolute; top: -30px; pointer-events: none; opacity: 0;
        left: ${Math.random() * 110 - 5}%;
        width: ${size}px; height: ${size}px;
        background: ${petalColors[Math.floor(Math.random() * petalColors.length)]};
        border-radius: ${Math.random() > 0.5 ? "50% 0 50% 0" : "0 50% 0 50%"};
        animation: petalFall ${10 + Math.random() * 15}s linear ${Math.random() * 6}s 1 forwards;
        --sway: ${(Math.random() - 0.5) * 200}px;
      `;
      pContainer.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    }

    // Initial burst
    for (let i = 0; i < 18; i++) setTimeout(createHeart, i * 200);
    for (let i = 0; i < 12; i++) setTimeout(createPetal, i * 300);

    const hInterval = setInterval(createHeart, 1000);
    const pInterval = setInterval(createPetal, 1500);

    return () => {
      clearInterval(hInterval);
      clearInterval(pInterval);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      <div
        ref={heartsRef}
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 1 }}
      />
      <div
        ref={petalsRef}
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 1 }}
      />
    </>
  );
}
