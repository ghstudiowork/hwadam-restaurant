"use client";

import { motion } from "framer-motion";

export default function Nav() {
  return (
    <>
      {/* 밝은 배경 섹션 위에서도 Nav 텍스트 가독성을 유지하기 위한 상시 스크림 */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-28 md:h-32"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,10,8,0.55) 0%, rgba(11,10,8,0) 100%)",
        }}
      />
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-4 md:px-10"
      >
        <span className="font-serif-kr text-lg font-semibold tracking-wide text-warm-ivory md:text-xl">
          火談
        </span>
        <button
          type="button"
          className="font-sans-kr text-xs font-medium tracking-[0.2em] text-warm-ivory/90 uppercase transition-colors hover:text-warm-amber-glow"
        >
          Menu
        </button>
      </motion.header>
    </>
  );
}
