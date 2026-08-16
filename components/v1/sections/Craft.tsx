"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { craftAssets, craftPoints } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger);

export default function Craft() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const headingLines = headingRef.current
        ? Array.from(
            headingRef.current.querySelectorAll<HTMLElement>(
              ".craft-heading-line",
            ),
          )
        : [];
      const listLines = listRef.current
        ? Array.from(
            listRef.current.querySelectorAll<HTMLElement>(".craft-list-line"),
          )
        : [];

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

          if (reduced) {
            gsap.set(headingLines, { yPercent: 0 });
            gsap.set(listLines, { yPercent: 0 });
            return;
          }

          gsap.set(headingLines, { yPercent: 110 });
          gsap.set(listLines, { yPercent: 110 });

          // Desktop 섹션은 이미지와 동일한 3:2 비율(aspect-[3/2])이라
          // 별도의 확대/패럴랙스 없이 트립틱 구도를 그대로 보여준다.
          if (desktop) {
            gsap.set(imageWrapRef.current, { scale: 1 });
          } else {
            gsap.set(imageWrapRef.current, { scale: 1.06 });

            gsap.to(imageWrapRef.current, {
              yPercent: 6,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
            onEnter: () => {
              gsap.to(headingLines, {
                yPercent: 0,
                stagger: 0.1,
                duration: 0.9,
                ease: "power3.out",
              });
              gsap.to(listLines, {
                yPercent: 0,
                stagger: 0.06,
                duration: 0.8,
                ease: "power3.out",
                delay: 0.25,
              });
            },
          });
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
      className="relative h-[100svh] w-full overflow-hidden bg-black-stone dt:h-auto dt:aspect-[3/2]"
    >
      {/*
        화담 전용 최종 비주얼(클린 에셋) — ORIGIN·AGING·CHARCOAL을 하나의
        가로 트립틱 장면으로 응축한 이미지. 이미지 안에는 더 이상 텍스트가
        없으므로 Desktop/Mobile 모두 craftPoints를 라이브 타이포그래피로
        보여준다. Desktop(1440px+)에서는 섹션을 이미지와 같은 3:2 비율로
        맞춰 크롭 없이 전체 노출하고, 카피는 "CRAFT / 화담이 고기를 대하는
        방식 / 01 ORIGIN·02 AGING·03 CHARCOAL" 수준으로 압축한다.
        Mobile/Tablet에서는 기존과 동일하게 CHARCOAL 쪽으로 세로 크롭하고
        각 항목의 tagline/description까지 전체 노출한다.
      */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={craftAssets.image}
          alt="화담이 고기를 대하는 방식 — ORIGIN 산지, AGING 숙성, CHARCOAL 참숯을 하나의 장면으로 담은 크래프트 신"
          fill
          sizes="100vw"
          className="object-cover object-[92%_52%] dt:object-center"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,10,8,0.55) 0%, rgba(11,10,8,0.15) 40%, rgba(11,10,8,0.3) 62%, rgba(11,10,8,0.88) 100%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-16 md:px-14 md:py-20 dt:px-16 dt:py-14">
        <div ref={headingRef}>
          <span className="craft-heading-line mb-3 block overflow-hidden">
            <span className="font-sans-kr text-warm-amber block text-xs font-semibold tracking-[0.3em] uppercase md:text-sm dt:text-sm">
              Craft
            </span>
          </span>
          <span className="craft-heading-line block overflow-hidden">
            <span className="font-serif-kr block text-3xl leading-[1.25] font-bold text-warm-ivory md:text-5xl dt:text-6xl">
              화담이 고기를 대하는 방식
            </span>
          </span>
        </div>

        <div
          ref={listRef}
          className="grid grid-cols-1 gap-6 border-t border-warm-ivory/15 pt-6 dt:grid-cols-3 dt:gap-10"
        >
          {craftPoints.map((point, idx) => (
            <div key={point.id} className="flex flex-col gap-1.5">
              <span className="craft-list-line block overflow-hidden">
                <span className="font-sans-kr text-warm-amber block text-xs font-semibold tracking-[0.3em] md:text-sm dt:text-base">
                  {String(idx + 1).padStart(2, "0")} {point.id}
                </span>
              </span>
              <span className="craft-list-line block overflow-hidden dt:hidden">
                <span className="font-serif-kr block text-lg font-bold text-warm-ivory md:text-xl">
                  {point.tagline}
                </span>
              </span>
              <span className="craft-list-line block overflow-hidden dt:hidden">
                <span className="font-sans-kr text-smoke block text-sm leading-relaxed md:text-base">
                  {point.description}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
