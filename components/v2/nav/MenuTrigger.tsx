"use client";

import { useMenu } from "./MenuContext";

/**
 * MENU 텍스트 + 햄버거 아이콘을 감싸는 트리거 button. desktop 정밀 좌표
 * 블록과 mobile 블록에서 각각 기존 시각 마크업(children)을 그대로 넘겨
 * 감싸기만 한다 — 위치/스타일은 Hero.tsx 쪽 값을 그대로 쓰고 여기서는
 * 인터랙션(클릭 → 공유 상태 open)과 접근성 속성만 담당한다.
 */
export default function MenuTrigger({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { isOpen, open } = useMenu();

  return (
    <button
      type="button"
      onClick={open}
      aria-expanded={isOpen}
      aria-controls="site-menu-overlay"
      aria-label="메뉴 열기"
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}
