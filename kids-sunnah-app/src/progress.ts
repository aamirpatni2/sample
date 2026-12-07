// All progress lives on the device (localStorage): no accounts, no tracking. Fits the
// Google Play Families / Apple Kids rules.
import { DIARY, BADGES, sunnahOfDay, type BadgeStats } from './data/diary';

const KEY = 'ekdin.v1';

export type DayLog = {
  marked: string[];        // sunnahs the child tapped "I did it"
  confirmed?: string[];    // sunnahs a parent confirmed (set = day reviewed)
};

export type Reminder = { on: boolean; time: string }; // time "HH:MM"
export type Settings = { childName: string; morning: Reminder; night: Reminder };

export type Progress = {
  stars: Record<string, number>;   // stopId -> best stars from the game (0-3)
  diary: Record<string, DayLog>;   // 'YYYY-MM-DD' -> that day's log
  badgesSeen: string[];            // badges already celebrated
  settings: Settings;
};

export const defaultSettings = (): Settings => ({
  childName: '',
  morning: { on: false, time: '07:00' },
  night: { on: false, time: '20:30' },
});

const empty = (): Progress => ({ stars: {}, diary: {}, badgesSeen: [], settings: defaultSettings() });

export function load(): Progress {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    const p = { ...empty(), ...raw, settings: { ...defaultSettings(), ...(raw.settings || {}) } };
    delete (p as Record<string, unknown>).habits; // old per-stop tracker (prototype v0.1)
    return p;
  } catch {
    return empty();
  }
}

export function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable: keep playing without saving */ }
}

export const dayKey = (d: Date) => d.toLocaleDateString('en-CA'); // YYYY-MM-DD, local date
export const today = () => dayKey(new Date());
export const addDays = (k: string, n: number) => {
  const [y, m, d] = k.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
};

export const confirmedOn = (p: Progress, k: string) => p.diary[k]?.confirmed || [];

// Stars a confirmed day earns: 1 per sunnah, the sunnah of the day counts double.
export function dayStars(p: Progress, k: string) {
  const c = confirmedOn(p, k);
  return c.length + (c.includes(sunnahOfDay(k).id) ? 1 : 0);
}

export function totalStars(p: Progress) {
  const game = Object.values(p.stars).reduce((a, b) => a + b, 0);
  const diary = Object.keys(p.diary).reduce((a, k) => a + dayStars(p, k), 0);
  return game + diary;
}

// Days in a row with at least one confirmed sunnah. Today only counts once confirmed,
// so the streak isn't "lost" during the day.
export function streak(p: Progress): number {
  let k = today();
  if (!confirmedOn(p, k).length) k = addDays(k, -1);
  let n = 0;
  while (confirmedOn(p, k).length) { n++; k = addDays(k, -1); }
  return n;
}

export function stats(p: Progress): BadgeStats {
  const days = Object.keys(p.diary).filter((k) => confirmedOn(p, k).length);
  const sets = days.map((k) => new Set(confirmedOn(p, k)));
  return {
    confirmedDays: days.length,
    fullDays: sets.filter((s) => DIARY.every((d) => s.has(d.id))).length,
    total: sets.reduce((a, s) => a + s.size, 0),
    sotdDone: days.filter((k) => confirmedOn(p, k).includes(sunnahOfDay(k).id)).length,
    daysWith: (ids) => sets.filter((s) => ids.every((i) => s.has(i))).length,
    daysWithAny: (ids) => sets.filter((s) => ids.some((i) => s.has(i))).length,
  };
}

export const unlockedBadges = (p: Progress) => {
  const s = stats(p);
  return BADGES.filter((b) => b.value(s) >= b.goal).map((b) => b.id);
};

// The 7 days ending today, for the weekly certificate.
export function weekSummary(p: Progress) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6));
  const counts = days.map((k) => confirmedOn(p, k).length);
  const perItem = new Map<string, number>();
  for (const k of days) for (const id of confirmedOn(p, k)) perItem.set(id, (perItem.get(id) || 0) + 1);
  const top = [...perItem.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => id);
  return { days, counts, total: counts.reduce((a, b) => a + b, 0), activeDays: counts.filter(Boolean).length, top };
}
