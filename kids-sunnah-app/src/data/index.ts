// The whole book, in the order of a day, grouped into sections for the day map.
import { l, type L } from '../i18n';
import { STOPS as FIRST, type Stop } from './stops';
import { BATCH1 } from './batch1';
import { BATCH2 } from './batch2';
import { BATCH3A } from './batch3a';
import { BATCH3B } from './batch3b';

const ALL: Record<string, Stop> = Object.fromEntries([...FIRST, ...BATCH1, ...BATCH2, ...BATCH3A, ...BATCH3B].map((s) => [s.id, s]));

export type Section = { id: string; icon: string; title: L; stops: string[] };

export const SECTIONS: Section[] = [
  { id: 'morning', icon: '🌅', title: l('صبح', 'Morning', 'الصباح'), stops: ['wake', 'miswak', 'washroom', 'wudu'] },
  { id: 'purity', icon: '💧', title: l('پاکی', 'Purity', 'الطهارة'), stops: ['ghusl', 'tayammum'] },
  { id: 'ready', icon: '👕', title: l('تیاری', 'Getting ready', 'الاستعداد'), stops: ['clothes', 'hair', 'shoes'] },
  { id: 'prayer', icon: '🕌', title: l('مسجد اور نماز', 'Masjid and prayer', 'المسجد والصلاة'), stops: ['masjid', 'adhan', 'sutrah', 'salah', 'salah_more', 'girls_salah', 'chair', 'jumma'] },
  { id: 'food', icon: '🍽️', title: l('کھانا پینا', 'Food and drink', 'الطعام والشراب'), stops: ['eat', 'water'] },
  { id: 'people', icon: '🤝', title: l('لوگوں کے ساتھ', 'With people', 'مع الناس'), stops: ['people', 'home', 'guests', 'sneeze', 'yawn'] },
  { id: 'night', icon: '🌙', title: l('رات', 'Night', 'الليل'), stops: ['sleep'] },
].map((s) => ({ ...s, stops: s.stops.filter((id) => ALL[id]) }));

export const STOPS: Stop[] = SECTIONS.flatMap((s) => s.stops.map((id) => ALL[id]));
export type { Stop };
