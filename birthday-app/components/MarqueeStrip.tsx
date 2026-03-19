"use client";

export default function MarqueeStrip({ reverse = false }: { reverse?: boolean }) {
  const items = reverse
    ? [
        "💗 I Love You More Each Day, Anushka",
        "🌺 Happy Birthday Beautiful",
        "⭐ Anushka, You Are My Star",
        "💕 My Heart Is Yours",
        "🌸 Always & Forever",
        "✨ Anushka, You Are Magic",
      ]
    : [
        "💕 Happy Birthday Anushka",
        "🌸 You Are My Everything",
        "✨ Forever & Always",
        "💖 My Heart Belongs To Anushka",
        "🌹 You Make Life Beautiful",
        "🦋 My Sunshine On Cloudy Days",
      ];

  const doubled = [...items, ...items];

  return (
    <section
      className="relative overflow-hidden py-4"
      style={{ background: "linear-gradient(135deg, #ff4db8, #d6006e, #c2185b)", zIndex: 2 }}
    >
      <div
        className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-serif-custom italic text-white text-base px-10"
            style={{ borderRight: "1px solid rgba(255,255,255,0.25)", letterSpacing: "0.04em", flexShrink: 0 }}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
