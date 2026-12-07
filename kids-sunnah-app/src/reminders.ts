// Reminders.
//  - Inside the Android/iOS app (Capacitor), real daily phone notifications are scheduled
//    with the LocalNotifications plugin (added when the app is packaged).
//  - In a browser, a page cannot wake itself up, so we (a) show a reminder banner inside
//    the app around the chosen time and (b) fire a browser notification while the app is open.
import type { Settings } from './progress';

type LocalNotificationsPlugin = {
  requestPermissions: () => Promise<{ display: string }>;
  cancel: (o: { notifications: { id: number }[] }) => Promise<void>;
  schedule: (o: { notifications: unknown[] }) => Promise<void>;
};
const native = (): LocalNotificationsPlugin | undefined =>
  (window as unknown as { Capacitor?: { Plugins?: { LocalNotifications?: LocalNotificationsPlugin } } }).Capacitor?.Plugins?.LocalNotifications;

export const remindersAreNative = () => !!native();

export type ReminderText = { morning: { title: string; body: string }; night: { title: string; body: string } };

const IDS = { morning: 101, night: 102 };
let timers: number[] = [];

const hm = (t: string) => t.split(':').map(Number) as [number, number];

export async function applyReminders(s: Settings, text: ReminderText) {
  timers.forEach(clearTimeout);
  timers = [];
  const ln = native();
  if (ln) {
    await ln.cancel({ notifications: [{ id: IDS.morning }, { id: IDS.night }] }).catch(() => {});
    const list = (['morning', 'night'] as const)
      .filter((k) => s[k].on)
      .map((k) => {
        const [hour, minute] = hm(s[k].time);
        return { id: IDS[k], title: text[k].title, body: text[k].body, schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true } };
      });
    if (list.length) {
      const perm = await ln.requestPermissions().catch(() => ({ display: 'denied' }));
      if (perm.display === 'granted') await ln.schedule({ notifications: list }).catch(() => {});
    }
    return;
  }
  // Browser: notify while the app stays open.
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  for (const k of ['morning', 'night'] as const) {
    if (!s[k].on) continue;
    const [h, m] = hm(s[k].time);
    const at = new Date();
    at.setHours(h, m, 0, 0);
    if (at.getTime() <= Date.now()) at.setDate(at.getDate() + 1);
    const ms = at.getTime() - Date.now();
    if (ms < 2 ** 31 - 1) timers.push(window.setTimeout(() => { try { new Notification(text[k].title, { body: text[k].body, icon: 'brand/icon-192.png' }); } catch { /* blocked */ } }, ms));
  }
}

export async function askBrowserPermission(): Promise<boolean> {
  if (native()) return true;
  if (!('Notification' in window)) return false;
  try {
    return (await Notification.requestPermission()) === 'granted';
  } catch {
    return false;
  }
}

// Which in-app banner to show now: from the reminder time for 3 hours.
export function dueBanner(s: Settings, now = new Date()): 'morning' | 'night' | null {
  const mins = now.getHours() * 60 + now.getMinutes();
  for (const k of ['morning', 'night'] as const) {
    if (!s[k].on) continue;
    const [h, m] = hm(s[k].time);
    const start = h * 60 + m;
    if (mins >= start && mins < start + 180) return k;
  }
  return null;
}
