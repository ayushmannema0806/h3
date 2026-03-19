"use client";

import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const photos = [
  { src: "/photos/IMG-20251021-WA0007.jpg", caption: "Every moment with you ✨" },
  { src: "/photos/IMG-20251021-WA0016.jpg", caption: "Beautiful you 💕" },
  { src: "/photos/IMG-20251021-WA0019.jpg", caption: "My favorite smile 🌸" },
  { src: "/photos/IMG-20251021-WA0022.jpg", caption: "Brighter than sunshine ☀️" },
  { src: "/photos/IMG-20251021-WA0024.jpg", caption: "My world 🌍" },
  { src: "/photos/IMG-20260219-WA0023.jpg", caption: "Timeless us 💖" },
  { src: "/photos/IMG-20260306-WA0016.jpg", caption: "Always & forever 🌺" },
  { src: "/photos/IMG20240828144706.jpg", caption: "Where it all began 🌹" },
  { src: "/photos/IMG20241201151429_01.jpg", caption: "Pure magic ✨" },
  { src: "/photos/IMG20241201155925.jpg", caption: "Golden moments 💛" },
  { src: "/photos/IMG20250320192718.jpg", caption: "Evening glow 🌅" },
  { src: "/photos/IMG20250320203236.jpg", caption: "Stars align for us ⭐" },
  { src: "/photos/IMG20250524163821.jpg", caption: "Perfect day 🌸" },
  { src: "/photos/IMG20250607083442.jpg", caption: "Morning light 🌤️" },
  { src: "/photos/IMG20250607083449.jpg", caption: "You illuminate my life 💡" },
  { src: "/photos/IMG20250609123015.jpg", caption: "Together always 💞" },
  { src: "/photos/IMG20251127191139.jpg", caption: "My reason to smile 😊" },
  { src: "/photos/Snapchat-1266243885.jpg", caption: "Candid beauty 🦋" },
  { src: "/photos/Snapchat-1320196034.jpg", caption: "Effortlessly beautiful 🦋" },
  { src: "/photos/Snapchat-1441701937.jpg", caption: "Simply stunning 💫" },
  { src: "/photos/Snapchat-1665873609.jpg", caption: "My heart 💝" },
  { src: "/photos/Snapchat-744045304.jpg", caption: "My favorite human 🫶" },
  { src: "/photos/Snapchat-924934983.jpg", caption: "Infinite love 💗" },
];

const emojis = ["💕", "🌸", "✨", "💖", "🌺", "💗", "🌹", "🦋", "⭐"];

function ScrollPhoto({ src, index }: { src: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  // Determine grid layout: first item spans 2 cols, third item spans 2 rows, etc.
  const spanClass = index === 0 ? "col-span-2 aspect-[2/1.2]" :
                    index === 2 ? "row-span-2" :
                    "aspect-square";

  return (
    <motion.div
      ref={ref}
      className={`relative rounded-3xl overflow-hidden cursor-pointer group photo-reveal ${spanClass}`}
      initial={{ opacity: 0, y: 60, scale: 0.85, rotateY: index % 2 === 0 ? -12 : 12 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateY: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformStyle: "preserve-3d",
        transform: hovered
          ? `perspective(800px) rotateY(${(mousePos.x - 0.5) * 10}deg) rotateX(${-(mousePos.y - 0.5) * 10}deg) scale(1.04)`
          : undefined,
        transition: hovered ? "transform 0.2s ease-out" : "transform 0.5s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={src}
        alt="Memory"
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 50vw, 33vw"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-pink-800/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-center pb-5">
        <span className="text-3xl drop-shadow-lg">{emojis[index % emojis.length]}</span>
      </div>

      {/* Shine effect */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(300px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255,255,255,0.2), transparent 50%)`,
          }}
        />
      )}
    </motion.div>
  );
}

export default function GallerySection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [0.85, 1]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % photos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent((idx + photos.length) % photos.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 400 : -400,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? 25 : -25,
    }),
    center: { x: 0, opacity: 1, scale: 1, rotateY: 0 },
    exit: (dir: number) => ({
      x: dir > 0 ? -400 : 400,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? -25 : 25,
    }),
  };

  const touchStartX = useRef(0);

  const gridPhotos = [
    "/photos/IMG20241201151429_01.jpg",
    "/photos/IMG20250320203236.jpg",
    "/photos/IMG20250609123015.jpg",
    "/photos/Snapchat-1665873609.jpg",
    "/photos/Snapchat-744045304.jpg",
    "/photos/IMG20250524163821.jpg",
    "/photos/IMG-20251021-WA0019.jpg",
    "/photos/Snapchat-1441701937.jpg",
    "/photos/IMG20250607083442.jpg",
  ];

  return (
    <section id="gallery" className="relative py-28 md:py-36" style={{ background: "var(--cream)" }} ref={sectionRef}>
      <div className="centered-container">
        <motion.h2
          className="font-display font-bold italic text-center mb-4 gradient-text-pink"
          style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", y: titleY, scale: titleScale }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Our Beautiful Memories 📸
        </motion.h2>
        <motion.p
          className="text-center font-serif italic text-pink-600 mb-16 opacity-85 text-lg"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.85 } : {}}
          transition={{ delay: 0.2 }}
        >
          Every picture holds a piece of my heart
        </motion.p>

        {/* CENTERED POLAROID SLIDESHOW */}
        <motion.div
          className="relative max-w-md mx-auto mb-20 perspective-1500"
          initial={{ opacity: 0, y: 80, rotateX: 12 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ delay: 0.3, duration: 1 }}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
          }}
        >
          <div className="relative overflow-hidden flex justify-center" style={{ minHeight: 450 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center w-full"
                style={{ perspective: "1200px" }}
              >
                <div
                  className="bg-white p-3 pb-12 md:p-4 md:pb-14 max-w-sm w-full mx-auto"
                  style={{
                    borderRadius: "8px",
                    transform: "rotate(-1.5deg)",
                    boxShadow: "0 25px 70px rgba(0,0,0,0.2), 0 0 0 1px rgba(233,30,140,0.08)",
                  }}
                >
                  <div className="relative w-full overflow-hidden rounded-md" style={{ height: 340 }}>
                    <Image
                      src={photos[current].src}
                      alt="Memory"
                      fill
                      className="object-cover"
                      sizes="400px"
                      priority={current < 3}
                    />
                  </div>
                  <p className="font-script text-center text-pink-600 text-xl md:text-2xl pt-3">
                    {photos[current].caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => goTo(current - 1)}
            className="absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-pink-600 font-bold shadow-xl hover:bg-pink-600 hover:text-white transition-all hover:scale-115 cursor-pointer"
          >
            &#10094;
          </button>
          <button
            onClick={() => goTo(current + 1)}
            className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-pink-600 font-bold shadow-xl hover:bg-pink-600 hover:text-white transition-all hover:scale-115 cursor-pointer"
          >
            &#10095;
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6 flex-wrap">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  i === current ? "bg-pink-600 scale-150 shadow-lg" : "bg-pink-200 hover:bg-pink-300"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* PHOTO GRID — centered, rounded corners, 3D hover tilt */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto">
          {gridPhotos.map((src, idx) => (
            <ScrollPhoto key={idx} src={src} index={idx} />
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[10000] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <div className="absolute inset-0" style={{ background: "rgba(20,0,12,0.93)", backdropFilter: "blur(10px)" }} />
            <motion.div
              className="relative z-10"
              initial={{ scale: 0.7, rotateY: 25 }}
              animate={{ scale: 1, rotateY: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={lightbox}
                alt=""
                width={1200}
                height={800}
                className="rounded-3xl object-contain max-h-[85vh] max-w-[90vw]"
                style={{ boxShadow: "0 30px 100px rgba(0,0,0,0.7)" }}
              />
              <button
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 border border-white/30 text-white flex items-center justify-center hover:bg-pink-600/60 transition cursor-pointer text-lg"
                onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
