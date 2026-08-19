"use client";

import { TIME_SLOTS } from "./types";

export default function TimeStep({
  value,
  onSelect,
}: {
  value: string | null;
  onSelect: (time: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 dt:grid-cols-4 dt:gap-4">
      {TIME_SLOTS.map((t) => {
        const selected = value === t;
        return (
          <button
            key={t}
            type="button"
            onClick={() => onSelect(t)}
            aria-pressed={selected}
            className={`font-sans-kr min-h-12 border px-4 py-3 text-sm tracking-[0.05em] transition-colors dt:min-h-14 dt:py-4 dt:text-base ${
              selected
                ? "border-warm-amber bg-warm-amber font-semibold text-charcoal"
                : "border-warm-ivory/20 text-warm-ivory/80 hover:border-warm-amber hover:text-warm-amber"
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}
