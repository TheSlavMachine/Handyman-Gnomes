// src/lib/scheduling.js
import { BUSINESS_TIMEZONE, CLOSED_DATES, TIME_SLOTS } from '@/config/business';

// Current date and hour in Arizona, independent of the browser's time zone.
export function businessNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: BUSINESS_TIMEZONE,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(now).map((p) => [p.type, p.value])
  );
  return {
    dateString: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour) + Number(parts.minute) / 60,
  };
}

// Local calendar date (as picked in the calendar) -> 'YYYY-MM-DD'.
export function toDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isClosedDate(date) {
  const full = toDateString(date);
  return CLOSED_DATES.includes(full) || CLOSED_DATES.includes(full.slice(5));
}

// Slots that can still be booked on the given date.
export function availableSlots(date, now = new Date()) {
  if (!date || isClosedDate(date)) return [];
  const { dateString: today, hour } = businessNow(now);
  const day = toDateString(date);
  if (day < today) return [];
  if (day > today) return TIME_SLOTS;
  return TIME_SLOTS.filter((slot) => hour < slot.startHour);
}

export function isDateUnavailable(date, now = new Date()) {
  return availableSlots(date, now).length === 0;
}

export function firstAvailableDate(now = new Date()) {
  const { dateString } = businessNow(now);
  const [y, m, d] = dateString.split('-').map(Number);
  for (let i = 0; i < 60; i++) {
    const candidate = new Date(y, m - 1, d + i);
    if (!isDateUnavailable(candidate, now)) return candidate;
  }
  return null;
}
