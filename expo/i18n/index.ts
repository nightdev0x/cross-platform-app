import { useStore } from "@/mock/store";
import type { Lang } from "@/services/types";

import { ar } from "./ar";
import { en } from "./en";

export type Key = keyof typeof en;
const tables: Record<Lang, Record<Key, string>> = { en, ar };

// Bidi isolates: keep a username, a number or a name in another script from reordering the sentence around it.
const LRI = "\u2066";
const FSI = "\u2068";
const PDI = "\u2069";
/** Always left to right: usernames, emails, numbers, times. */
export const ltr = (s: string | number) => `${LRI}${s}${PDI}`;
/** Direction taken from the text itself: names and other people's words. */
export const iso = (s: string) => `${FSI}${s}${PDI}`;
export const handle = (username: string) => ltr(`@${username}`);
export const hasArabic = (s: string) => /[\u0600-\u06FF]/.test(s);

export function translate(lang: Lang, key: Key, vars?: Record<string, string | number>): string {
  let out: string = tables[lang][key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(typeof v === "number" ? ltr(v) : v);
  return out;
}

export function useI18n() {
  const lang = useStore((s) => s.settings.language);
  return {
    lang,
    rtl: lang === "ar",
    t: (key: Key, vars?: Record<string, string | number>) => translate(lang, key, vars),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const months: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
};
const weekdays: Record<Lang, string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
};

/** 12-hour clock with Western digits in both languages. */
export function clock(lang: Lang, at: number): string {
  const d = new Date(at);
  const h = d.getHours();
  const suffix = lang === "ar" ? (h < 12 ? "ص" : "م") : h < 12 ? "AM" : "PM";
  return `${ltr(`${h % 12 || 12}:${pad(d.getMinutes())}`)} ${suffix}`;
}

/** Today, Yesterday, a weekday within the week, otherwise the date. */
export function dayLabel(lang: Lang, at: number): string {
  const d = new Date(at);
  const now = new Date();
  if (sameDay(d, now)) return translate(lang, "common.today");
  const yesterday = new Date(now.getTime() - 86_400_000);
  if (sameDay(d, yesterday)) return translate(lang, "common.yesterday");
  if (now.getTime() - at < 6 * 86_400_000) return weekdays[lang][d.getDay()];
  return dateLabel(lang, at, d.getFullYear() !== now.getFullYear());
}

export function dateLabel(lang: Lang, at: number, withYear = true): string {
  const d = new Date(at);
  const day = ltr(d.getDate());
  const month = months[lang][d.getMonth()];
  const core = lang === "ar" ? `${day} ${month}` : `${month} ${day}`;
  return withYear ? `${core}${lang === "ar" ? " " : ", "}${ltr(d.getFullYear())}` : core;
}

export function monthYear(lang: Lang, at: number): string {
  const d = new Date(at);
  return `${months[lang][d.getMonth()]} ${ltr(d.getFullYear())}`;
}

/** The short stamp in a list row: the time today, otherwise the day. */
export function listStamp(lang: Lang, at: number): string {
  return sameDay(new Date(at), new Date()) ? clock(lang, at) : dayLabel(lang, at);
}

/** 1:05 or 1:02:05. */
export function duration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return ltr(h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`);
}

export function lastActiveLabel(lang: Lang, at: number): string {
  const mins = Math.max(1, Math.round((Date.now() - at) / 60_000));
  if (mins < 60) return translate(lang, "presence.minutesAgo", { n: mins });
  if (mins < 24 * 60) return translate(lang, "presence.hoursAgo", { n: Math.round(mins / 60) });
  return translate(lang, "presence.onDay", { day: dayLabel(lang, at) });
}
