import Image from "next/image";
import { craftAssets, craftPoints } from "@/lib/v2/assets";

export default function Craft() {
  return (
    <section
      id="craft"
      className="relative w-full bg-black-stone px-6 py-24 dt:px-16 dt:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center dt:gap-6">
        <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
          04 / Craft
        </span>
        <h2 className="font-serif-kr text-4xl leading-[1] font-bold tracking-wide text-warm-ivory uppercase dt:text-6xl">
          Craft
        </h2>
        <p className="font-serif-kr text-xl leading-[1.3] font-medium text-warm-ivory/80 dt:text-2xl">
          불맛이 고기를 완성하는 방식.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-4xl dt:mt-14 dt:max-w-6xl">
        <div className="relative aspect-[3/2] w-full">
          <Image
            src={craftAssets.image}
            alt="화담이 고기를 대하는 방식 — ORIGIN 산지, AGING 숙성, CHARCOAL 참숯"
            fill
            sizes="(min-width: 90rem) 78vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* ORIGIN / AGING / CHARCOAL — 단순 label navigation이 아니라 화담이
          고기를 완성하는 3가지 원칙을 보여주는 editorial 3열. 카드 UI 대신
          번호/영문 타이틀/divider/국문 설명의 타이포그래피 hierarchy만 사용
          하고, 이미지와 같은 max-w-6xl 컨테이너를 공유해 가로 폭을 이미지에
          시각적으로 연결한다. */}
      <div className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-10 dt:mt-14 dt:max-w-6xl dt:grid-cols-3 dt:gap-12">
        {craftPoints.map((point) => (
          <div
            key={point.id}
            className="flex flex-col items-center gap-3 text-center dt:items-start dt:text-left"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif-kr text-lg font-bold text-warm-amber dt:text-xl">
                {point.id}
              </span>
              <span className="font-sans-kr text-xs tracking-[0.25em] text-warm-ivory/80 uppercase dt:text-sm">
                {point.label}
              </span>
            </div>
            <span className="h-px w-8 bg-warm-amber" />
            <p className="font-serif-kr text-lg leading-snug text-warm-ivory/70 dt:text-xl">
              <span className="block">{point.lines[0]}</span>
              <span className="block">{point.lines[1]}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
