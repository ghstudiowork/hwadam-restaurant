import Image from "next/image";
import { brandStoryAssets } from "@/lib/v2/assets";

export default function BrandStory() {
  return (
    <section
      id="brand-story"
      className="relative w-full bg-charcoal px-6 py-24 dt:px-16 dt:py-[7.5rem]"
    >
      <div className="dt:grid dt:grid-cols-12 dt:items-center dt:gap-6">
        <div className="flex flex-col gap-8 dt:col-span-4 dt:col-start-2">
          <div className="flex flex-col gap-3">
            <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
              02 / Brand Story
            </span>
            <span className="h-px w-10 bg-warm-ivory/20" />
          </div>
          <p className="font-serif-kr text-3xl leading-[1.4] font-bold text-warm-ivory dt:text-[3.5rem] dt:leading-[1.28]">
            <span className="block">좋은 고기는</span>
            <span className="block">불을 만나는 순간</span>
            <span className="block">완성됩니다.</span>
          </p>
        </div>

        <div className="mt-12 dt:col-span-7 dt:col-start-6 dt:mt-0">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={brandStoryAssets.image}
              alt="집게로 숯불 위 고기를 굽는 화담"
              fill
              sizes="(min-width: 90rem) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
