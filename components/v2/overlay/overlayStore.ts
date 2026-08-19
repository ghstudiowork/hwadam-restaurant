/**
 * 사이트 전역에서 "지금 어떤 fullscreen overlay가 열려 있는가"를 하나의
 * 값으로만 관리하는 아주 작은 pub-sub 스토어. React tree 밖(모듈 스코프)에
 * 두는 이유는 MENU 트리거(Hero.tsx)와 RESERVE A TABLE 트리거(Reservation.tsx)가
 * 서로 다른 section에 있어 공통 상위 컴포넌트를 새로 만들지 않고도 두 overlay가
 * "동시에 열리지 않는다"는 것을 구조적으로 보장하기 위해서다 — active는 언제나
 * 단일 값이라 menu와 reservation이 동시에 true가 되는 상태 자체가 존재할 수 없다.
 */
export type OverlayKey = "menu" | "reservation";

let active: OverlayKey | null = null;
// key별로 "몇 번째 open인지" 세는 카운터. Reservation처럼 매번 열릴 때마다
// 내부 flow 상태를 완전히 새로 시작해야 하는 overlay가 이 값을 React
// key로 사용해 강제 remount한다 — render 중 ref를 읽고 쓰는 패턴(React
// Compiler 규칙 위반) 없이, open()이 호출되는 이벤트 시점에만 카운터가
// 올라가는 안전한 외부 source of truth다.
const sessionCounters: Record<OverlayKey, number> = { menu: 0, reservation: 0 };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function openOverlay(key: OverlayKey) {
  active = key;
  sessionCounters[key] += 1;
  emit();
}

export function closeOverlay() {
  active = null;
  emit();
}

export function getActiveOverlay() {
  return active;
}

export function getSessionId(key: OverlayKey) {
  return sessionCounters[key];
}

export function getSessionIdServerSnapshot() {
  return 0;
}

export function getActiveOverlayServerSnapshot() {
  return null;
}

export function subscribeOverlay(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
