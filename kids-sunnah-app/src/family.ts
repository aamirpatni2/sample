// Family: several children, each with their own progress. Stored on the device for now;
// when Firebase login is connected, this same object is synced to the parent's account.
import { load as loadSingle, defaultSettings, weekSummary, type Progress } from './progress';

export type Gender = 'boy' | 'girl';
export type Child = { id: string; name: string; age: number; gender: Gender; avatar: string };

export type Family = {
  children: Child[];
  active: string | null;          // id of the child using the app now
  data: Record<string, Progress>; // child id -> progress
  unlocked: boolean;              // paid version unlocked (set by the store purchase)
  goal: number;                   // family goal: sunnahs together this month
};

const KEY = 'ekdin.family.v1';

// TESTING PERIOD: every feature is unlocked for everyone so the client can check the whole app.
// Before launch set this to false; the free/paid lock then works from the store purchase.
// Add ?free to the address to preview the free version during testing.
export const TEST_MODE = typeof location === 'undefined' || !new URLSearchParams(location.search).has('free');
export const AVATARS = ['🧒', '👦', '👧', '🧕', '👶', '🦁', '🐱', '🐼', '🦋', '🌙', '⭐', '🌸'];
export const FREE_STOPS = ['wake', 'miswak', 'wudu', 'eat', 'sleep'];
export const FREE_CHILDREN = 1;
/** Client rule: at most 4 children per parent account (not advertised in the UI). */
export const MAX_CHILDREN = 4;

export const emptyProgress = (): Progress => ({ stars: {}, diary: {}, badgesSeen: [], settings: defaultSettings() });

export function loadFamily(): Family {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const f = { goal: 300, unlocked: false, ...JSON.parse(raw) }; f.unlocked = TEST_MODE; return f; }
  } catch { /* ignore */ }
  // Migrate the single-child progress of earlier versions into a first child.
  const old = loadSingle();
  const hasOld = Object.keys(old.diary).length || Object.keys(old.stars).length;
  if (hasOld) {
    const id = newId();
    return {
      children: [{ id, name: old.settings.childName || '', age: 7, gender: 'boy', avatar: '🧒' }],
      active: id, data: { [id]: old }, unlocked: TEST_MODE, goal: 300,
    };
  }
  return { children: [], active: null, data: {}, unlocked: TEST_MODE, goal: 300 };
}

export function saveFamily(f: Family) {
  try { localStorage.setItem(KEY, JSON.stringify(f)); } catch { /* storage unavailable */ }
}

export const newId = () => Math.random().toString(36).slice(2, 10);

// Weekly scoreboard: confirmed sunnahs in the last 7 days per child.
export function scoreboard(f: Family) {
  return f.children
    .map((c) => ({ child: c, week: weekSummary(f.data[c.id] || emptyProgress()).total }))
    .sort((a, b) => b.week - a.week);
}

// Family goal: all children's confirmed sunnahs this calendar month.
export function familyMonthTotal(f: Family) {
  const prefix = new Date().toLocaleDateString('en-CA').slice(0, 7);
  let n = 0;
  for (const c of f.children) {
    const p = f.data[c.id];
    if (!p) continue;
    for (const [k, d] of Object.entries(p.diary)) if (k.startsWith(prefix)) n += d.confirmed?.length || 0;
  }
  return n;
}
