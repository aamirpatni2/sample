// All progress lives on the device (localStorage): no accounts, no tracking. Fits the
// Google Play Families / Apple Kids rules.
const KEY = 'ekdin.v1';

export type Progress = {
  stars: Record<string, number>;               // stopId -> best stars from the game (0-3)
  habits: Record<string, string[]>;            // 'YYYY-MM-DD' -> stopIds a parent confirmed
};

const empty = (): Progress => ({ stars: {}, habits: {} });

export function load(): Progress {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return empty();
  }
}

export function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable: keep playing without saving */ }
}

export const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

export function streak(p: Progress): number {
  let n = 0;
  const d = new Date();
  // today counts if done; otherwise start from yesterday so the streak isn't "lost" mid-day
  if (!(p.habits[today()]?.length)) d.setDate(d.getDate() - 1);
  for (;;) {
    const k = d.toLocaleDateString('en-CA');
    if (!p.habits[k]?.length) return n;
    n++;
    d.setDate(d.getDate() - 1);
  }
}
