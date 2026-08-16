import Hero from "@/components/v1/sections/Hero";
import BrandStory from "@/components/v1/sections/BrandStory";
import SignatureMenu from "@/components/v1/sections/SignatureMenu";
import Craft from "@/components/v1/sections/Craft";
import FireVisualBreak from "@/components/v1/sections/FireVisualBreak";
import Space from "@/components/v1/sections/Space";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-charcoal">
      {/* 01 HERO */}
      <Hero />
      {/* 02 BRAND STORY */}
      <BrandStory />
      {/* 03 SIGNATURE */}
      <SignatureMenu />
      {/* 04 CRAFT */}
      <Craft />
      {/* 05 FIRE VISUAL */}
      <FireVisualBreak />
      {/* 06 SPACE */}
      <Space />

      {/* Phase 4에서 Menu(정보형)/Reservation/Location/Footer로 교체될 임시 자리 */}
      <section className="flex h-[100svh] items-center justify-center bg-black-stone">
        <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-ivory/40 uppercase">
          Menu / Reservation / Location / Footer — Phase 4
        </span>
      </section>
    </main>
  );
}
