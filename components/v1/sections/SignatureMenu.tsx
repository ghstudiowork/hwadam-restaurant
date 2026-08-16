"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { menuItems } from "@/lib/v1/assets";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN_CLIP = "inset(100% 0% 0% 0%)";
const REVEALED_CLIP = "inset(0% 0% 0% 0%)";

export default function SignatureMenu() {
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
              ? Array.from(el.querySelectorAll<HTMLElement>(".menu-text-line"))
              : [],
          );

          if (reduced) {
            imageWrapRefs.current.forEach((el) =>
              gsap.set(el, { clipPath: REVEALED_CLIP }),
            );
            textLineGroups.forEach((lines) => gsap.set(lines, { yPercent: 0 }));
            return;
          }

          // 첫 번째 메뉴의 텍스트는 섹션 진입 시 한 번만 reveal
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

          const stepCount = menuItems.length - 1;

          if (desktop) {
            // Desktop: 01 → hold → transition → 02 → hold → transition → 03 → hold.
            // 각 메뉴가 화면에 확실히 머무르는 구간(HOLD)을 확보한 뒤에만
            // 다음 메뉴로 넘어가는 짧은 전환(TRANS)이 이어지는 구조.
            imageScaleRefs.current.forEach((el, idx) =>
              gsap.set(el, { scale: idx === 0 ? 1 : 1.035 }),
            );

            const HOLD = 0.9;
            const TRANS = 0.45;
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
                  { y: "-3%", scale: 0.985, ease: "none" },
                  holdEnd,
                )
                .to(
                  imageWrapRefs.current[k + 1],
                  { clipPath: REVEALED_CLIP, ease: "none" },
                  holdEnd + 0.06,
                )
                .to(
                  imageScaleRefs.current[k + 1],
                  { scale: 1, ease: "none" },
                  holdEnd + 0.06,
                )
                .to(
                  textLineGroups[k + 1],
                  { yPercent: 0, stagger: 0.08, ease: "none" },
                  holdEnd + 0.25,
                );
            }

            // 마지막 메뉴도 동일한 HOLD만큼 정지 상태를 유지한 뒤 CRAFT로 진입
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
                { y: "-6%", scale: 0.96, ease: "none" },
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
      {menuItems.map((item, i) => (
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
              className="object-cover"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(11,10,8,0.5) 0%, rgba(11,10,8,0.05) 32%, rgba(11,10,8,0.1) 58%, rgba(11,10,8,0.88) 100%)",
            }}
          />

          <div
            ref={(el) => {
              textRefs.current[i] = el;
            }}
            className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 px-7 pb-14 md:px-14 md:pb-20 dt:gap-4 dt:px-20 dt:pb-28"
          >
            <span className="menu-text-line block overflow-hidden">
              <span className="font-sans-kr text-hanwoo block text-xs tracking-[0.3em] uppercase md:text-sm dt:text-base dt:tracking-[0.35em]">
                {item.id} / {String(menuItems.length).padStart(2, "0")}
              </span>
            </span>
            <span className="menu-text-line block overflow-hidden">
              <span className="font-serif-kr block text-4xl leading-[1.1] font-bold text-warm-ivory md:text-6xl dt:text-[7rem] dt:leading-[1.02]">
                {item.name}
              </span>
            </span>
            <span className="menu-text-line block overflow-hidden">
              <span className="font-sans-kr text-smoke block text-[11px] tracking-[0.25em] uppercase md:text-sm dt:text-base dt:tracking-[0.3em]">
                {item.tag}
              </span>
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
