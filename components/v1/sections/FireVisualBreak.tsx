"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fireBreakAssets } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger);

export default function FireVisualBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const lines = textRef.current
        ? Array.from(
            textRef.current.querySelectorAll<HTMLElement>(".fire-break-line"),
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
            gsap.set(lines, { yPercent: 0 });
            return;
          }

          const scaleFrom = desktop ? 1.01 : 1.02;
          const scaleTo = desktop ? 1.05 : 1.08;
          const panFrom = desktop ? -5 : -8;
          const panTo = desktop ? 5 : 8;

          gsap.set(imageWrapRef.current, {
            yPercent: panFrom,
            scale: scaleFrom,
          });
          gsap.set(lines, { yPercent: 110 });

          gsap.to(imageWrapRef.current, {
            yPercent: panTo,
            scale: scaleTo,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
            onEnter: () =>
              gsap.to(lines, {
                yPercent: 0,
                stagger: 0.14,
                duration: 1,
                ease: "power3.out",
              }),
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
      className="relative h-[100svh] w-full overflow-hidden bg-charcoal"
    >
      {/* 화담 전용 최종 비주얼 — 셰프가 숯불 위에서 고기를 굽는 장면 */}
      <div
        ref={imageWrapRef}
        className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
      >
        <Image
          src={fireBreakAssets.image}
          alt="셰프가 숯불 위에서 고기를 굽는 화담"
          fill
          sizes="100vw"
          priority={false}
          className="object-cover"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,10,8,0.5) 0%, rgba(11,10,8,0.22) 42%, rgba(11,10,8,0.68) 100%)",
        }}
      />

      <div
        ref={textRef}
        className="relative z-10 flex h-full items-center justify-center px-6 text-center"
      >
        <p className="font-serif-kr text-3xl leading-[1.4] font-semibold text-warm-ivory md:text-5xl">
          <span className="fire-break-line block overflow-hidden">
            <span className="block">불을 다루는 것도</span>
          </span>
          <span className="fire-break-line block overflow-hidden">
            <span className="block">요리의 일부입니다.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
