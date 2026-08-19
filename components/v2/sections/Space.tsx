import Image from "next/image";
import { spaceItems } from "@/lib/v2/assets";

const [mainDining, , counter] = spaceItems;

/**
 * Space를 두 개의 큰 editorial composition으로 구성한다 — TOP: intro/대형
 * 이미지/캡션의 3-column horizontal composition, BOTTOM: Counter를 caption/
 * image 2-column으로 미러링(TOP과 같은 fr 비율 토큰을 재사용하되 순서를
 * 반전 — 반복 카드처럼 보이지 않게 하면서 같은 grid/spacing system을
 * 공유). 두 공간 모두 동일한 NUMBER/영문명 타이포, amber divider, page
 * margin(px-16), description 타이포를 공유한다.
 */
export default function Space() {
  return (
    <section id="space" className="relative w-full bg-charcoal" aria-label="Space">
      {/* TOP AREA — INTRO / LARGE IMAGE / SPACE INFO, 하나의 horizontal composition */}
      <div className="px-6 py-16 dt:grid dt:grid-cols-[31fr_50fr_19fr] dt:items-stretch dt:gap-8 dt:px-16 dt:py-20">
        {/* Intro — ~31% */}
        <div className="flex flex-col justify-center gap-5 dt:h-full dt:gap-6">
          <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
            05 / Space
          </span>
          <h2 className="font-serif-kr text-4xl leading-[1.2] font-bold text-warm-ivory dt:text-5xl">
            <span className="block">맛있는 순간을</span>
            <span className="block">위한 공간.</span>
          </h2>
          <p className="font-sans-kr text-sm leading-relaxed text-warm-ivory/70 dt:text-base">
            화담이 그리는 두 개의 공간을 소개합니다.
          </p>
        </div>

        {/* Main Dining large visual — ~50%, 원본 비율 그대로 */}
        <div className="mt-10 dt:mt-0">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={mainDining.image}
              alt={`${mainDining.name} — ${mainDining.tag}`}
              fill
              sizes="(min-width: 90rem) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Space info — ~19% */}
        <div className="mt-8 flex flex-col justify-center gap-4 dt:mt-0 dt:h-full">
          <span className="font-serif-kr text-lg font-bold text-warm-ivory dt:text-xl">
            {mainDining.id}
          </span>
          <span className="h-px w-8 bg-warm-amber" />
          <span className="font-sans-kr text-xs tracking-[0.25em] text-smoke uppercase dt:text-sm">
            {mainDining.tag}
          </span>
          <p className="font-sans-kr text-sm leading-relaxed text-warm-ivory/70">
            화담의 첫인상을 담은 넓은 다이닝 공간.
          </p>
        </div>
      </div>

      {/* BOTTOM AREA — Counter 단독. TOP의 caption 컬럼(19fr)/image 컬럼(50fr)
          비율을 그대로 재사용하되 순서를 반전(caption-left/image-right)해서
          TOP과 같은 grid/spacing system을 공유하는 "다른 composition"으로
          보이게 한다 — Private Room이 빠진 자리를 억지로 카드로 채우지 않고,
          같은 px-16/py-20 section padding 안에서 자연스러운 후속 스프레드로
          이어지게 한다. */}
      <div className="bg-charcoal px-6 py-16 dt:px-16 dt:py-20">
        <div className="dt:grid dt:grid-cols-[19fr_50fr] dt:items-center dt:gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-serif-kr text-lg font-bold text-warm-ivory dt:text-xl">
              {counter.id}
            </span>
            <span className="h-px w-8 bg-warm-amber" />
            <span className="font-sans-kr text-xs tracking-[0.25em] text-smoke uppercase dt:text-sm">
              {counter.tag}
            </span>
            <p className="font-sans-kr text-sm leading-relaxed text-warm-ivory/70">
              셰프의 손끝을 가까이서 마주하는 자리.
            </p>
          </div>
          <div className="mt-8 dt:mt-0">
            <div className="relative aspect-[3/2] w-full">
              <Image
                src={counter.image}
                alt={`${counter.name} — ${counter.tag}`}
                fill
                sizes="(min-width: 90rem) 66vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
