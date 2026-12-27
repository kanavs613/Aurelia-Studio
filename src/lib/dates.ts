import { openingHours } from "@/data/site";

/** How far ahead an appointment can be requested. */
export const BOOKING_WINDOW_DAYS = 90;

/** Formats a Date as a local "YYYY-MM-DD" string (no timezone shifting). */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayISO(now: Date = new Date()): string {
  return toISODate(now);
}

export function addDaysISO(days: number, from: Date = new Date()): string {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Parses "YYYY-MM-DD" as a local date. Returns null for malformed or impossible dates. */
export function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

export function formatLongDate(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** "14:30" → "2:30 PM" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

/**
 * Half-hourly appointment start times for the given date, based on that
 * weekday's opening hours. The last slot starts one hour before closing.
 * With no (or an invalid) date, weekday hours are used.
 */
export function slotsForDate(iso: string): string[] {
  const date = parseISODate(iso);
  const weekday = date ? date.getDay() : 1;
  const hours = openingHours.find((entry) => entry.day === weekday) ?? openingHours[0];
  const first = toMinutes(hours.open);
  const last = toMinutes(hours.close) - 60;
  const slots: string[] = [];
  for (let minutes = first; minutes <= last; minutes += 30) {
    slots.push(fromMinutes(minutes));
  }
  return slots;
}

/** True when the slot is on today's date and its start time has already passed. */
export function isSlotPast(iso: string, hhmm: string, now: Date = new Date()): boolean {
  if (iso !== todayISO(now)) return false;
  return toMinutes(hhmm) <= now.getHours() * 60 + now.getMinutes();
}
