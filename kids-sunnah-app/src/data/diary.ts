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
  // 🚪 washroom
  { id: 'b_dua', stop: 'washroom', icon: '🚪', label: l('بیت الخلاء کی دعا پڑھی، بایاں پاؤں پہلے رکھا', 'Said the washroom dua and stepped in with my left foot', 'قرأتُ دعاء الخلاء ودخلتُ باليسرى'), ref: 'صحیح بخاری، جلد 1، حدیث 142' },
  // 💧 wudu
  { id: 'u_bismillah', stop: 'wudu', icon: '🤲', label: l('نیت کر کے بسم اللہ سے وضو شروع کیا', 'Started wudu with intention and Bismillah', 'بدأتُ الوضوء بالنية والبسملة'), ref: 'سنن نسائی، جلد 1، حدیث 76' },
  { id: 'u_right', stop: 'wudu', icon: '👉', label: l('وضو دائیں طرف سے شروع کیا', 'Began wudu with the right side', 'بدأتُ الوضوء باليمين'), ref: 'صحیح بخاری، جلد 1، حدیث 167' },
  { id: 'u_water', stop: 'wudu', icon: '🚰', label: l('وضو میں پانی بچایا، نل بند رکھا', 'Saved water in wudu and kept the tap off', 'وفّرتُ الماء في الوضوء وأغلقتُ الصنبور'), ref: 'صحیح بخاری، جلد 1، حدیث 201' },
  { id: 'u_dua', stop: 'wudu', icon: '☝️', label: l('وضو کے بعد کلمہ شہادت پڑھا', 'Said the Shahadah after wudu', 'قلتُ الشهادتين بعد الوضوء'), ref: 'سنن ابوداؤد، جلد 1، حدیث 169' },
  // 👕 getting ready
  { id: 'c_right', stop: 'clothes', icon: '👕', label: l('کپڑے دائیں طرف سے پہنے', 'Got dressed starting with the right side', 'لبستُ ثيابي باليمين'), ref: 'صحیح بخاری، جلد 1، حدیث 168' },
  { id: 'hr_comb', stop: 'hair', icon: '💇', label: l('کنگھا دائیں طرف سے کیا', 'Combed my hair starting from the right', 'سرّحتُ شعري بدءًا باليمين'), ref: 'صحیح بخاری، جلد 7، حدیث 5926' },
  { id: 'sh_right', stop: 'shoes', icon: '👟', label: l('دایاں جوتا پہلے پہنا', 'Put my right shoe on first', 'لبستُ الحذاء الأيمن أولًا'), ref: 'صحیح بخاری، جلد 7، حدیث 5854' },
  // 🕌 masjid and prayer
  { id: 'q_adhan', stop: 'adhan', icon: '📢', label: l('اذان کا جواب دیا اور بعد کی دعا پڑھی', 'Replied to the adhan and said the dua after it', 'أجبتُ الأذان وقرأتُ الدعاء بعده'), ref: 'صحیح بخاری، جلد 1، حدیث 614' },
  { id: 'q_masjid', stop: 'masjid', icon: '🕌', label: l('مسجد میں دایاں پاؤں اور دعا کے ساتھ داخل ہوا', 'Entered the masjid with my right foot and the dua', 'دخلتُ المسجد باليمنى والدعاء'), ref: 'صحیح مسلم، جلد 1، حدیث 1649' },
  { id: 'q_salah', stop: 'salah', icon: '🧎', label: l('سکون سے سنت کے مطابق نماز پڑھی', 'Prayed calmly the Sunnah way', 'صلّيتُ بطمأنينة على السنة'), ref: 'صحیح مسلم، جلد 1، حدیث 1110' },
  { id: 'q_tasbeeh', stop: 'salah_more', icon: '📿', label: l('نماز کے بعد تسبیح پڑھی', 'Said the tasbih after prayer', 'سبّحتُ بعد الصلاة'), ref: 'صحیح بخاری، جلد 2، حدیث 843' },
  // 🍽️ eating
  { id: 'e_wash', stop: 'eat', icon: '🧼', label: l('کھانے سے پہلے اور بعد ہاتھ دھوئے', 'Washed my hands before and after eating', 'غسلتُ يديّ قبل الطعام وبعده'), ref: 'جامع ترمذی، جلد 1، حدیث 1906' },
  { id: 'e_bismillah', stop: 'eat', icon: '🤲', label: l('بسم اللہ پڑھ کر کھانا شروع کیا', 'Said Bismillah before eating', 'سمّيتُ الله قبل الطعام'), ref: 'صحیح بخاری، جلد 7، حدیث 5376' },
  { id: 'e_right', stop: 'eat', icon: '🫱', label: l('دائیں ہاتھ سے اور اپنے سامنے سے کھایا', 'Ate with my right hand, from in front of me', 'أكلتُ بيميني ومما يليني'), ref: 'صحیح بخاری، جلد 7، حدیث 5376' },
  { id: 'e_sit', stop: 'eat', icon: '🍽️', label: l('دسترخوان پر بیٹھ کر کھایا', 'Ate sitting at the dastarkhwan', 'أكلتُ جالسًا على السُّفرة'), ref: 'صحیح بخاری، جلد 7، حدیث 5386' },
  { id: 'e_nofault', stop: 'eat', icon: '🙂', label: l('کھانے میں عیب نہیں نکالا', 'Didn’t complain about the food', 'لم أَعِب الطعام'), ref: 'صحیح بخاری، جلد 7، حدیث 5409' },
  { id: 'e_dua', stop: 'eat', icon: '🤲', label: l('کھانے کے بعد دعا پڑھی', 'Said the dua after eating', 'قرأتُ الدعاء بعد الطعام'), ref: 'سنن ابوداؤد، جلد 3، حدیث 450' },
  // 🥛 water
  { id: 'd_sunnah', stop: 'water', icon: '🥛', label: l('بیٹھ کر، دائیں ہاتھ سے، تین سانس میں پانی پیا', 'Drank water sitting, with my right hand, in three breaths', 'شربتُ جالسًا بيميني على ثلاثة أنفاس'), ref: 'صحیح مسلم، جلد 3، حدیث 5233، 5242' },
  // 🤝 people
  { id: 'p_salam', stop: 'people', icon: '👋', label: l('سلام میں پہل کی', 'Said salam first', 'بدأتُ بالسلام'), ref: 'صحیح بخاری، جلد 7، حدیث 6236' },
  { id: 'p_smile', stop: 'people', icon: '😊', label: l('مسکرا کر لوگوں سے ملا', 'Met people with a smile', 'لقيتُ الناس مبتسمًا'), ref: 'صحیح مسلم، جلد 3، حدیث 6633' },
  { id: 'h_salam', stop: 'home', icon: '🏡', label: l('گھر میں سلام کر کے داخل ہوا', 'Said salam when I came home', 'سلّمتُ عند دخول البيت'), ref: 'سنن ابوداؤد، جلد 3، حدیث 1657' },
  { id: 'sn_hamd', stop: 'sneeze', icon: '🤧', label: l('چھینک پر الحمد للہ کہا (یا جواب دیا)', 'Said Alhamdulillah when I sneezed (or replied)', 'قلتُ الحمد لله عند العطاس (أو شمّتُ)'), ref: 'سنن ابوداؤد، جلد 3، حدیث 1596' },
  { id: 'y_cover', stop: 'yawn', icon: '🥱', label: l('جمائی آئی تو منہ ڈھانپا', 'Covered my mouth when I yawned', 'غطّيتُ فمي عند التثاؤب'), ref: 'سنن ابوداؤد، جلد 3، حدیث 1592' },
  // 💎 good character
  { id: 'g_help', stop: 'homelife', icon: '🧹', label: l('گھر کے کام میں ہاتھ بٹایا', 'Helped with the housework', 'ساعدتُ في أعمال البيت'), ref: 'صحیح بخاری، جلد 7، حدیث 5363' },
  { id: 'g_kind', stop: 'kindness', icon: '🌱', label: l('کسی انسان یا جانور کے ساتھ بھلائی کی', 'Did a kindness to a person or animal', 'أحسنتُ إلى إنسان أو حيوان'), ref: 'صحیح بخاری، جلد 3، حدیث 2466' },
  { id: 'g_thanks', stop: 'kindness', icon: '🙏', label: l('کسی کا شکریہ ادا کیا', 'Thanked someone', 'شكرتُ أحدًا'), ref: 'سنن ابوداؤد، جلد 3، حدیث 1384' },
  { id: 'g_calm', stop: 'akhlaq', icon: '😌', label: l('غصہ آیا تو صبر کیا', 'Stayed calm when angry', 'صبرتُ عند الغضب'), ref: 'سنن ابوداؤد، جلد 3، حدیث 1355' },
  { id: 'g_dhikr', stop: 'akhlaq', icon: '💎', label: l('سبحان اللہ وبحمدہ، سبحان اللہ العظیم پڑھا', 'Said SubhanAllahi wa bihamdihi, SubhanAllahil ‘azim', 'قلتُ سبحان الله وبحمده سبحان الله العظيم'), ref: 'صحیح بخاری، جلد 8، حدیث 6682' },
  // 🌙 sleeping
  { id: 's_wudu', stop: 'sleep', icon: '💧', label: l('باوضو ہو کر سویا', 'Slept with wudu', 'نمتُ على وضوء'), ref: 'صحیح بخاری، جلد 7، حدیث 6311' },
  { id: 's_four', stop: 'sleep', icon: '💡', label: l('بسم اللہ پڑھ کر لائٹ بند کی، برتن ڈھانکے', 'Said Bismillah, switched off lights, covered dishes', 'قلتُ بسم الله وأطفأتُ الأنوار وغطّيتُ الآنية'), ref: 'صحیح مسلم، جلد 3، حدیث 5214' },
  { id: 's_dust', stop: 'sleep', icon: '🛏️', label: l('سونے سے پہلے بستر جھاڑا', 'Dusted my bed before sleeping', 'نفضتُ فراشي قبل النوم'), ref: 'صحیح بخاری، جلد 7، حدیث 6320' },
  { id: 's_quls', stop: 'sleep', icon: '📖', label: l('تینوں قُل پڑھ کر جسم پر ہاتھ پھیرا', 'Read the three Quls and wiped over my body', 'قرأتُ المعوذات ومسحتُ جسدي'), ref: 'صحیح بخاری، جلد 6، حدیث 5017' },
  { id: 's_kursi', stop: 'sleep', icon: '🛡️', label: l('آیت الکرسی پڑھی', 'Read Ayat al-Kursi', 'قرأتُ آية الكرسي'), ref: 'صحیح بخاری، جلد 3، حدیث 2311' },
  { id: 's_tasbeeh', stop: 'sleep', icon: '📿', label: l('تسبیحِ فاطمہ پڑھی', 'Said the Tasbih of Fatimah', 'سبّحتُ تسبيح فاطمة'), ref: 'صحیح بخاری، جلد 4، حدیث 3113' },
  { id: 's_dua', stop: 'sleep', icon: '🤲', label: l('سونے کی دعا پڑھی', 'Said the sleeping dua', 'قرأتُ دعاء النوم'), ref: 'صحیح بخاری، جلد 7، حدیث 6312' },
  { id: 's_right', stop: 'sleep', icon: '🌙', label: l('دائیں کروٹ پر سویا', 'Slept on my right side', 'نمتُ على جنبي الأيمن'), ref: 'صحیح بخاری، جلد 7، حدیث 6310' },
  { id: 's_forgive', stop: 'sleep', icon: '💚', label: l('سونے سے پہلے سب کو معاف کیا', 'Forgave everyone before sleeping', 'سامحتُ الجميع قبل النوم'), ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، سوتے وقت کی سنتیں' },
];

export const GROUPS: { id: string; icon: string; title: L; stops: string[] }[] = [
  { id: 'morning', icon: '🌅', title: l('صبح', 'Morning', 'الصباح'), stops: ['wake', 'miswak', 'washroom', 'wudu'] },
  { id: 'ready', icon: '👕', title: l('تیاری', 'Getting ready', 'الاستعداد'), stops: ['clothes', 'hair', 'shoes'] },
  { id: 'prayer', icon: '🕌', title: l('مسجد اور نماز', 'Masjid and prayer', 'المسجد والصلاة'), stops: ['masjid', 'adhan', 'sutrah', 'salah', 'salah_more', 'girls_salah', 'chair', 'jumma'] },
  { id: 'food', icon: '🍽️', title: l('کھانا پینا', 'Food and drink', 'الطعام والشراب'), stops: ['eat', 'water'] },
  { id: 'people', icon: '🤝', title: l('لوگوں کے ساتھ', 'With people', 'مع الناس'), stops: ['people', 'home', 'guests', 'sneeze', 'yawn'] },
  { id: 'good', icon: '💎', title: l('اچھے اخلاق', 'Good character', 'حسن الخلق'), stops: ['homelife', 'kindness', 'akhlaq', 'quran'] },
  { id: 'night', icon: '🌙', title: l('رات', 'Night', 'الليل'), stops: ['sleep'] },
];

// A day's sticker: fixed targets, so a "full" day stays reachable as the diary grows.
export const FULL_DAY = 20;
export const GOOD_DAY = 10;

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
  fullDays: number;                   // days with FULL_DAY or more confirmed sunnahs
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
  { id: 'full', icon: '🌟', name: l('سنتوں بھرا دن', 'A Day Full of Sunnah', 'يوم مليء بالسنن'), how: l('ایک دن میں 20 سنتیں', '20 sunnahs in one day', '20 سنة في يوم واحد'), goal: 1, value: (s) => s.fullDays },
  { id: 's50', icon: '🥉', name: l('50 سنتیں', '50 Sunnahs', '50 سنة'), how: l('کل 50 سنتیں', '50 sunnahs in total', '50 سنة إجمالًا'), goal: 50, value: (s) => s.total },
  { id: 's150', icon: '🥈', name: l('150 سنتیں', '150 Sunnahs', '150 سنة'), how: l('کل 150 سنتیں', '150 sunnahs in total', '150 سنة إجمالًا'), goal: 150, value: (s) => s.total },
  { id: 's500', icon: '🥇', name: l('500 سنتیں', '500 Sunnahs', '500 سنة'), how: l('کل 500 سنتیں', '500 sunnahs in total', '500 سنة إجمالًا'), goal: 500, value: (s) => s.total },
  { id: 'month', icon: '🏆', name: l('سنت کا مہینہ', 'Month of Sunnah', 'شهر السنة'), how: l('30 دن ڈائری مکمل', 'Diary filled on 30 days', 'المذكرة 30 يومًا'), goal: 30, value: (s) => s.confirmedDays },
];

export const groupIds = ids;
