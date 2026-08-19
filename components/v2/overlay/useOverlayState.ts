"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  closeOverlay,
  getActiveOverlay,
  getActiveOverlayServerSnapshot,
  getSessionId,
  getSessionIdServerSnapshot,
  openOverlay,
  subscribeOverlay,
  type OverlayKey,
} from "./overlayStore";

/**
 * key로 지정한 overlay(menu | reservation)가 지금 열려 있는지, 그리고
 * 그 overlay를 열고 닫는 함수를 돌려준다. 실제 "열림" 상태는 overlayStore의
 * 단일 active 값에서 파생되므로, 두 overlay 중 하나를 열면 다른 하나는
 * 자동으로 닫힌 것과 같은 상태가 된다(동시에 열릴 수 없음).
 */
export function useOverlayState(key: OverlayKey) {
  const active = useSyncExternalStore(
    subscribeOverlay,
    getActiveOverlay,
    getActiveOverlayServerSnapshot,
  );
  const sessionId = useSyncExternalStore(
    subscribeOverlay,
    () => getSessionId(key),
    getSessionIdServerSnapshot,
  );
  const isOpen = active === key;

  const open = useCallback(() => openOverlay(key), [key]);
  const close = useCallback(() => closeOverlay(), []);

  return { isOpen, open, close, sessionId };
}
