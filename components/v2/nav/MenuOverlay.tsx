"use client";

import { useEffect, useRef } from "react";
import { useMenu } from "./MenuContext";

const NAV_ITEMS = [
  { label: "HOME", href: "#home" },
  { label: "BRAND STORY", href: "#brand-story" },
  { label: "SIGNATURE", href: "#signature" },
  { label: "CRAFT", href: "#craft" },
  { label: "SPACE", href: "#space" },
  { label: "RESERVATION", href: "#reservation" },
];

/**
 * Fullscreen dark editorial overlay navigation. 카드/밝은 panel 없이
 * charcoal 배경 위에 큰 세로 typography만 사용한다. 열림은 overlay
 * opacity + 항목별 아주 약한 translateY/stagger, 닫힘은 항목 개별 지연
 * 없이 균일하게 fade-out(연 상태에서만 stagger delay를 주고, 닫을 때는
 * delay를 0으로 되돌려 한 번에 사라지게 한다).
 */
export default function MenuOverlay() {
  const { isOpen, close } = useMenu();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // ESC close + body scroll lock — 이전에는 MenuProvider가 한 번만
  // 담당했지만, 지금은 열림 상태가 overlayStore 하나로 공유되므로 이
  // overlay 컴포넌트 자체가 "열려 있는 동안"만 직접 담당한다.
  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    close();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="site-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="사이트 메뉴"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex flex-col bg-charcoal transition-opacity duration-300 ease-out ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex justify-end px-6 py-8 dt:px-16 dt:py-10">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          tabIndex={isOpen ? 0 : -1}
          aria-label="메뉴 닫기"
          className="font-sans-kr flex items-center gap-3 border-0 bg-transparent p-0 text-warm-ivory/85 uppercase transition-colors hover:text-warm-amber-glow"
        >
          <span className="text-xs tracking-[0.3em]">Close</span>
          <span className="relative block h-4 w-4">
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <nav className="flex flex-1 flex-col items-start justify-center gap-3 px-6 dt:gap-5 dt:px-16">
        {NAV_ITEMS.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={isOpen ? 0 : -1}
            onClick={(e) => handleNavClick(e, item.href)}
            className="group font-serif-kr text-4xl leading-none font-bold uppercase text-warm-ivory transition-colors duration-200 hover:text-warm-amber dt:text-6xl"
            style={{
              transitionProperty: "opacity, transform, color",
              transitionDuration: "300ms",
              transitionDelay: isOpen ? `${i * 40}ms` : "0ms",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(10px)",
            }}
          >
            {item.label}
            <span className="mt-2 block h-px w-0 bg-warm-amber transition-all duration-200 group-hover:w-10" />
          </a>
        ))}
      </nav>
    </div>
  );
}
