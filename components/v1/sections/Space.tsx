"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { spaceItems } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN_CLIP = "inset(0% 50% 0% 50%)";
const REVEALED_CLIP = "inset(0% 0% 0% 0%)";

export default function Space() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageScaleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 90rem)",
        },
        (context) => {
          const { reduced, desktop } = context.conditions as {
            reduced: boolean;
            desktop: boolean;
          };

          const textLineGroups = textRefs.current.map((el) =>
            el
              ? Array.from(el.querySelectorAll<HTMLElement>(".space-text-line"))
              : [],
          );

          if (reduced) {
            imageWrapRefs.current.forEach((el) =>
              gsap.set(el, { clipPath: REVEALED_CLIP }),
            );
            textLineGroups.forEach((lines) => gsap.set(lines, { yPercent: 0 }));
            return;
          }

          // 첫 번째 공간의 텍스트는 섹션 진입 시 한 번만 reveal
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
            onEnter: () => {
              gsap.to(textLineGroups[0], {
                yPercent: 0,
                stagger: 0.1,
                duration: 0.9,
                ease: "power3.out",
              });
            },
          });

          textLineGroups.forEach((lines) => gsap.set(lines, { yPercent: 110 }));

          const stepCount = spaceItems.length - 1;

          if (desktop) {
            // Desktop: Calm/Cinematic — 공간 사진을 여유 있게 보여준 뒤
            // 넘어가는 느긋한 리듬. 첫 이미지도 확대 없이 원본 구도 그대로.
            imageScaleRefs.current.forEach((el, idx) =>
              gsap.set(el, { scale: idx === 0 ? 1 : 1.03 }),
            );

            const HOLD = 1.0;
            const TRANS = 0.5;
            const CYCLE = HOLD + TRANS;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: `+=${(stepCount * CYCLE + HOLD) * 100}%`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
              },
            });

            for (let k = 0; k < stepCount; k++) {
              const holdEnd = k * CYCLE + HOLD;

              tl.to(
                textLineGroups[k],
                { yPercent: -60, opacity: 0, stagger: 0.03, ease: "none" },
                holdEnd,
              )
                .to(
                  imageScaleRefs.current[k],
                  { x: "-2%", scale: 0.99, ease: "none" },
                  holdEnd,
                )
                .to(
                  imageWrapRefs.current[k + 1],
                  { clipPath: REVEALED_CLIP, ease: "none" },
                  holdEnd + 0.07,
                )
                .to(
                  imageScaleRefs.current[k + 1],
                  { scale: 1, ease: "none" },
                  holdEnd + 0.07,
                )
                .to(
                  textLineGroups[k + 1],
                  { yPercent: 0, stagger: 0.08, ease: "none" },
                  holdEnd + 0.28,
                );
            }

            // 마지막 공간(카운터석)도 동일한 HOLD만큼 정지 상태 유지
            tl.to({}, { duration: HOLD });

            return;
          }

          // Mobile/Tablet: 기존 승인된 동작 유지
          imageScaleRefs.current.forEach((el) => gsap.set(el, { scale: 1.08 }));

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: `+=${stepCount * 100}%`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });

          const STEP = 1;
          for (let k = 0; k < stepCount; k++) {
            const base = k * STEP;

            tl.to(
              textLineGroups[k],
              { yPercent: -60, opacity: 0, stagger: 0.04, ease: "none" },
              base,
            )
              .to(
                imageScaleRefs.current[k],
                { x: "-4%", scale: 0.97, ease: "none" },
                base,
              )
              .to(
                imageWrapRefs.current[k + 1],
                { clipPath: REVEALED_CLIP, ease: "none" },
                base + 0.05,
              )
              .to(
                imageScaleRefs.current[k + 1],
                { scale: 1, ease: "none" },
                base + 0.05,
              )
              .to(
                textLineGroups[k + 1],
                { yPercent: 0, stagger: 0.1, ease: "none" },
                base + 0.65,
              );
          }
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-charcoal"
    >
      {spaceItems.map((item, i) => {
        // 이미지별 원본 구도가 달라 Desktop object-position을 개별 지정한다.
        // 01 메인 다이닝: 봉헌 트리 + 천장을 함께 보여주는 중상단 앵커
        // 02 프라이빗 룸: 좌우 대칭 구도라 거의 정중앙
        // 03 카운터석: 좌우로 넓게 퍼진 좌석 전체가 보이도록 과도한 크롭 방지
        const desktopObjectPosition =
          item.id === "01"
            ? "dt:object-[50%_42%]"
            : item.id === "02"
              ? "dt:object-[50%_48%]"
              : "dt:object-[50%_44%]";

        return (
          <div
            key={item.id}
            ref={(el) => {
              imageWrapRefs.current[i] = el;
            }}
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: i === 0 ? REVEALED_CLIP : HIDDEN_CLIP,
              zIndex: i + 1,
            }}
          >
            <div
              ref={(el) => {
                imageScaleRefs.current[i] = el;
              }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={item.image}
                alt={`${item.name} — ${item.tag}`}
                fill
                sizes="100vw"
                priority={i === 0}
                className={`object-cover ${desktopObjectPosition}`}
              />
            </div>

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(11,10,8,0.6) 0%, rgba(11,10,8,0.08) 34%, rgba(11,10,8,0.05) 62%, rgba(11,10,8,0.45) 100%)",
              }}
            />

            <div
              ref={(el) => {
                textRefs.current[i] = el;
              }}
              className="absolute inset-x-0 top-0 z-10 flex flex-col gap-3 px-7 pt-28 md:px-14 md:pt-36 dt:gap-4 dt:px-20 dt:pt-44"
            >
              <span className="space-text-line block overflow-hidden">
                <span className="font-sans-kr text-warm-amber block text-xs tracking-[0.3em] uppercase md:text-sm dt:text-base dt:tracking-[0.35em]">
                  {item.id} / {String(spaceItems.length).padStart(2, "0")}
                </span>
              </span>
              <span className="space-text-line block overflow-hidden">
                <span className="font-serif-kr block text-4xl leading-[1.1] font-bold text-warm-ivory md:text-6xl dt:text-[7rem] dt:leading-[1.02]">
                  {item.name}
                </span>
              </span>
              <span className="space-text-line block overflow-hidden">
                <span className="font-sans-kr text-smoke block text-[11px] tracking-[0.25em] uppercase md:text-sm dt:text-base dt:tracking-[0.3em]">
                  {item.tag}
                </span>
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
