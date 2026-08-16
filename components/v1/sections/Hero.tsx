"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { heroAssets } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const secondCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!CustomEase.get("cinematic")) {
      CustomEase.create("cinematic", "0.22, 1, 0.36, 1");
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const entranceLines =
        gsap.utils.toArray<HTMLElement>(".hero-entrance-line");
      const secondLines = gsap.utils.toArray<HTMLElement>(".hero-second-line");

      mm.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          full: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduced } = context.conditions as { reduced: boolean };

          if (reduced) {
            gsap.set(entranceLines, { yPercent: 0 });
            gsap.set(scrollCueRef.current, { opacity: 1 });
            return;
          }

          gsap.set(entranceLines, { yPercent: 110 });
          gsap.set(scrollCueRef.current, { opacity: 0, y: 10 });

          const entranceTl = gsap.timeline({ delay: 0.6 });
          entranceTl
            .to(entranceLines, {
              yPercent: 0,
              duration: 1.1,
              ease: "cinematic",
              stagger: 0.12,
            })
            .to(
              scrollCueRef.current,
              { opacity: 1, y: 0, duration: 0.6, ease: "cinematic" },
              "-=0.4",
            );

          gsap.set(secondLines, { yPercent: 110 });
          gsap.set(secondCopyRef.current, { opacity: 0 });
          gsap.set(scrimRef.current, { opacity: 0 });

          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=120%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });

          pinTl
            .to(videoRef.current, { scale: 1.1, ease: "none" }, 0)
            .to(
              firstCopyRef.current,
              { yPercent: -30, opacity: 0, ease: "none" },
              0,
            )
            .to(scrollCueRef.current, { opacity: 0, ease: "none" }, 0)
            .to(scrimRef.current, { opacity: 0.55, ease: "none" }, 0.15)
            .to(secondCopyRef.current, { opacity: 1, ease: "none" }, 0.35)
            .to(
              secondLines,
              { yPercent: 0, stagger: 0.15, ease: "none" },
              0.4,
            );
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
      {/*
        최종 에셋 교체 지점: 고기 클로즈업 → 기름이 숯에 떨어짐 → 불꽃이 올라오는
        세로(9:16) 컷으로 교체 예정. src/poster는 lib/assets.ts의 heroAssets만
        바꾸면 되고, 아래 마크업은 그대로 유지 가능.
      */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={heroAssets.poster}
      >
        <source src={heroAssets.videoMp4} type="video/mp4" />
      </video>

      {/* 상시 스크림 — 상단(Nav 가독성)과 하단(헤드라인 영역)만 어둡게, 중앙의 불꽃/고기 액션은 최대한 노출 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,10,8,0.62) 0%, rgba(11,10,8,0.05) 26%, rgba(11,10,8,0.12) 48%, rgba(11,10,8,0.88) 76%, rgba(11,10,8,0.95) 100%)",
        }}
      />
      {/* 스크롤 진행에 따라 어두워지는 스크림 (두 번째 카피 전환용) */}
      <div ref={scrimRef} className="absolute inset-0 bg-charcoal" />

      <div className="relative z-10 flex h-full flex-col justify-end gap-8 px-6 pb-9 md:gap-12 md:px-14 md:pb-14">
        <div ref={firstCopyRef} className="flex flex-col gap-4 md:max-w-3xl">
          <span className="hero-entrance-line overflow-hidden">
            <span className="font-sans-kr block text-xs font-medium tracking-[0.32em] text-warm-ivory/80 uppercase md:text-sm">
              Korean Charcoal Dining
            </span>
          </span>
          <h1 className="font-serif-kr text-[clamp(2.75rem,13.5vw,4.25rem)] leading-[1.04] font-bold text-warm-ivory md:text-[clamp(3.75rem,7vw,6.5rem)]">
            <span className="hero-entrance-line block overflow-hidden">
              <span className="block">불맛을</span>
            </span>
            <span className="hero-entrance-line block overflow-hidden">
              <span className="block">디자인하다.</span>
            </span>
          </h1>
        </div>

        <div
          ref={scrollCueRef}
          className="flex flex-col items-center gap-2 pb-[env(safe-area-inset-bottom)]"
        >
          <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-ivory/70 uppercase">
            Scroll to Experience
          </span>
          <span className="animate-bounce text-warm-ivory/70">↓</span>
        </div>
      </div>

      {/* 두 번째 카피 — 첫 헤드라인(중앙 하단, 굵고 큰 캠페인 타이포)과 구분되도록
          좌측 계단형 배치 + 얇은 브라스 라인 + 상대적으로 가벼운 웨이트로 구성 */}
      <div
        ref={secondCopyRef}
        className="absolute inset-0 z-20 flex flex-col justify-center px-7 md:px-16"
      >
        <span className="mb-4 block h-px w-10 bg-warm-amber md:mb-6 md:w-14" />
        <p className="font-serif-kr text-warm-ivory">
          <span className="hero-second-line block overflow-hidden">
            <span className="block text-2xl leading-[1.5] font-medium md:text-4xl">
              좋은 고기는
            </span>
          </span>
          <span className="hero-second-line ml-8 block overflow-hidden md:ml-16">
            <span className="block text-2xl leading-[1.5] font-medium md:text-4xl">
              좋은 불을 만나
            </span>
          </span>
          <span className="hero-second-line ml-16 block overflow-hidden md:ml-32">
            <span className="block text-2xl leading-[1.5] font-medium md:text-4xl">
              완성됩니다.
            </span>
          </span>
        </p>
      </div>
    </section>
  );
}
