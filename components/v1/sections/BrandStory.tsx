"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brandStoryAssets } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageScaleRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const copyLines = gsap.utils.toArray<HTMLElement>(".story-copy-line");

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
            gsap.set(copyLines, { yPercent: 0 });
            gsap.set(imageWrapRef.current, {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
            });
            gsap.set(imageScaleRef.current, { scale: 1 });
            return;
          }

          gsap.set(imageWrapRef.current, {
            clipPath: "inset(38% 12% 10% 12% round 20px)",
          });
          // Desktop은 확대감을 덜기 위해 scale 애니메이션 없이 mask reveal만 사용
          gsap.set(imageScaleRef.current, { scale: desktop ? 1 : 1.2 });
          gsap.set(copyLines, { yPercent: 110 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=120%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });

          tl.to(copyLines, { yPercent: 0, stagger: 0.1, ease: "none" }, 0).to(
            imageWrapRef.current,
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
            0.3,
          );

          if (!desktop) {
            tl.to(imageScaleRef.current, { scale: 1, ease: "none" }, 0.3);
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
      {/*
        화담 전용 최종 비주얼(클린 에셋) — 집게로 숯불 위 고기를 굽는 장면.
        이미지 안에는 카피가 없으므로 Desktop/Mobile 모두 동일하게 아래
        라이브 타이포그래피로 카피를 노출한다.
      */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: "inset(38% 12% 10% 12% round 20px)" }}
      >
        <div
          ref={imageScaleRef}
          className="absolute inset-0 scale-[1.2] will-change-transform dt:scale-100"
        >
          <Image
            src={brandStoryAssets.image}
            alt="집게로 숯불 위 고기를 굽는 화담"
            fill
            sizes="100vw"
            className="object-cover object-[44%_54%]"
          />
        </div>
      </div>

      {/* 라이브 카피 가독성용 스크림 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,10,8,0.15) 0%, rgba(11,10,8,0.05) 40%, rgba(11,10,8,0.6) 78%, rgba(11,10,8,0.92) 100%)",
        }}
      />

      <div
        ref={copyRef}
        className="absolute inset-x-0 top-24 z-10 px-6 text-center md:top-32 dt:top-28"
      >
        <p className="font-serif-kr mx-auto text-4xl leading-[1.22] font-bold text-warm-ivory md:text-6xl dt:max-w-3xl dt:text-7xl">
          <span className="story-copy-line block overflow-hidden">
            <span className="block">좋은 고기는</span>
          </span>
          <span className="story-copy-line block overflow-hidden">
            <span className="block">불을 만나는 순간</span>
          </span>
          <span className="story-copy-line block overflow-hidden">
            <span className="block">완성됩니다.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
