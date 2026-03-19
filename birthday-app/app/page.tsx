"use client";

import dynamic from "next/dynamic";

const FloatingElements = dynamic(() => import("@/components/FloatingElements"), { ssr: false });
const CursorSparkle = dynamic(() => import("@/components/CursorSparkle"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const LoveLetterSection = dynamic(() => import("@/components/LoveLetterSection"), { ssr: false });
const QuotesSection = dynamic(() => import("@/components/QuotesSection"), { ssr: false });
const PhotoScrollSection = dynamic(() => import("@/components/PhotoScrollSection"), { ssr: false });
const VideoSection = dynamic(() => import("@/components/VideoSection"), { ssr: false });
const ReasonsSection = dynamic(() => import("@/components/ReasonsSection"), { ssr: false });
const BirthdayWishSection = dynamic(() => import("@/components/BirthdayWishSection"), { ssr: false });
const MarqueeStrip = dynamic(() => import("@/components/MarqueeStrip"), { ssr: false });

export default function Home() {
  return (
    <main className="relative overflow-x-hidden w-full">
      <FloatingElements />
      <CursorSparkle />

      <HeroSection />
      <LoveLetterSection />
      <MarqueeStrip />
      <PhotoScrollSection />
      <QuotesSection />
      <MarqueeStrip reverse />
      <VideoSection />
      <ReasonsSection />
      <BirthdayWishSection />
    </main>
  );
}
