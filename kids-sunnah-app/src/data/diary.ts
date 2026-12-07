// The daily Sunnah diary: the sunnahs a child can actually DO each day, taken from the
// cards of the 5 stops (same book references). Grouped by time of day.

import { l, type L } from '../i18n';

export type DiaryItem = { id: string; stop: string; icon: string; label: L; ref: string };

export const DIARY: DiaryItem[] = [
  // 🌅 waking up
  { id: 'w_rub', stop: 'wake', icon: '😊', label: l('اُٹھ کر آنکھیں ملیں اور چہرے پر ہاتھ پھیرا', 'Rubbed my eyes and face when I woke up', 'مسحتُ عينيّ ووجهي عند الاستيقاظ'), ref: 'صحیح بخاری، جلد 2، حدیث 1198' },
  { id: 'w_dua', stop: 'wake', icon: '🤲', label: l('اُٹھنے کی دعا پڑھی', 'Said the waking-up dua', 'قرأتُ دعاء الاستيقاظ'), ref: 'صحیح بخاری، جلد 7، حدیث 6324' },
  { id: 'w_miswak', stop: 'wake', icon: '🪥', label: l('اُٹھ کر مسواک کی', 'Used the miswak after waking up', 'استعملتُ السواك بعد الاستيقاظ'), ref: 'صحیح بخاری، جلد 1، حدیث 245' },
  // 🪥 miswak
  { id: 'm_wudu', stop: 'miswak', icon: '🪥', label: l('وضو میں مسواک کی', 'Used the miswak in wudu', 'استعملتُ السواك في الوضوء'), ref: 'صحیح مسلم، جلد 1، حدیث 595' },
  { id: 'm_home', stop: 'miswak', icon: '🏠', label: l('گھر آ کر سب سے پہلے مسواک کی', 'Used the miswak first thing when I came home', 'استعملتُ السواك أول ما دخلتُ البيت'), ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، مسواک کی سنتیں' },
  // 💧 wudu
  { id: 'u_bismillah', stop: 'wudu', icon: '🤲', label: l('نیت کر کے بسم اللہ سے وضو شروع کیا', 'Started wudu with intention and Bismillah', 'بدأتُ الوضوء بالنية والبسملة'), ref: 'سنن نسائی، جلد 1، حدیث 76' },
  { id: 'u_right', stop: 'wudu', icon: '👉', label: l('وضو دائیں طرف سے شروع کیا', 'Began wudu with the right side', 'بدأتُ الوضوء باليمين'), ref: 'صحیح بخاری، جلد 1، حدیث 167' },
  { id: 'u_water', stop: 'wudu', icon: '🚰', label: l('وضو میں پانی بچایا، نل بند رکھا', 'Saved water in wudu and kept the tap off', 'وفّرتُ الماء في الوضوء وأغلقتُ الصنبور'), ref: 'صحیح بخاری، جلد 1، حدیث 201' },
  { id: 'u_dua', stop: 'wudu', icon: '☝️', label: l('وضو کے بعد کلمہ شہادت پڑھا', 'Said the Shahadah after wudu', 'قلتُ الشهادتين بعد الوضوء'), ref: 'سنن ابوداؤد، جلد 1، حدیث 169' },
  // 🍽️ eating
  { id: 'e_wash', stop: 'eat', icon: '🧼', label: l('کھانے سے پہلے اور بعد ہاتھ دھوئے', 'Washed my hands before and after eating', 'غسلتُ يديّ قبل الطعام وبعده'), ref: 'جامع ترمذی، جلد 1، حدیث 1906' },
  { id: 'e_bismillah', stop: 'eat', icon: '🤲', label: l('بسم اللہ پڑھ کر کھانا شروع کیا', 'Said Bismillah before eating', 'سمّيتُ الله قبل الطعام'), ref: 'صحیح بخاری، جلد 7، حدیث 5376' },
  { id: 'e_right', stop: 'eat', icon: '🫱', label: l('دائیں ہاتھ سے اور اپنے سامنے سے کھایا', 'Ate with my right hand, from in front of me', 'أكلتُ بيميني ومما يليني'), ref: 'صحیح بخاری، جلد 7، حدیث 5376' },
  { id: 'e_sit', stop: 'eat', icon: '🍽️', label: l('دسترخوان پر بیٹھ کر کھایا', 'Ate sitting at the dastarkhwan', 'أكلتُ جالسًا على السُّفرة'), ref: 'صحیح بخاری، جلد 7، حدیث 5386' },
  { id: 'e_nofault', stop: 'eat', icon: '🙂', label: l('کھانے میں عیب نہیں نکالا', 'Didn’t complain about the food', 'لم أَعِب الطعام'), ref: 'صحیح بخاری، جلد 7، حدیث 5409' },
  { id: 'e_dua', stop: 'eat', icon: '🤲', label: l('کھانے کے بعد دعا پڑھی', 'Said the dua after eating', 'قرأتُ الدعاء بعد الطعام'), ref: 'سنن ابوداؤد، جلد 3، حدیث 450' },
  // 🌙 sleeping
  { id: 's_wudu', stop: 'sleep', icon: '💧', label: l('باوضو ہو کر سویا', 'Slept with wudu', 'نمتُ على وضوء'), ref: 'صحیح بخاری، جلد 7، حدیث 6311' },
  { id: 's_dust', stop: 'sleep', icon: '🛏️', label: l('سونے سے پہلے بستر جھاڑا', 'Dusted my bed before sleeping', 'نفضتُ فراشي قبل النوم'), ref: 'صحیح بخاری، جلد 7، حدیث 6320' },
  { id: 's_quls', stop: 'sleep', icon: '📖', label: l('تینوں قُل پڑھ کر جسم پر ہاتھ پھیرا', 'Read the three Quls and wiped over my body', 'قرأتُ المعوذات ومسحتُ جسدي'), ref: 'صحیح بخاری، جلد 6، حدیث 5017' },
  { id: 's_kursi', stop: 'sleep', icon: '🛡️', label: l('آیت الکرسی پڑھی', 'Read Ayat al-Kursi', 'قرأتُ آية الكرسي'), ref: 'صحیح بخاری، جلد 3، حدیث 2311' },
  { id: 's_tasbeeh', stop: 'sleep', icon: '📿', label: l('تسبیحِ فاطمہ پڑھی', 'Said the Tasbih of Fatimah', 'سبّحتُ تسبيح فاطمة'), ref: 'صحیح بخاری، جلد 4، حدیث 3113' },
  { id: 's_dua', stop: 'sleep', icon: '🤲', label: l('سونے کی دعا پڑھی', 'Said the sleeping dua', 'قرأتُ دعاء النوم'), ref: 'صحیح بخاری، جلد 7، حدیث 6312' },
  { id: 's_right', stop: 'sleep', icon: '🌙', label: l('دائیں کروٹ پر سویا', 'Slept on my right side', 'نمتُ على جنبي الأيمن'), ref: 'صحیح بخاری، جلد 7، حدیث 6310' },
  { id: 's_forgive', stop: 'sleep', icon: '💚', label: l('سونے سے پہلے سب کو معاف کیا', 'Forgave everyone before sleeping', 'سامحتُ الجميع قبل النوم'), ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، سوتے وقت کی سنتیں' },
];

export const GROUPS: { stop: string; icon: string; title: L }[] = [
  { stop: 'wake', icon: '🌅', title: l('صبح اُٹھ کر', 'Waking up', 'عند الاستيقاظ') },
  { stop: 'miswak', icon: '🪥', title: l('مسواک', 'Miswak', 'السواك') },
  { stop: 'wudu', icon: '💧', title: l('وضو', 'Wudu', 'الوضوء') },
  { stop: 'eat', icon: '🍽️', title: l('کھانا', 'Eating', 'الطعام') },
  { stop: 'sleep', icon: '🌙', title: l('سوتے وقت', 'Bedtime', 'عند النوم') },
];

// Same sunnah for everyone on the same date, changes every day.
export function sunnahOfDay(date: string): DiaryItem {
  let h = 0;
  for (const ch of date) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return DIARY[h % DIARY.length];
}

// ---------- badges ----------
// Badges reward CONSISTENCY: the number of parent-confirmed days for a sunnah (or group).
export type BadgeStats = {
  confirmedDays: number;              // days with at least one confirmed sunnah
  fullDays: number;                   // days with every sunnah of the diary confirmed
  total: number;                      // all confirmed sunnahs ever
  sotdDone: number;                   // days the "sunnah of the day" was confirmed
  daysWith: (ids: string[]) => number; // days on which ALL of these ids were confirmed
  daysWithAny: (ids: string[]) => number;
};

export type Badge = { id: string; icon: string; name: L; how: L; goal: number; value: (s: BadgeStats) => number };

const ids = (stop: string) => DIARY.filter((d) => d.stop === stop).map((d) => d.id);

export const BADGES: Badge[] = [
  { id: 'first', icon: '🌱', name: l('پہلا قدم', 'First step', 'الخطوة الأولى'), how: l('پہلا دن مکمل', 'Your first confirmed day', 'أول يوم مؤكَّد'), goal: 1, value: (s) => s.confirmedDays },
  { id: 'morning', icon: '🌅', name: l('صبح کا ستارہ', 'Morning Star', 'نجمة الصباح'), how: l('7 دن اُٹھنے کی دعا', 'Waking-up dua on 7 days', 'دعاء الاستيقاظ 7 أيام'), goal: 7, value: (s) => s.daysWith(['w_dua']) },
  { id: 'miswak', icon: '🪥', name: l('مسواک اسٹار', 'Miswak Star', 'نجم السواك'), how: l('7 دن مسواک', 'Miswak on 7 days', 'السواك 7 أيام'), goal: 7, value: (s) => s.daysWithAny(['w_miswak', 'm_wudu', 'm_home']) },
  { id: 'wudu', icon: '💧', name: l('وضو ہیرو', 'Wudu Hero', 'بطل الوضوء'), how: l('7 دن وضو کے بعد کلمہ شہادت', 'Shahadah after wudu on 7 days', 'الشهادتان بعد الوضوء 7 أيام'), goal: 7, value: (s) => s.daysWith(['u_dua']) },
  { id: 'water', icon: '🚰', name: l('پانی کا محافظ', 'Water Saver', 'حارس الماء'), how: l('7 دن وضو میں پانی بچایا', 'Saved water in wudu on 7 days', 'وفّر الماء 7 أيام'), goal: 7, value: (s) => s.daysWith(['u_water']) },
  { id: 'table', icon: '🍽️', name: l('دسترخوان کا ادب', 'Table Manners', 'آداب المائدة'), how: l('7 دن بسم اللہ اور دایاں ہاتھ', 'Bismillah and right hand on 7 days', 'البسملة واليمين 7 أيام'), goal: 7, value: (s) => s.daysWith(['e_bismillah', 'e_right']) },
  { id: 'night', icon: '🌙', name: l('رات کا محافظ', 'Night Guardian', 'حارس الليل'), how: l('7 دن سونے کی دعا اور دائیں کروٹ', 'Sleeping dua and right side on 7 days', 'دعاء النوم والجنب الأيمن 7 أيام'), goal: 7, value: (s) => s.daysWith(['s_dua', 's_right']) },
  { id: 'kursi', icon: '🛡️', name: l('آیت الکرسی کا ساتھی', 'Ayat al-Kursi Friend', 'رفيق آية الكرسي'), how: l('7 دن آیت الکرسی', 'Ayat al-Kursi on 7 days', 'آية الكرسي 7 أيام'), goal: 7, value: (s) => s.daysWith(['s_kursi']) },
  { id: 'challenge', icon: '🎯', name: l('چیلنج چیمپئن', 'Challenge Champion', 'بطل التحدي'), how: l('7 بار سنتِ دن مکمل', 'Sunnah of the day done 7 times', 'سنة اليوم 7 مرات'), goal: 7, value: (s) => s.sotdDone },
  { id: 'week', icon: '📅', name: l('پورا ہفتہ', 'Whole Week', 'أسبوع كامل'), how: l('7 دن ڈائری مکمل', 'Diary filled on 7 days', 'المذكرة 7 أيام'), goal: 7, value: (s) => s.confirmedDays },
  { id: 'full', icon: '🌟', name: l('سنتوں بھرا دن', 'A Day Full of Sunnah', 'يوم مليء بالسنن'), how: l('ایک دن ساری سنتیں', 'Every sunnah in one day', 'كل السنن في يوم واحد'), goal: 1, value: (s) => s.fullDays },
  { id: 's50', icon: '🥉', name: l('50 سنتیں', '50 Sunnahs', '50 سنة'), how: l('کل 50 سنتیں', '50 sunnahs in total', '50 سنة إجمالًا'), goal: 50, value: (s) => s.total },
  { id: 's150', icon: '🥈', name: l('150 سنتیں', '150 Sunnahs', '150 سنة'), how: l('کل 150 سنتیں', '150 sunnahs in total', '150 سنة إجمالًا'), goal: 150, value: (s) => s.total },
  { id: 's500', icon: '🥇', name: l('500 سنتیں', '500 Sunnahs', '500 سنة'), how: l('کل 500 سنتیں', '500 sunnahs in total', '500 سنة إجمالًا'), goal: 500, value: (s) => s.total },
  { id: 'month', icon: '🏆', name: l('سنت کا مہینہ', 'Month of Sunnah', 'شهر السنة'), how: l('30 دن ڈائری مکمل', 'Diary filled on 30 days', 'المذكرة 30 يومًا'), goal: 30, value: (s) => s.confirmedDays },
];

export const groupIds = ids;
