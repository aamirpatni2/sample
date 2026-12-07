// The daily Sunnah diary = the book's "بچوں کی روزانہ 23 حقیقی سنتوں کی ہفتہ وار چیک لسٹ"
// (3D Deluxe edition pp. 117–118), same order, wording and references.

import { l, type L } from '../i18n';

export type DiaryItem = { id: string; stop: string; icon: string; label: L; ref: string };

export const DIARY: DiaryItem[] = [
  // Part 1 — morning to noon (book checklist 1–12)
  { id: 'w_rub', stop: 'p1', icon: '😊', label: l('صبح جاگنا: نیند سے اُٹھتے ہی دونوں ہاتھوں سے آنکھوں کو ملنا اور چہرے پر پھیرنا', 'Waking up: rubbed my eyes and wiped my face with both hands', 'الاستيقاظ: مسحتُ عينيّ ووجهي بيديّ'), ref: 'صحیح بخاری، حدیث 1198' },
  { id: 'w_dua', stop: 'p1', icon: '🤲', label: l('اُٹھنے کی دعا: «اَلْحَمْدُ لِلّٰہِ الَّذِیْ اَحْیَانَا» پڑھنا', 'Waking dua: said “Alhamdu lillahil-ladhi ahyana”', 'دعاء الاستيقاظ: قلتُ «الحمد لله الذي أحيانا»'), ref: 'صحیح بخاری، حدیث 6324' },
  { id: 'w_miswak', stop: 'p1', icon: '🪥', label: l('مسواک کرنا: سو کر اُٹھنے کے بعد اور ہر وضو کے وقت', 'Miswak: after waking and at every wudu', 'السواك: بعد الاستيقاظ وعند كل وضوء'), ref: 'صحیح بخاری، حدیث 245 — صحیح مسلم، حدیث 595' },
  { id: 'w_nose', stop: 'p1', icon: '👃', label: l('ناک صاف کرنا: صبح وضو کرتے ہوئے تین بار ناک میں پانی ڈال کر صاف کرنا', 'Cleaning the nose: water in the nose three times at morning wudu', 'تنظيف الأنف: الاستنشاق ثلاثًا في وضوء الصباح'), ref: 'سنن ابوداؤد، حدیث 142' },
  { id: 'b_dua', stop: 'p1', icon: '🚪', label: l('بیت الخلاء جانا: دعا «اَللّٰہُمَّ اِنِّیْٓ اَعُوْذُ بِکَ» پڑھ کر پہلے بایاں پاؤں اندر رکھنا', 'Going to the washroom: said “Allahumma inni a‘udhu bika” and stepped in left foot first', 'دخول الخلاء: قلتُ «اللهم إني أعوذ بك» وقدّمتُ اليسرى'), ref: 'صحیح بخاری، حدیث 142' },
  { id: 'b_exit', stop: 'p1', icon: '💚', label: l('باہر آنا: پہلے دایاں پاؤں باہر رکھنا اور «غُفْرَانَکَ» پڑھنا', 'Coming out: right foot first and said “Ghufranak”', 'الخروج: قدّمتُ اليمنى وقلتُ «غفرانك»'), ref: 'جامع ترمذی، حدیث 6' },
  { id: 'u_bismillah', stop: 'p1', icon: '💧', label: l('مسنون وضو: بسم اللہ پڑھ کر سنت کے مطابق مکمل وضو کرنا', 'Sunnah wudu: a complete wudu the Sunnah way, starting with Bismillah', 'الوضوء المسنون: وضوء كامل على السنة بالبسملة'), ref: 'سنن ابن ماجہ، حدیث 425' },
  { id: 'c_right', stop: 'p1', icon: '👕', label: l('کپڑے پہننا: صاف کپڑے پہنتے وقت ہمیشہ دائیں (سیدھی) جانب سے شروع کرنا', 'Getting dressed: clean clothes, always starting with the right side', 'اللباس: ثياب نظيفة مع البدء باليمين'), ref: 'صحیح بخاری، حدیث 168' },
  { id: 'hr_comb', stop: 'p1', icon: '💇', label: l('بال اور کنگھی: بالوں کو صاف رکھنا اور دائیں جانب سے کنگھی کرنا', 'Hair: kept it clean and combed from the right', 'الشعر: نظّفتُه وسرّحتُه من اليمين'), ref: 'صحیح بخاری، حدیث 168' },
  { id: 'sh_right', stop: 'p1', icon: '👟', label: l('جوتا پہننا: جوتا جھاڑ کر پہلے دائیں پاؤں میں پہننا اور اُتارتے وقت پہلے بایاں اُتارنا', 'Shoes: shook them out, right foot first on, left foot first off', 'الحذاء: نفضتُه ولبستُ اليمنى أولًا وخلعتُ اليسرى أولًا'), ref: 'صحیح بخاری، حدیث 5854' },
  { id: 'p_salam', stop: 'p1', icon: '👋', label: l('سلام کرنا: مسکرا کر ملنا اور «اَلسَّلَامُ عَلَیْکُمْ» کہنے میں پہل کرنا', 'Salam: met people smiling and said “Assalamu alaikum” first', 'السلام: لقيتُ الناس مبتسمًا وبدأتُ بالسلام'), ref: 'صحیح مسلم، حدیث 2626' },
  { id: 'h_exit', stop: 'p1', icon: '🏠', label: l('گھر سے نکلنا: پہلے بایاں پاؤں باہر رکھنا اور دعا «بِسْمِ اللّٰہِ تَوَکَّلْتُ عَلَی اللّٰہِ» پڑھنا', 'Leaving home: left foot first and said “Bismillahi tawakkaltu ‘alallah”', 'الخروج من البيت: اليسرى أولًا وقلتُ «بسم الله توكلت على الله»'), ref: 'سنن ابوداؤد، حدیث 5095' },
  // Part 2 — noon to bedtime (book checklist 13–23)
  { id: 'q_masjid', stop: 'p2', icon: '🕌', label: l('مسجد میں جانا: مسجد میں پہلے دایاں پاؤں رکھنا اور رحمت کی دعا پڑھنا', 'Going to the masjid: right foot first and the dua for mercy', 'دخول المسجد: اليمنى أولًا ودعاء الرحمة'), ref: 'صحیح مسلم، حدیث 713' },
  { id: 'q_adhan', stop: 'p2', icon: '📢', label: l('اذان کا جواب: اذان غور سے سننا، مؤذن کے کلمات دہرانا اور اذان کے بعد کی دعا پڑھنا', 'Replying to the adhan: listened, repeated the words and said the dua after it', 'إجابة الأذان: استمعتُ ورددتُ الكلمات وقلتُ الدعاء بعده'), ref: 'صحیح بخاری، حدیث 611، 614' },
  { id: 'q_five', stop: 'p2', icon: '🧎', label: l('پانچ نمازیں: پانچوں نمازیں وقت پر سنت اور خشوع کے ساتھ ادا کرنا', 'Five prayers: prayed all five on time, the Sunnah way, with focus', 'الصلوات الخمس: في وقتها على السنة بخشوع'), ref: 'صحیح بخاری، حدیث 527' },
  { id: 'e_bismillah', stop: 'p2', icon: '🤲', label: l('کھانے سے پہلے: دونوں ہاتھ دھونا اور «بِسْمِ اللّٰہِ» پڑھ کر کھانا شروع کرنا', 'Before eating: washed both hands and began with “Bismillah”', 'قبل الطعام: غسلتُ يديّ وبدأتُ بـ«بسم الله»'), ref: 'صحیح بخاری، حدیث 5376' },
  { id: 'e_right', stop: 'p2', icon: '🫱', label: l('کھانے کی سنت: سیدھے ہاتھ سے اپنے سامنے سے کھانا اور کھانے میں عیب نہ نکالنا', 'While eating: right hand, from in front of me, no complaining', 'أثناء الطعام: باليمين ومما يليني ولا أعيب الطعام'), ref: 'صحیح بخاری، حدیث 5376، 5409' },
  { id: 'e_dua', stop: 'p2', icon: '🍽️', label: l('کھانے کے بعد: برتن صاف کرنا اور کھانے کے بعد کی مسنون دعا پڑھنا', 'After eating: cleaned the plate and said the dua after food', 'بعد الطعام: نظّفتُ الإناء وقلتُ الدعاء'), ref: 'سنن ابوداؤد، حدیث 3850' },
  { id: 'd_sunnah', stop: 'p2', icon: '🥛', label: l('پانی پینا: پانی دیکھ کر، بیٹھ کر، سیدھے ہاتھ سے تین سانس میں پینا اور الحمد للہ کہنا', 'Drinking water: looked, sat, right hand, three breaths, Alhamdulillah', 'الشرب: نظرتُ وجلستُ وباليمين على ثلاثة أنفاس وحمدتُ الله'), ref: 'صحیح مسلم، حدیث 2028' },
  { id: 'h_salam', stop: 'p2', icon: '🏡', label: l('گھر میں آنا: گھر میں دایاں پاؤں رکھ کر داخل ہونا، سلام کرنا اور مسواک کرنا', 'Coming home: right foot first, salam, and miswak', 'دخول البيت: اليمنى أولًا والسلام والسواك'), ref: 'صحیح مسلم، حدیث 253 — جامع ترمذی، حدیث 2698' },
  { id: 'sn_hamd', stop: 'p2', icon: '🤧', label: l('چھینک کی سنت: چھینک آنے پر «اَلْحَمْدُ لِلّٰہِ» اور سن کر «یَرْحَمُکَ اللّٰہُ» کہنا', 'Sneezing: said “Alhamdulillah”, and “Yarhamukallah” on hearing it', 'العطاس: الحمد لله، ويرحمك الله عند السماع'), ref: 'صحیح بخاری، حدیث 6224' },
  { id: 'g_help', stop: 'p2', icon: '💛', label: l('گھریلو اخلاق: والدین کا ادب کرنا، سچ بولنا، گھر کے کام میں ہاتھ بٹانا اور نرمی برتنا', 'Manners at home: respected parents, told the truth, helped with housework, was gentle', 'أخلاق البيت: بررتُ والديّ وصدقتُ وساعدتُ وترفّقتُ'), ref: 'صحیح بخاری، حدیث 676' },
  { id: 's_sleep', stop: 'p2', icon: '🌙', label: l('سونے وقت کی سنت: باوضو بستر جھاڑ کر، تسبیحِ فاطمہ و تینوں قُل پڑھ کر دائیں کروٹ دعا پڑھ کر سونا', 'Bedtime: with wudu, dusted the bed, Tasbih of Fatimah and the three Quls, dua, right side', 'عند النوم: على وضوء، نفضتُ الفراش، تسبيح فاطمة والمعوذات، الدعاء، الجنب الأيمن'), ref: 'صحیح بخاری، حدیث 6314' },
];

export const GROUPS: { id: string; icon: string; title: L; stops: string[] }[] = [
  { id: 'p1', icon: '🌅', title: l('صبح سے دوپہر تک (1 تا 12)', 'Morning to noon (1–12)', 'من الصباح إلى الظهر (1–12)'), stops: ['p1'] },
  { id: 'p2', icon: '🌙', title: l('دوپہر سے رات سونے تک (13 تا 23)', 'Noon to bedtime (13–23)', 'من الظهر إلى النوم (13–23)'), stops: ['p2'] },
];

// As in the book's checklist: a day's score is out of 23.
export const FULL_DAY = 23;
export const GOOD_DAY = 12;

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
  fullDays: number;                   // days with all 23 sunnahs confirmed
  total: number;                      // all confirmed sunnahs ever
  sotdDone: number;                   // days the "sunnah of the day" was confirmed
  daysWith: (ids: string[]) => number; // days on which ALL of these ids were confirmed
  daysWithAny: (ids: string[]) => number;
};

export type Badge = { id: string; book?: boolean; gold?: boolean; icon: string; name: L; how: L; goal: number; value: (s: BadgeStats) => number };

const ids = (stop: string) => DIARY.filter((d) => d.stop === stop).map((d) => d.id);

// The book's six award badges ("اعزازی سنت بیجز"), earned by keeping the habit for a week (7 confirmed days),
// then a few milestones.
const W = 7;
export const BADGES: Badge[] = [
  { id: 'b1', book: true, icon: '🌅', name: l('بیداری اور مسواک اسٹار', 'Waking & Miswak Star', 'نجم الاستيقاظ والسواك'), how: l('سو کر اُٹھنے کی دعا، آنکھیں ملنے اور مسنون طریقے سے مسواک کرنے پر (7 دن)', 'Waking dua, rubbing the eyes and Sunnah miswak (7 days)', 'دعاء الاستيقاظ ومسح العينين والسواك (7 أيام)'), goal: W, value: (s) => s.daysWith(['w_rub', 'w_dua', 'w_miswak']) },
  { id: 'b2', book: true, icon: '💧', name: l('پاکیزگی اور مسنون وضو چیمپئن', 'Purity & Sunnah Wudu Champion', 'بطل الطهارة والوضوء'), how: l('بیت الخلاء کی دعاؤں اور سنت کے مطابق مکمل وضو کرنے پر (7 دن)', 'Washroom duas and a complete Sunnah wudu (7 days)', 'أدعية الخلاء والوضوء الكامل (7 أيام)'), goal: W, value: (s) => s.daysWith(['b_dua', 'b_exit', 'u_bismillah']) },
  { id: 'b3', book: true, icon: '🍽️', name: l('کھانے پینے کی سنتوں کا اسٹار', 'Eating & Drinking Sunnah Star', 'نجم سنن الطعام والشراب'), how: l('بسم اللہ، سیدھے ہاتھ سے کھانے اور بیٹھ کر تین سانس میں پانی پینے پر (7 دن)', 'Bismillah, eating with the right hand, drinking sitting in three breaths (7 days)', 'البسملة والأكل باليمين والشرب جالسًا بثلاثة أنفاس (7 أيام)'), goal: W, value: (s) => s.daysWith(['e_bismillah', 'e_right', 'd_sunnah']) },
  { id: 'b4', book: true, icon: '😊', name: l('سلام، مسکراہٹ اور اخلاق کا سفیر', 'Ambassador of Salam, Smiles & Manners', 'سفير السلام والابتسامة والأخلاق'), how: l('سلام میں پہل کرنے، سچ بولنے اور والدین کا ادب و خدمت کرنے پر (7 دن)', 'Saying salam first, telling the truth and serving parents (7 days)', 'البدء بالسلام والصدق وبرّ الوالدين (7 أيام)'), goal: W, value: (s) => s.daysWith(['p_salam', 'g_help']) },
  { id: 'b5', book: true, icon: '🕌', name: l('اذان اور نماز کا روشن ستارہ', 'Shining Star of Adhan & Prayer', 'النجم المضيء للأذان والصلاة'), how: l('اذان کا جواب دینے اور پانچوں وقت کی نماز شوق سے ادا کرنے پر (7 دن)', 'Replying to the adhan and praying all five prayers (7 days)', 'إجابة الأذان والصلوات الخمس (7 أيام)'), goal: W, value: (s) => s.daysWith(['q_adhan', 'q_five']) },
  { id: 'b6', book: true, gold: true, icon: '🏅', name: l('سنتِ نبوی ﷺ کا تاج دار چیمپئن', 'Crowned Champion of the Sunnah ﷺ', 'البطل المتوَّج بالسنة النبوية ﷺ'), how: l('صبح سے رات تک کی تمام 23 سنتوں کو روزمرہ عادت بنانے پر (7 دن 23/23) — گولڈ میڈل', 'Making all 23 sunnahs a daily habit (7 days of 23/23) — Gold medal', 'جعل السنن الـ23 عادة يومية (7 أيام 23/23) — الميدالية الذهبية'), goal: W, value: (s) => s.fullDays },
  { id: 'first', icon: '🌱', name: l('پہلا قدم', 'First step', 'الخطوة الأولى'), how: l('پہلا دن مکمل', 'Your first confirmed day', 'أول يوم مؤكَّد'), goal: 1, value: (s) => s.confirmedDays },
  { id: 'challenge', icon: '🎯', name: l('چیلنج چیمپئن', 'Challenge Champion', 'بطل التحدي'), how: l('7 بار سنتِ دن مکمل', 'Sunnah of the day done 7 times', 'سنة اليوم 7 مرات'), goal: 7, value: (s) => s.sotdDone },
  { id: 's150', icon: '🥈', name: l('150 سنتیں', '150 Sunnahs', '150 سنة'), how: l('کل 150 سنتیں', '150 sunnahs in total', '150 سنة إجمالًا'), goal: 150, value: (s) => s.total },
  { id: 'month', icon: '🏆', name: l('سنت کا مہینہ', 'Month of Sunnah', 'شهر السنة'), how: l('30 دن ڈائری مکمل', 'Diary filled on 30 days', 'المذكرة 30 يومًا'), goal: 30, value: (s) => s.confirmedDays },
];

export const groupIds = ids;
