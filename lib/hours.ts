import { formatTime } from "@/lib/format";
import { TIME_ZONE } from "@/lib/site";
import type { DayHours, DayKey, OpeningHours } from "@/types";

export const DAY_KEYS: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export const DAY_LABELS: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

const WEEKDAY_TO_KEY: Record<string, DayKey> = {
  Mon: "mon",
  Tue: "tue",
  Wed: "wed",
  Thu: "thu",
  Fri: "fri",
  Sat: "sat",
  Sun: "sun",
};

export type ZonedParts = {
  date: string;
  minutes: number;
  day: DayKey;
};

export function getZonedParts(now: Date): ZonedParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts: Record<string, string> = {};
  for (const part of formatter.formatToParts(now)) {
    if (part.type !== "literal") parts[part.type] = part.value;
  }

  const day = WEEKDAY_TO_KEY[parts.weekday ?? ""];
  if (!day) {
    throw new Error(`Could not read the weekday in ${TIME_ZONE}.`);
  }

  let hour = Number(parts.hour);
  if (hour === 24) hour = 0;

  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: hour * 60 + Number(parts.minute),
    day,
  };
}

function clockToMinutes(hhmm: string): number {
  const [hour, minute] = hhmm.split(":").map(Number);
  return hour * 60 + minute;
}

export function hoursOnDate(
  hours: OpeningHours,
  date: string,
  day: DayKey,
): { hours: DayHours | null; exceptionLabel?: string } {
  const exception = hours.exceptions?.find((item) => item.date === date);
  if (exception) {
    return { hours: exception.hours, exceptionLabel: exception.label };
  }
  return { hours: hours.weekly[day] };
}

function shiftDate(date: string, days: number): ZonedParts {
  const [year, month, day] = date.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + days, 12, 0, 0));
  return getZonedParts(utc);
}

export type OpenStatus = {
  isOpen: boolean;
  label: string;
};

/**
 * Open/closed for Africa/Lusaka, including exceptions and closed days.
 * `hours: "mall"` must be resolved by the caller before this runs.
 */
export function getOpenStatus(hours: OpeningHours, now: Date): OpenStatus {
  const here = getZonedParts(now);
  const today = hoursOnDate(hours, here.date, here.day);

  if (today.hours) {
    const opens = clockToMinutes(today.hours.open);
    const closes = clockToMinutes(today.hours.close);
    if (here.minutes >= opens && here.minutes < closes) {
      return { isOpen: true, label: `Open · Closes ${formatTime(today.hours.close)}` };
    }
    if (here.minutes < opens) {
      return { isOpen: false, label: `Closed · Opens ${formatTime(today.hours.open)}` };
    }
  }

  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const next = shiftDate(here.date, ahead);
    const slot = hoursOnDate(hours, next.date, next.day);
    if (!slot.hours) continue;
    const opens = formatTime(slot.hours.open);
    if (ahead === 1) {
      return { isOpen: false, label: `Closed · Opens ${opens} tomorrow` };
    }
    return { isOpen: false, label: `Closed · Opens ${DAY_LABELS[next.day]} ${opens}` };
  }

  return { isOpen: false, label: "Closed" };
}

/** Neutral schedule line for server render, before the live status mounts. */
export function todayScheduleLabel(hours: OpeningHours, now: Date): string {
  const here = getZonedParts(now);
  const today = hoursOnDate(hours, here.date, here.day);
  if (!today.hours) return "Closed today";
  return `Today ${formatTime(today.hours.open)} – ${formatTime(today.hours.close)}`;
}

export function resolveHours(
  hours: OpeningHours | "mall",
  mallHours: OpeningHours,
): OpeningHours {
  return hours === "mall" ? mallHours : hours;
}

export function dayOfYear(now: Date): number {
  const { date } = getZonedParts(now);
  const [year, month, day] = date.split("-").map(Number);
  const start = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86_400_000) + 1;
}
