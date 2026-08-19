"use client";

import { useMemo, useState } from "react";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_LABELS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * 브라우저 기본 date input 대신 쓰는 간결한 커스텀 달력 — 외부 캘린더
 * 라이브러리 없이 순수 Date 연산만 사용한다. 오늘 이전 날짜는 disabled.
 */
export default function DateStep({
  value,
  onSelect,
}: {
  value: string | null;
  onSelect: (iso: string) => void;
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const firstWeekday = viewMonth.getDay();
  const daysInMonth = new Date(
    viewMonth.getFullYear(),
    viewMonth.getMonth() + 1,
    0,
  ).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
  }

  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoPrev = viewMonth.getTime() > currentMonthStart.getTime();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() =>
            setViewMonth(
              (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1),
            )
          }
          aria-label="이전 달"
          className="font-sans-kr border-0 bg-transparent p-2 text-warm-ivory/60 transition-colors hover:text-warm-amber disabled:cursor-not-allowed disabled:opacity-20 disabled:hover:text-warm-ivory/60"
        >
          ‹
        </button>
        <span className="font-sans-kr text-xs tracking-[0.25em] text-warm-ivory/80 uppercase">
          {MONTH_LABELS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
        </span>
        <button
          type="button"
          onClick={() =>
            setViewMonth(
              (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1),
            )
          }
          aria-label="다음 달"
          className="font-sans-kr border-0 bg-transparent p-2 text-warm-ivory/60 transition-colors hover:text-warm-amber"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-2">
        {WEEKDAY_LABELS.map((w, i) => (
          <span
            key={i}
            className="font-sans-kr py-1 text-center text-[10px] tracking-[0.15em] text-warm-ivory/35 uppercase"
          >
            {w}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`empty-${i}`} />;
          const iso = toISODate(date);
          const isPast = date.getTime() < today.getTime();
          const isSelected = value === iso;
          const isToday = date.getTime() === today.getTime();

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => onSelect(iso)}
              aria-pressed={isSelected}
              aria-label={`${viewMonth.getFullYear()}년 ${viewMonth.getMonth() + 1}월 ${date.getDate()}일${isPast ? " (선택 불가)" : ""}`}
              className={`font-sans-kr aspect-square min-h-10 border text-sm transition-colors dt:min-h-11 ${
                isPast
                  ? "cursor-not-allowed border-transparent text-warm-ivory/15"
                  : isSelected
                    ? "border-warm-amber bg-warm-amber font-semibold text-charcoal"
                    : isToday
                      ? "border-warm-amber/50 text-warm-ivory/85 hover:border-warm-amber hover:text-warm-amber"
                      : "border-transparent text-warm-ivory/75 hover:border-warm-amber/60 hover:text-warm-amber"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
