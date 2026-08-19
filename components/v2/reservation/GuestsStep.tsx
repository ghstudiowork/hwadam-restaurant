"use client";

const OPTIONS = [2, 3, 4, 5, 6, 7];

export default function GuestsStep({
  value,
  onSelect,
}: {
  value: number | null;
  onSelect: (guests: number) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-4 dt:grid-cols-6 dt:gap-4">
      {OPTIONS.map((n) => {
        const selected = value === n;
        return (
          <button
            key={n}
            type="button"
            onClick={() => onSelect(n)}
            aria-pressed={selected}
            aria-label={n === 7 ? "7명 이상" : `${n}명`}
            className={`font-serif-kr flex aspect-square min-h-16 items-center justify-center border text-xl transition-colors dt:min-h-20 dt:text-2xl ${
              selected
                ? "border-warm-amber bg-warm-amber font-bold text-charcoal"
                : "border-warm-ivory/20 text-warm-ivory/80 hover:border-warm-amber hover:text-warm-amber"
            }`}
          >
            {n === 7 ? "7+" : n}
          </button>
        );
      })}
    </div>
  );
}
