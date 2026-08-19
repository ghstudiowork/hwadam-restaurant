"use client";

import type { ReservationFormData } from "./types";

function formatDisplayDate(iso: string | null) {
  if (!iso) return "-";
  const d = new Date(`${iso}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short",
  })
    .format(d)
    .toUpperCase();
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-warm-ivory/10 py-4">
      <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-ivory/50 uppercase">
        {label}
      </span>
      <span className="font-serif-kr text-lg text-warm-amber dt:text-xl">
        {value}
      </span>
    </div>
  );
}

/**
 * 실제 서버로 전송되지 않는 frontend demo 완료 화면. "포트폴리오 데모"임을
 * 문구로 명확히 남겨 실제 예약이 접수된 것으로 오해되지 않게 한다.
 */
export default function CompleteStep({ data }: { data: ReservationFormData }) {
  return (
    <div className="flex flex-col items-start gap-8">
      <div className="flex flex-col gap-3">
        <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
          Reservation Complete
        </span>
        <span className="h-px w-10 bg-warm-amber" />
        <p className="font-serif-kr text-2xl leading-snug font-bold text-warm-ivory dt:text-3xl">
          예약 요청이 완료되었습니다.
        </p>
      </div>

      <div className="w-full">
        <SummaryRow label="Date" value={formatDisplayDate(data.date)} />
        <SummaryRow label="Time" value={data.time ?? "-"} />
        <SummaryRow
          label="Guests"
          value={
            data.guests
              ? `${data.guests === 7 ? "7+" : data.guests} Guests`
              : "-"
          }
        />
      </div>

      <p className="font-sans-kr text-xs leading-relaxed text-warm-ivory/40">
        본 예약은 포트폴리오 데모이며, 실제로 접수되지 않습니다. 실제 브랜드
        제작 시 네이버 예약과 연동됩니다.
      </p>
    </div>
  );
}
