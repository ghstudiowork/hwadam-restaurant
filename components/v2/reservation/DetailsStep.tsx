"use client";

import type { ReservationFormData } from "./types";

/**
 * 화담 디자인 언어에 맞춘 form — boxed/rounded input 대신 얇은 밑줄
 * (name/phone)과 얇은 border(notes)만 사용하고, focus는 blue 대신
 * warm amber border로 표시한다.
 */
export default function DetailsStep({
  data,
  onChange,
}: {
  data: ReservationFormData;
  onChange: (patch: Partial<ReservationFormData>) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="reservation-name"
          className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase"
        >
          Name <span className="text-warm-ivory/40">*</span>
        </label>
        <input
          id="reservation-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="성함을 입력해주세요"
          className="font-sans-kr border-0 border-b border-warm-ivory/25 bg-transparent py-3 text-base text-warm-ivory outline-none transition-colors placeholder:text-warm-ivory/25 focus:border-warm-amber"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="reservation-phone"
          className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase"
        >
          Contact <span className="text-warm-ivory/40">*</span>
        </label>
        <input
          id="reservation-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={data.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          placeholder="010-0000-0000"
          className="font-sans-kr border-0 border-b border-warm-ivory/25 bg-transparent py-3 text-base text-warm-ivory outline-none transition-colors placeholder:text-warm-ivory/25 focus:border-warm-amber"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="reservation-notes"
          className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase"
        >
          Request <span className="text-warm-ivory/40">(Optional)</span>
        </label>
        <textarea
          id="reservation-notes"
          name="notes"
          rows={3}
          value={data.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="알레르기, 기념일 등 요청사항을 남겨주세요"
          className="font-sans-kr resize-none border border-warm-ivory/25 bg-transparent px-4 py-3 text-sm leading-relaxed text-warm-ivory outline-none transition-colors placeholder:text-warm-ivory/25 focus:border-warm-amber"
        />
      </div>
    </div>
  );
}
