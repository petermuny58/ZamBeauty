import { TIME_ZONE } from "@/lib/site";
import type { MallInfo } from "@/types";

function to12Hour(hour: number, minute: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

/** Format a `HH:mm` clock time or an ISO datetime as `9:00 AM` in Africa/Lusaka. */
export function formatTime(value: string): string {
  if (/^\d{2}:\d{2}$/.test(value)) {
    const [hour, minute] = value.split(":").map(Number);
    return to12Hour(hour, minute);
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date(value));

  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
  const dayPeriod = (parts.find((part) => part.type === "dayPeriod")?.value ?? "AM").toUpperCase();
  return `${hour}:${String(minute).padStart(2, "0")} ${dayPeriod}`;
}

/** `Sat 20 Dec 2026` */
export function formatDate(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(new Date(iso));
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${pick("weekday")} ${pick("day")} ${pick("month")} ${pick("year")}`;
}

export function formatMonth(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatTimeRange(startIso: string, endIso: string): string {
  return `${formatTime(startIso)} – ${formatTime(endIso)}`;
}

export function formatEventWhen(startIso: string, endIso: string): string {
  const start = formatDate(startIso);
  const end = formatDate(endIso);
  if (start === end) return `${start}, ${formatTimeRange(startIso, endIso)}`;
  return `${start} – ${end}`;
}

/** Whole kwacha amounts drop decimals: `K250`. Otherwise `K1,250.50`. */
export function formatPrice(amount: number): string {
  const whole = Number.isInteger(amount);
  const formatted = new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount);
  return `K${formatted}`;
}

/** `+260971234567` → `+260 97 123 4567` */
export function formatZambianPhone(e164: string): string {
  const digits = e164.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("260")) {
    const local = digits.slice(3);
    return `+260 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
  }
  return e164;
}

export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatAddress(address: MallInfo["address"]): string {
  const place = address.area === address.city ? address.city : `${address.area}, ${address.city}`;
  return `${address.line1}, ${place}, ${address.country}`;
}

export function mapsSearchUrl(address: MallInfo["address"], name: string): string {
  const query = `${name} ${formatAddress(address)}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
