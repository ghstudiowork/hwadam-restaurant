import Image from "next/image";
import { menuItems } from "@/lib/v2/assets";

const [sirloin, snowflake, galbi] = menuItems;

/**
 * 세 메뉴 모두 동일한 12-col grid(identity 4 / spec 2 / visual 6)와
 * 동일한 typography를 공유한다. 차이는 tone(dark/ivory), 이미지 crop의
 * object-position, 01의 약간 더 넉넉한 세로 여백(emphasis)뿐이다 —
 * 레이아웃 시스템 자체는 셋이 동일하다.
 */
const scenes = [
  { item: sirloin, tone: "dark" as const, position: "45% 60%", emphasis: true },
  { item: snowflake, tone: "ivory" as const, position: "56% 48%", emphasis: false },
  { item: galbi, tone: "dark" as const, position: "50% 55%", emphasis: false },
];

export default function Signature() {
  return (
    <section
      id="signature"
      className="relative w-full bg-charcoal"
      aria-label="Signature Menu"
    >
      <div className="px-6 pt-24 pb-4 dt:px-16 dt:pt-32 dt:pb-8">
        <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
          03 / Signature
        </span>
      </div>

      {scenes.map(({ item, tone, position, emphasis }) => {
        const isIvory = tone === "ivory";

        return (
          <div
            key={item.id}
            className={`px-6 py-16 dt:px-16 ${emphasis ? "dt:py-28" : "dt:py-20"} ${
              isIvory ? "bg-warm-ivory text-charcoal" : "bg-charcoal"
            }`}
          >
            <div className="dt:grid dt:grid-cols-12 dt:items-center dt:gap-8">
              {/* Identity — ~30% */}
              <div className="flex flex-col gap-5 dt:col-span-4">
                <span className="font-serif-kr text-hanwoo text-5xl font-bold dt:text-6xl">
                  {item.id}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3
                    className={`font-serif-kr text-3xl font-bold dt:text-4xl ${
                      isIvory ? "text-charcoal" : "text-warm-ivory"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <span
                    className={`font-sans-kr text-xs tracking-[0.2em] uppercase dt:text-sm ${
                      isIvory ? "text-dark-walnut/70" : "text-smoke"
                    }`}
                  >
                    {item.nameEn}
                  </span>
                </div>
                <span className="h-px w-10 bg-warm-amber" />
                <p
                  className={`font-sans-kr text-sm leading-relaxed dt:text-base ${
                    isIvory ? "text-charcoal/70" : "text-warm-ivory/70"
                  }`}
                >
                  {item.description}
                </p>
              </div>

              {/* Spec — ~15-20% */}
              <div className="mt-8 flex flex-row gap-8 dt:col-span-2 dt:col-start-5 dt:mt-0 dt:flex-col dt:gap-6">
                {item.spec.map((row) => (
                  <div key={row.label} className="flex flex-col gap-1">
                    <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
                      {row.label}
                    </span>
                    <span
                      className={`font-sans-kr text-sm tracking-[0.03em] dt:text-base ${
                        isIvory ? "text-charcoal/90" : "text-warm-ivory/90"
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Food visual — ~50-55% */}
              <div className="mt-10 dt:col-span-6 dt:col-start-7 dt:mt-0">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.image}
                    alt={`${item.name} — ${item.nameEn}`}
                    fill
                    sizes="(min-width: 90rem) 46vw, 100vw"
                    style={{ objectPosition: position }}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
