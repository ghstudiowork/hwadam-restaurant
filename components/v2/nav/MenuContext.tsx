"use client";

import { useCallback } from "react";
import { useOverlayState } from "@/components/v2/overlay/useOverlayState";

/**
 * MenuTrigger/MenuOverlay가 기대하는 API(useMenu)는 그대로 유지하면서,
 * 실제 열림 상태는 이제 공용 overlayStore("menu" 키)에서 온다 — 그래야
 * Reservation overlay와 "동시에 열리지 않음"이 구조적으로 보장된다.
 * MenuProvider는 과거 Context Provider였지만 지금은 상태를 담지 않는
 * passthrough라 Hero.tsx의 JSX 구조를 바꾸지 않아도 된다.
 */
export function MenuProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useMenu() {
  const { isOpen, open, close } = useOverlayState("menu");
  const toggle = useCallback(() => {
    if (isOpen) close();
    else open();
  }, [isOpen, open, close]);

  return { isOpen, open, close, toggle };
}
