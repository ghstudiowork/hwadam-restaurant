import { reservationInfo } from "@/lib/v2/assets";
import ReservationCTA from "@/components/v2/reservation/ReservationCTA";
import ReservationOverlay from "@/components/v2/reservation/ReservationOverlay";

export default function Reservation() {
  return (
    <section
      id="reservation"
      className="relative w-full bg-black-stone"
      aria-label="Reservation"
    >
      {/* 사진 제거 후 typography 중심 CTA — 오른쪽 이미지가 차지하던 자리에는
          카드/박스 없이 작은 Reservation Info column만 놓아, "왼쪽 = emotional
          CTA / 오른쪽 = practical info"의 낮은 hierarchy 대비를 만든다.
          가운데(8~9열)는 의도적으로 비워 둔 negative space. */}
      <div className="px-6 pt-24 pb-16 dt:px-16 dt:pt-24 dt:pb-20">
        <div className="dt:grid dt:grid-cols-12 dt:items-start dt:gap-6">
          <div className="flex flex-col gap-10 dt:col-span-7">
            <div className="flex flex-col gap-3">
              <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
                06 / Reservation
              </span>
              <span className="h-px w-10 bg-warm-amber" />
            </div>
            <h2 className="font-serif-kr text-5xl leading-[1.12] font-bold text-warm-ivory dt:text-[5.25rem] dt:leading-[1.05]">
              <span className="block">오늘의 자리를</span>
              <span className="block">예약하세요.</span>
            </h2>
            <ReservationCTA className="font-sans-kr inline-flex w-fit items-center gap-4 border border-warm-amber px-8 py-4 text-xs font-medium tracking-[0.25em] text-warm-amber uppercase transition-colors hover:bg-warm-amber hover:text-charcoal dt:px-12 dt:py-6 dt:text-base">
              Reserve A Table
              <span aria-hidden>→</span>
            </ReservationCTA>
          </div>

          {/* RIGHT — Reservation Info, ~25% width(col-span-3), 카드/보더 없이
              여백과 작은 타이포만으로 구성. 왼쪽 CTA 대비 폰트 크기·색 대비를
              낮춰 시각적 위계를 아래에 둔다. */}
          <div className="mt-16 flex flex-col gap-8 dt:col-span-3 dt:col-start-10 dt:mt-20">
            <div className="flex flex-col gap-3">
              <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-amber uppercase">
                Reservation Info
              </span>
              <span className="h-px w-8 bg-warm-amber" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
                  Dinner
                </span>
                <span className="font-sans-kr text-sm text-warm-ivory/70">
                  매일 17:00 – 23:00
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
                  Last Order
                </span>
                <span className="font-sans-kr text-sm text-warm-ivory/70">
                  21:30
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
                  Contact
                </span>
                <a
                  href="tel:0200000000"
                  className="font-sans-kr text-sm text-warm-ivory/70 transition-colors hover:text-warm-amber-glow"
                >
                  02-0000-0000
                </a>
              </div>
            </div>

            <p className="font-sans-kr text-xs leading-relaxed text-warm-ivory/40">
              예약 및 이용에 관한 문의는 전화로도 가능합니다.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-warm-ivory/10 px-6 py-14 dt:px-16 dt:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 dt:grid-cols-4 dt:gap-x-10 dt:gap-y-12">
          {reservationInfo.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-2 border-t border-warm-ivory/15 pt-4"
            >
              <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  className="font-sans-kr text-sm text-warm-ivory/80 transition-colors hover:text-warm-amber-glow dt:text-base"
                >
                  {item.value}
                </a>
              ) : (
                <span className="font-sans-kr text-sm text-warm-ivory/80 dt:text-base">
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 border-t border-warm-ivory/10 px-6 py-8 dt:flex-row dt:justify-between dt:px-16">
        <span className="font-serif-kr text-sm font-semibold text-warm-ivory/70">
          火談 HWADAM
        </span>
        <span className="font-sans-kr text-[11px] tracking-[0.15em] text-warm-ivory/40 uppercase">
          © 2026 Hwadam. All rights reserved.
        </span>
      </div>

      <ReservationOverlay />
    </section>
  );
}
