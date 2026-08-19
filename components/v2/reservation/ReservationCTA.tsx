"use client";

import { useOverlayState } from "@/components/v2/overlay/useOverlayState";

/**
 * RESERVE A TABLE 트리거 button. 실제 예약 UI(ReservationOverlay)는
 * Reservation.tsx에서 형제로 별도 렌더 — MenuTrigger/MenuOverlay와
 * 같은 구조. className/children은 Reservation.tsx가 그대로 넘기므로
 * 버튼 크기·위치·타이포는 기존과 동일하다.
 */
export default function ReservationCTA({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const { isOpen, open } = useOverlayState("reservation");

  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls="reservation-overlay"
      className={className}
    >
      {children}
    </button>
  );
}
