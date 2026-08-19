"use client";

import { useEffect, useRef, useState } from "react";
import { useOverlayState } from "@/components/v2/overlay/useOverlayState";
import DateStep from "./DateStep";
import GuestsStep from "./GuestsStep";
import TimeStep from "./TimeStep";
import DetailsStep from "./DetailsStep";
import CompleteStep from "./CompleteStep";
import {
  INITIAL_FORM_DATA,
  STEP_ORDER,
  type ReservationFormData,
  type ReservationStep,
} from "./types";

const STEP_META: Record<ReservationStep, { number: string; label: string }> = {
  date: { number: "01", label: "Date" },
  guests: { number: "02", label: "Guests" },
  time: { number: "03", label: "Time" },
  details: { number: "04", label: "Details" },
  complete: { number: "", label: "" },
};

/**
 * 화담 fullscreen MENU overlay와 같은 언어(charcoal/ivory/amber, sharp
 * edge, 넓은 negative space)를 쓰는 예약 flow. 카드/모달 대신 fullscreen
 * overlay 안에서 4단계(Date→Guests→Time→Details)를 순서대로 보여주고,
 * 마지막에 frontend-only 완료 화면으로 전환한다. 실제 서버 요청은 없다
 * (CompleteStep에 데모임을 문구로 명시).
 *
 * "menu"와 "reservation"이 같은 overlayStore를 공유하므로(useOverlayState)
 * 이 overlay가 열리는 순간 MENU overlay는 구조적으로 열릴 수 없다.
 */
export default function ReservationOverlay() {
  const { isOpen, close, sessionId } = useOverlayState("reservation");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close]);

  return (
    <div
      id="reservation-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="테이블 예약"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`reservation-overlay fixed inset-0 z-50 flex flex-col bg-charcoal transition-opacity duration-300 ease-out ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-8 dt:px-16 dt:py-10">
        <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-ivory/70 uppercase">
          Reservation
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          tabIndex={isOpen ? 0 : -1}
          aria-label="예약 닫기"
          className="font-sans-kr flex items-center gap-3 border-0 bg-transparent p-0 text-warm-ivory/85 uppercase transition-colors hover:text-warm-amber-glow"
        >
          <span className="text-xs tracking-[0.3em]">Close</span>
          <span className="relative block h-4 w-4">
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-10 dt:px-16">
        <ReservationFlow key={sessionId} isOpen={isOpen} onClose={close} />
      </div>
    </div>
  );
}

function ReservationFlow({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<ReservationStep>("date");
  const [formData, setFormData] = useState<ReservationFormData>(
    INITIAL_FORM_DATA,
  );

  const stepIndex = STEP_ORDER.indexOf(step);

  function goNext() {
    const next = STEP_ORDER[stepIndex + 1];
    if (next) setStep(next);
  }
  function goBack() {
    const prev = STEP_ORDER[stepIndex - 1];
    if (prev) setStep(prev);
  }

  const canProceed = (() => {
    switch (step) {
      case "date":
        return !!formData.date;
      case "guests":
        return !!formData.guests;
      case "time":
        return !!formData.time;
      case "details":
        return (
          formData.name.trim().length > 0 && formData.phone.trim().length >= 9
        );
      default:
        return true;
    }
  })();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canProceed) return;
    goNext();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md flex-1 flex-col dt:max-w-lg"
    >
      {step !== "complete" && (
        <div className="flex flex-col gap-2 pb-8 dt:pb-10">
          <span className="font-sans-kr text-[11px] tracking-[0.25em] text-warm-amber uppercase">
            Step {STEP_META[step].number} — {STEP_META[step].label}
          </span>
          <span className="h-px w-8 bg-warm-amber" />
        </div>
      )}

      <div key={step} className="animate-step-in flex-1">
        {step === "date" && (
          <DateStep
            value={formData.date}
            onSelect={(date) => setFormData((f) => ({ ...f, date }))}
          />
        )}
        {step === "guests" && (
          <GuestsStep
            value={formData.guests}
            onSelect={(guests) => setFormData((f) => ({ ...f, guests }))}
          />
        )}
        {step === "time" && (
          <TimeStep
            value={formData.time}
            onSelect={(time) => setFormData((f) => ({ ...f, time }))}
          />
        )}
        {step === "details" && (
          <DetailsStep
            data={formData}
            onChange={(patch) => setFormData((f) => ({ ...f, ...patch }))}
          />
        )}
        {step === "complete" && <CompleteStep data={formData} />}
      </div>

      {step === "complete" ? (
        <button
          type="button"
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
          className="font-sans-kr mt-10 inline-flex w-fit items-center gap-4 border border-warm-amber px-8 py-4 text-xs font-medium tracking-[0.25em] text-warm-amber uppercase transition-colors hover:bg-warm-amber hover:text-charcoal dt:px-10 dt:py-5"
        >
          Back to Hwadam
        </button>
      ) : (
        <div className="mt-10 flex items-center justify-between gap-6 border-t border-warm-ivory/10 pt-6 dt:mt-12">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={goBack}
              tabIndex={isOpen ? 0 : -1}
              className="font-sans-kr border-0 bg-transparent p-0 text-xs tracking-[0.25em] text-warm-ivory/60 uppercase transition-colors hover:text-warm-amber-glow"
            >
              ← Back
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={!canProceed}
            tabIndex={isOpen ? 0 : -1}
            className="font-sans-kr inline-flex items-center gap-3 border border-warm-amber px-8 py-4 text-xs font-medium tracking-[0.25em] text-warm-amber uppercase transition-colors hover:bg-warm-amber hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-warm-amber dt:px-10 dt:py-5"
          >
            {step === "details" ? "Confirm Reservation" : "Next"}
            <span aria-hidden>→</span>
          </button>
        </div>
      )}
    </form>
  );
}
