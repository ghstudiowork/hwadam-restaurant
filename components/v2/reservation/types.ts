export type ReservationStep =
  | "date"
  | "guests"
  | "time"
  | "details"
  | "complete";

export type ReservationFormData = {
  date: string | null; // ISO yyyy-mm-dd
  guests: number | null;
  time: string | null;
  name: string;
  phone: string;
  notes: string;
};

export const INITIAL_FORM_DATA: ReservationFormData = {
  date: null,
  guests: null,
  time: null,
  name: "",
  phone: "",
  notes: "",
};

export const STEP_ORDER: ReservationStep[] = [
  "date",
  "guests",
  "time",
  "details",
  "complete",
];

export const GUEST_OPTIONS = [2, 3, 4, 5, 6] as const;
export const TIME_SLOTS = [
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
] as const;
