import Hero from "@/components/v2/sections/Hero";
import BrandStory from "@/components/v2/sections/BrandStory";
import Signature from "@/components/v2/sections/Signature";
import Craft from "@/components/v2/sections/Craft";
import Space from "@/components/v2/sections/Space";
import Reservation from "@/components/v2/sections/Reservation";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-charcoal">
      {/* 01 HERO */}
      <Hero />
      {/* 02 BRAND STORY */}
      <BrandStory />
      {/* 03 SIGNATURE */}
      <Signature />
      {/* 04 CRAFT */}
      <Craft />
      {/* 05 SPACE */}
      <Space />
      {/* 06 RESERVATION (+ Footer) */}
      <Reservation />
    </main>
  );
}
