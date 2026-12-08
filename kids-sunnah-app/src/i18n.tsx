import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'ur' | 'en' | 'ar';
export type L = Record<Lang, string>;
export const l = (ur: string, en: string, ar: string): L => ({ ur, en, ar });

export const LANGS: { id: Lang; name: string; dir: 'rtl' | 'ltr'; speech: string }[] = [
  { id: 'ur', name: 'اردو', dir: 'rtl', speech: 'ur-PK' },
  { id: 'en', name: 'English', dir: 'ltr', speech: 'en-US' },
  { id: 'ar', name: 'العربية', dir: 'rtl', speech: 'ar-SA' },
];

// ---------- interface text ----------
const UI = {
  brandName: l('سنّت ساتھی', 'Sunnat Saathi', 'رفيق السنة'),
  tagline: l('ایک دن حضور ﷺ کے ساتھ', 'A Day with the Prophet ﷺ', 'يوم مع النبي ﷺ'),
  start: l('▶ شروع کریں', '▶ Start', '▶ ابدأ'),
  chooseLang: l('زبان چنیں', 'Choose language', 'اختر اللغة'),
  source: l(
    'کتاب «ایک دن حضور ﷺ کے ساتھ» از محمد احسان ملک پر مبنی',
    'Based on the book “Ek Din Huzoor ﷺ ke Saath” by Muhammad Ihsan Malik',
    'مبني على كتاب «يوم مع النبي ﷺ» لمحمد إحسان ملك',
  ),
  hello: l(
    'السلام علیکم! آئیں، آج کا دن حضور ﷺ کی سنتوں کے ساتھ گزاریں ✨',
    'Assalamu alaikum! Come, let’s spend today with the Sunnahs of the Prophet ﷺ ✨',
    'السلام عليكم! تعالَ نقضِ يومنا مع سنن النبي ﷺ ✨',
  ),
  myToday: l('📅 میری سنتیں آج', '📅 My Sunnahs today', '📅 سنني اليوم'),
  todayI: l('📅 آج میں نے…', '📅 Today I…', '📅 اليوم أنا…'),
  streak: l('🔥 {n} دن مسلسل', '🔥 {n} days in a row', '🔥 {n} أيام متتالية'),
  parentStars: l('⭐ امی یا ابو لگائیں گے، جب آپ واقعی کر لیں!', '⭐ Mum or Dad adds the star when you really do it!', '⭐ تضع أمي أو أبي النجمة عندما تفعلها حقًا!'),
  map: l('🗺️ نقشہ', '🗺️ Map', '🗺️ الخريطة'),
  parents: l('والدین کا گوشہ', 'Parents’ corner', 'ركن الوالدين'),
  pStreak: l('🔥 لگاتار دن:', '🔥 Days in a row:', '🔥 أيام متتالية:'),
  pStars: l('⭐ کھیلوں کے ستارے:', '⭐ Game stars:', '⭐ نجوم الألعاب:'),
  pToday: l('✅ آج کی سنتیں:', '✅ Sunnahs today:', '✅ سنن اليوم:'),
  refs: l('حوالہ جات', 'References', 'المراجع'),
  noteSource: l(
    '📘 ماخذ: «ایک دن حضور ﷺ کے ساتھ — حضور ﷺ کے طریقے پر»، محمد احسان ملک۔',
    '📘 Source: “Ek Din Huzoor ﷺ ke Saath”, Muhammad Ihsan Malik.',
    '📘 المصدر: «يوم مع النبي ﷺ — على طريقة النبي ﷺ»، محمد إحسان ملك.',
  ),
  noteDraft: l(
    '⚠️ یہ پروٹوٹائپ ہے۔ بچوں کے لیے آسان الفاظ اور ترجمے ابھی مسودہ ہیں؛ اشاعت سے پہلے علمائے کرام سے تصدیق ہوگی۔',
    '⚠️ This is a prototype. The child-friendly wording and the translations are drafts and will be checked by scholars before release.',
    '⚠️ هذا نموذج أولي. الصياغة المبسطة والترجمات مسودة، وستُراجع من قِبل العلماء قبل النشر.',
  ),
  notePrivacy: l(
    '🔒 اس ایپ میں کوئی اشتہار، اکاؤنٹ یا ٹریکنگ نہیں۔ سارا ڈیٹا صرف اسی فون میں رہتا ہے۔',
    '🔒 No ads, no accounts, no tracking. All data stays on this device.',
    '🔒 لا إعلانات ولا حسابات ولا تتبع. تبقى كل البيانات على هذا الجهاز فقط.',
  ),
  reset: l('پروگریس ری سیٹ', 'Reset progress', 'إعادة ضبط التقدم'),
  resetSure: l('پکا؟ دوبارہ دبائیں', 'Sure? Tap again', 'متأكد؟ اضغط مرة أخرى'),
  gateTitle: l('والدین کے لیے', 'For parents', 'للوالدين'),
  gateAsk: l('آگے جانے کے لیے جواب دیں:', 'Answer to continue:', 'أجب للمتابعة:'),
  tryAgain: l('دوبارہ کوشش کریں', 'Try again', 'حاول مرة أخرى'),
  back: l('واپس', 'Back', 'رجوع'),
  listen: l('🔊 سنیں', '🔊 Listen', '🔊 استمع'),
  prev: l('→ پیچھے', '← Back', '→ السابق'),
  next: l('آگے ←', 'Next →', 'التالي ←'),
  play: l('کھیلیں 🎮', 'Play 🎮', 'العب 🎮'),
  meaning: l('ترجمہ:', 'Meaning:', 'المعنى:'),
  fromBook: l('کتاب سے', 'From the book', 'من الكتاب'),
  mashallah: l('ماشاء اللہ! 🎉', 'MashaAllah! 🎉', 'ما شاء الله! 🎉'),
  learned: l('آپ نے «{t}» کی سنتیں سیکھ لیں!', 'You learned the Sunnahs of “{t}”!', 'تعلّمتَ سنن «{t}»!'),
  doItToday: l(
    'آج اصل زندگی میں بھی کر کے دکھائیں، پھر امی ابو سے ⭐ لگوائیں',
    'Now do it for real today, then ask Mum or Dad for a ⭐',
    'طبّقها اليوم في حياتك، ثم اطلب من أمك أو أبيك ⭐',
  ),
  tfTrue: l('صحیح', 'True', 'صواب'),
  tfFalse: l('غلط', 'False', 'خطأ'),
  matchHint: l('پہلے موقع چُنیں، پھر اس کے الفاظ', 'First tap a moment, then its words', 'اختر الموقف أولًا ثم كلماته'),
  bonusGame: l('بونس گیم', 'Bonus game', 'لعبة إضافية'),
  replay: l('🔁 دوبارہ کھیلیں', '🔁 Play again', '🔁 العب مرة أخرى'),
  toMap: l('🗺️ نقشے پر واپس', '🗺️ Back to map', '🗺️ العودة إلى الخريطة'),
  thinkAgain: l('ایک بار پھر سوچیں 🙂', 'Think again 🙂', 'فكّر مرة أخرى 🙂'),
  round: l('دفعہ', 'Round', 'المرة'),
  washMiswak: l('ہر دفعہ کے بعد مسواک دھو لیں 💧', 'Rinse the miswak after each round 💧', 'اغسل المسواك بعد كل مرة 💧'),
  right: l('دائیں', 'Right', 'اليمين'),
  left: l('بائیں', 'Left', 'اليسار'),
  upperRight: l('اوپر دائیں', 'Upper right', 'أعلى اليمين'),
  upperLeft: l('اوپر بائیں', 'Upper left', 'أعلى اليسار'),
  lowerRight: l('نیچے دائیں', 'Lower right', 'أسفل اليمين'),
  lowerLeft: l('نیچے بائیں', 'Lower left', 'أسفل اليسار'),
  tapAndSay: l('دبائیں اور ساتھ ساتھ پڑھیں', 'Tap and say it each time', 'اضغط وردّد مع كل ضغطة'),
  subhanallah: l('سبحان اللہ', 'SubhanAllah', 'سبحان الله'),
  alhamdulillah: l('الحمد للہ', 'Alhamdulillah', 'الحمد لله'),
  allahuakbar: l('اللہ اکبر', 'Allahu Akbar', 'الله أكبر'),
  starsAria: l('{n} ستارے', '{n} stars', '{n} نجوم'),
  doneToday: l('آج کر لیا', 'Done today', 'تمّ اليوم'),

  // ---------- diary ----------
  diaryBtn: l('📒 میری سنتوں کی ڈائری', '📒 My Sunnah Diary', '📒 مذكرة سنني'),
  diaryTitle: l('میری سنتوں کی ڈائری', 'My Sunnah Diary', 'مذكرة سنني'),
  tabToday: l('📒 آج', '📒 Today', '📒 اليوم'),
  tabCalendar: l('📅 کیلنڈر', '📅 Calendar', '📅 التقويم'),
  tabBadges: l('🏅 بیجز', '🏅 Badges', '🏅 الأوسمة'),
  sotd: l('🎯 آج کی سنت', '🎯 Sunnah of the day', '🎯 سنة اليوم'),
  sotdX2: l('آج اس پر دوگنے ستارے! ⭐⭐', 'Double stars for this one today! ⭐⭐', 'نجمتان لهذه السنة اليوم! ⭐⭐'),
  markHint: l('آج جو سنتیں کیں، اُن پر دبائیں ✋', 'Tap the sunnahs you did today ✋', 'اضغط على السنن التي فعلتها اليوم ✋'),
  markedCount: l('{n} سنتیں چُنی گئیں', '{n} sunnahs ticked', 'تم اختيار {n} سنن'),
  askParent: l('👨‍👩‍👧 امی ابو سے تصدیق کروائیں', '👨‍👩‍👧 Ask Mum or Dad to confirm', '👨‍👩‍👧 اطلب من أمك أو أبيك التأكيد'),
  confirmedDay: l('✅ امی ابو نے تصدیق کر دی: {n} سنتیں، {s} ستارے', '✅ Confirmed by Mum or Dad: {n} sunnahs, {s} stars', '✅ أكّد الوالدان: {n} سنن، {s} نجوم'),
  editConfirm: l('تصدیق بدلیں', 'Change confirmation', 'تعديل التأكيد'),
  confirmTitle: l('آج کی سنتوں کی تصدیق', 'Confirm today’s sunnahs', 'تأكيد سنن اليوم'),
  confirmHint: l('بچے نے یہ سنتیں چُنیں۔ جو واقعی کیں، وہ چُنی رہنے دیں۔', 'Your child ticked these. Keep ticked only what they really did.', 'اختار طفلك هذه السنن. أبقِ فقط ما فعله حقًا.'),
  confirmBtn: l('✅ تصدیق کریں', '✅ Confirm', '✅ تأكيد'),
  nothingMarked: l('ابھی کوئی سنت نہیں چُنی گئی۔', 'Nothing ticked yet.', 'لم تُختر أي سنة بعد.'),
  praiseTip: l('💚 تصدیق کے بعد بچے کو شاباش ضرور دیں!', '💚 After confirming, don’t forget to praise your child!', '💚 لا تنسَ أن تمدح طفلك بعد التأكيد!'),
  dayDone: l('ماشاء اللہ! آج {n} سنتوں پر عمل 🎉', 'MashaAllah! {n} sunnahs today 🎉', 'ما شاء الله! {n} سنن اليوم 🎉'),
  legend: l('🌟 20+ سنتیں · ⭐ 10+ سنتیں · 🌱 شروعات', '🌟 20+ sunnahs · ⭐ 10+ sunnahs · 🌱 Started', '🌟 20+ سنة · ⭐ 10+ سنن · 🌱 بداية'),
  thisMonth: l('اس مہینے: {n} دن، {s} سنتیں', 'This month: {n} days, {s} sunnahs', 'هذا الشهر: {n} أيام، {s} سنة'),
  badgesTitle: l('میرے بیجز', 'My badges', 'أوسمتي'),
  badgesCount: l('{n} / {t} بیج ملے', '{n} / {t} badges earned', 'حصلتَ على {n} / {t} أوسمة'),
  newBadge: l('نیا بیج ملا! 🎉', 'New badge! 🎉', 'وسام جديد! 🎉'),
  great: l('زبردست!', 'Awesome!', 'رائع!'),

  // ---------- certificate ----------
  certBtn: l('📜 ہفتے کا سرٹیفکیٹ', '📜 Weekly certificate', '📜 شهادة الأسبوع'),
  certReady: l('📜 ہفتے کا سرٹیفکیٹ تیار ہے! دیکھیں', '📜 Your weekly certificate is ready! Open', '📜 شهادة الأسبوع جاهزة! افتحها'),
  certHead: l('ہفتے کا سرٹیفکیٹ', 'Certificate of the Week', 'شهادة الأسبوع'),
  certLine: l('ماشاء اللہ! {name} نے اس ہفتے {n} سنتوں پر عمل کیا', 'MashaAllah! {name} followed {n} sunnahs this week', 'ما شاء الله! طبّق {name} {n} سنة هذا الأسبوع'),
  certDays: l('{d} / 7 دن', '{d} / 7 days', '{d} / 7 أيام'),
  certTop: l('سب سے زیادہ:', 'Most often:', 'الأكثر:'),
  certDua: l('اللہ تعالیٰ آپ کو حضور ﷺ کی سنتوں پر چلنے والا بنائے۔ آمین', 'May Allah make you one who follows the Sunnah of the Prophet ﷺ. Ameen', 'جعلك الله من المتّبعين لسنة النبي ﷺ. آمين'),
  ourChild: l('ہمارا ننھا ساتھی', 'Our little star', 'نجمنا الصغير'),
  share: l('📤 شیئر / محفوظ کریں', '📤 Share / save', '📤 مشاركة / حفظ'),
  saved: l('تصویر محفوظ ہو گئی ✅', 'Picture saved ✅', 'تم حفظ الصورة ✅'),
  shareFallback: l('اگر شیئر نہ ہو تو اسکرین شاٹ لے لیں 📸', 'If sharing doesn’t work, take a screenshot 📸', 'إن لم تعمل المشاركة فالتقط صورة للشاشة 📸'),
  certEmpty: l('اس ہفتے ابھی کوئی تصدیق شدہ سنت نہیں۔ ڈائری بھریں اور امی ابو سے تصدیق کروائیں!', 'No confirmed sunnahs this week yet. Fill the diary and ask Mum or Dad to confirm!', 'لا توجد سنن مؤكدة هذا الأسبوع بعد. املأ المذكرة واطلب التأكيد من والديك!'),

  // ---------- settings & reminders ----------
  childName: l('بچے کا نام (سرٹیفکیٹ کے لیے)', 'Child’s name (for the certificate)', 'اسم الطفل (للشهادة)'),
  remindersTitle: l('🔔 یاد دہانی', '🔔 Reminders', '🔔 التذكير'),
  morningRem: l('🌅 صبح', '🌅 Morning', '🌅 الصباح'),
  nightRem: l('🌙 رات', '🌙 Night', '🌙 الليل'),
  remNative: l('فون پر روزانہ اسی وقت نوٹیفکیشن آئے گا۔', 'A notification will come on the phone every day at this time.', 'سيصل إشعار على الهاتف كل يوم في هذا الوقت.'),
  remWeb: l('ویب ورژن میں یاد دہانی ایپ کے اندر دکھتی ہے (اور ایپ کھلی ہو تو نوٹیفکیشن بھی)۔ روزانہ فون نوٹیفکیشن Android/iOS ایپ میں آئیں گے۔', 'In the web version, reminders show inside the app (and as a notification while it’s open). Daily phone notifications come with the Android/iOS app.', 'في نسخة الويب يظهر التذكير داخل التطبيق (وكإشعار عندما يكون مفتوحًا). الإشعارات اليومية على الهاتف تأتي مع تطبيق Android/iOS.'),
  remBlocked: l('نوٹیفکیشن کی اجازت نہیں ملی؛ ایپ کے اندر یاد دہانی پھر بھی دکھے گی۔', 'Notifications aren’t allowed; the in-app reminder will still show.', 'لم يُسمح بالإشعارات؛ سيظهر التذكير داخل التطبيق.'),
  bannerMorning: l('صبح بخیر! 🌅 اُٹھنے کی دعا اور مسواک یاد ہے؟', 'Good morning! 🌅 Remember the waking-up dua and miswak?', 'صباح الخير! 🌅 هل تذكرتَ دعاء الاستيقاظ والسواك؟'),
  bannerNight: l('سونے کا وقت 🌙 وضو، دعا، تینوں قُل اور دائیں کروٹ یاد رکھیں!', 'Bedtime 🌙 Remember wudu, the dua, the three Quls and your right side!', 'وقت النوم 🌙 تذكّر الوضوء والدعاء والمعوذات والجنب الأيمن!'),
  notifyTitle: l('سنّت ساتھی', 'Sunnat Saathi', 'رفيق السنة'),
  openDiary: l('ڈائری کھولیں', 'Open diary', 'افتح المذكرة'),
  settingsTitle: l('⚙️ ترتیبات', '⚙️ Settings', '⚙️ الإعدادات'),
  // ---------- family ----------
  whoPlays: l('کون کھیل رہا ہے؟', 'Who is playing?', 'من يلعب؟'),
  addChild: l('+ بچہ شامل کریں', '+ Add a child', '+ أضف طفلًا'),
  addFirstChild: l('شروع کرنے کے لیے امی یا ابو اپنے بچے کو شامل کریں', 'To begin, Mum or Dad adds their child', 'للبدء يضيف الأب أو الأم طفلهما'),
  childNameF: l('نام', 'Name', 'الاسم'),
  ageF: l('عمر', 'Age', 'العمر'),
  years: l('سال', 'years', 'سنوات'),
  boy: l('لڑکا', 'Boy', 'ولد'),
  girl: l('لڑکی', 'Girl', 'بنت'),
  avatarF: l('تصویر چنیں', 'Choose a picture', 'اختر صورة'),
  save: l('محفوظ کریں', 'Save', 'حفظ'),
  remove: l('ہٹائیں', 'Remove', 'حذف'),
  removeSure: l('پکا؟ ساری پروگریس مٹ جائے گی', 'Sure? All progress will be deleted', 'متأكد؟ سيُحذف كل التقدم'),
  childrenTitle: l('👨‍👩‍👧 بچے', '👨‍👩‍👧 Children', '👨‍👩‍👧 الأطفال'),
  edit: l('بدلیں', 'Edit', 'تعديل'),
  switchChild: l('بچہ بدلیں', 'Switch child', 'تبديل الطفل'),
  scoreBtn: l('🏆 فیملی اسکور بورڈ', '🏆 Family scoreboard', '🏆 لوحة نتائج العائلة'),
  scoreTitle: l('🏆 اس ہفتے کا اسکور بورڈ', '🏆 This week’s scoreboard', '🏆 لوحة نتائج هذا الأسبوع'),
  scoreSub: l('پچھلے 7 دن میں امی ابو کی تصدیق شدہ سنتیں', 'Sunnahs confirmed by Mum or Dad in the last 7 days', 'السنن المؤكَّدة من الوالدين في آخر 7 أيام'),
  sunnahsN: l('{n} سنتیں', '{n} sunnahs', '{n} سنة'),
  champion: l('اس ہفتے کا چیمپئن', 'Champion of the week', 'بطل الأسبوع'),
  familyGoal: l('🤝 فیملی کا مشترکہ ہدف (اس مہینے)', '🤝 Family goal (this month)', '🤝 هدف العائلة (هذا الشهر)'),
  goalText: l('سنتیں سب نے مل کر', 'sunnahs together', 'سنة معًا'),
  goalSet: l('ہدف', 'Goal', 'الهدف'),
  scoreNote: l('سب بچوں کو شاباش دیں، چاہے کوئی پیچھے ہو 💚', 'Praise every child, even the one behind 💚', 'امدح كل الأطفال حتى المتأخر منهم 💚'),
  // ---------- paid ----------
  locked: l('🔒 مکمل ورژن', '🔒 Full version', '🔒 النسخة الكاملة'),
  paywallTitle: l('مکمل ورژن کھولیں', 'Unlock the full version', 'افتح النسخة الكاملة'),
  paywallText: l('مفت ورژن میں 5 ابواب اور ایک بچہ ہے۔ مکمل ورژن میں:', 'The free version has 5 chapters and one child. The full version has:', 'النسخة المجانية فيها 5 أبواب وطفل واحد. وفي الكاملة:'),
  pw1: l('📖 کتاب کے تمام ابواب، 270+ سنتیں اور کہانی', '📖 All chapters of the book, 270+ sunnahs and the story', '📖 جميع أبواب الكتاب وأكثر من 270 سنة والقصة'),
  pw2: l('👨‍👩‍👧 4 بچوں تک، ہر ایک کی الگ ڈائری', '👨‍👩‍👧 Up to 4 children, each with their own diary', '👨‍👩‍👧 حتى 4 أطفال لكل منهم مذكرته'),
  pw3: l('🏆 فیملی اسکور بورڈ اور مشترکہ ہدف', '🏆 Family scoreboard and shared goal', '🏆 لوحة نتائج العائلة والهدف المشترك'),
  pw4: l('📒 سنت ٹریکر، 🏅 بیجز اور 📜 سرٹیفکیٹ', '📒 Sunnah tracker, 🏅 badges and 📜 certificates', '📒 متتبع السنن و🏅 الأوسمة و📜 الشهادات'),
  planMonthly: l('ماہانہ', 'Monthly', 'شهري'),
  planYearly: l('سالانہ', 'Yearly', 'سنوي'),
  planLifetime: l('ہمیشہ کے لیے', 'Lifetime', 'مدى الحياة'),
  perMonth: l('/ مہینہ', '/ month', '/ شهر'),
  perYear: l('/ سال', '/ year', '/ سنة'),
  oneTime: l('ایک بار', 'one time', 'مرة واحدة'),
  trial3: l('3 دن مفت', '3 days free', '3 أيام مجانًا'),
  bestValue: l('بہترین', 'Best value', 'الأفضل'),
  renewTerms: l('ماہانہ اور سالانہ پلان 3 دن مفت کے بعد خود بخود تجدید ہوتے ہیں، جب تک کم از کم 24 گھنٹے پہلے منسوخ نہ کریں۔ منسوخی Google Play / App Store کی سبسکرپشن سیٹنگ سے کسی بھی وقت۔ "ہمیشہ کے لیے" ایک ہی بار کی ادائیگی ہے۔', 'Monthly and yearly plans renew automatically after the 3-day free trial unless cancelled at least 24 hours before. Cancel anytime in Google Play / App Store subscription settings. Lifetime is a one-time payment.', 'تتجدد الخطة الشهرية والسنوية تلقائيًا بعد التجربة المجانية لمدة 3 أيام ما لم تُلغَ قبل 24 ساعة على الأقل. يمكن الإلغاء في أي وقت من إعدادات الاشتراك في Google Play / App Store. خطة مدى الحياة دفعة واحدة.'),
  loginFirst: l('پہلے امی ابو کے حصے میں لاگ اِن کریں تاکہ خریداری آپ کے اکاؤنٹ میں محفوظ رہے', 'Please sign in first (Parents corner) so the purchase is saved to your account', 'سجّل الدخول أولًا (ركن الوالدين) ليُحفظ الشراء في حسابك'),
  restore: l('پچھلی خریداری بحال کریں', 'Restore purchase', 'استعادة الشراء'),
  buyFailed: l('خریداری مکمل نہیں ہوئی، دوبارہ کوشش کریں', 'Purchase not completed, please try again', 'لم يكتمل الشراء، حاول مرة أخرى'),
  buy: l('جاری رکھیں', 'Continue', 'متابعة'),
  buySoon: l('خریداری Google Play / App Store کے ذریعے ہوگی (جلد)', 'Purchase will be through Google Play / App Store (coming soon)', 'سيتم الشراء عبر Google Play / App Store (قريبًا)'),
  demoUnlock: l('🧪 ڈیمو: مکمل ورژن کھولیں / بند کریں', '🧪 Demo: unlock / lock the full version', '🧪 تجربة: فتح / قفل النسخة الكاملة'),
  testMode: l('🧪 ٹیسٹنگ: ابھی تمام فیچرز سب کے لیے کھلے ہیں۔ لانچ پر مفت/پیڈ لاک لگے گا۔', '🧪 Testing: all features are open for everyone for now. The free/paid lock comes at launch.', '🧪 تجربة: كل الميزات مفتوحة للجميع الآن، والقفل المجاني/المدفوع عند الإطلاق.'),
  fullOn: l('✅ مکمل ورژن کھلا ہے', '✅ Full version unlocked', '✅ النسخة الكاملة مفتوحة'),
  freeOn: l('مفت ورژن', 'Free version', 'النسخة المجانية'),
  loginTitle: l('👤 اکاؤنٹ', '👤 Account', '👤 الحساب'),
  loginApple: l('Apple سے لاگ اِن کریں', 'Sign in with Apple', 'تسجيل الدخول عبر Apple'),
  signedInAs: l('لاگ اِن:', 'Signed in as', 'تم الدخول باسم'),
  signOut: l('لاگ آؤٹ', 'Sign out', 'تسجيل الخروج'),
  deleteAcc: l('اکاؤنٹ اور سارا ڈیٹا حذف کریں', 'Delete account and all data', 'حذف الحساب وكل البيانات'),
  deleteSure: l('پکا؟ دوبارہ دبائیں — یہ واپس نہیں ہو سکتا', 'Sure? Tap again — this cannot be undone', 'متأكد؟ اضغط مرة أخرى — لا يمكن التراجع'),
  syncOn: l('☁️ پروگریس اکاؤنٹ میں محفوظ ہو رہی ہے', '☁️ Progress is saved to your account', '☁️ يُحفظ التقدم في حسابك'),
  kickedTitle: l('دوسرے فون پر لاگ اِن ہو گیا', 'Signed in on another device', 'تم الدخول من جهاز آخر'),
  kickedText: l('آپ کا اکاؤنٹ ایک وقت میں ایک ہی ڈیوائس پر چلتا ہے۔ یہاں استعمال کرنے کے لیے دوبارہ لاگ اِن کریں۔', 'Your account works on one device at a time. Sign in again to use it here.', 'يعمل حسابك على جهاز واحد في كل مرة. سجّل الدخول مجددًا للاستخدام هنا.'),
  loginGoogle: l('Google سے لاگ اِن کریں', 'Sign in with Google', 'تسجيل الدخول عبر Google'),
  loginSoon: l('لاگ اِن جلد آ رہا ہے: اس سے پروگریس ہر فون پر محفوظ رہے گی اور امی ابو دونوں ایک فیملی میں شامل ہو سکیں گے۔', 'Sign-in is coming soon: progress will be saved across phones and both parents can join one family.', 'تسجيل الدخول قريبًا: سيُحفظ التقدم على كل الأجهزة ويمكن للوالدين الانضمام لعائلة واحدة.'),
  tabWeek: l('📋 ہفتہ', '📋 Week', '📋 الأسبوع'),
  dayScore: l('میرا روزانہ سنت اسکور:', 'My daily Sunnah score:', 'نتيجتي اليومية:'),
  weekHint: l('بچوں کی روزانہ 23 حقیقی سنتوں کی ہفتہ وار چیک لسٹ (کتاب سے)۔ ✅ = امی ابو نے تصدیق کی۔', 'The book’s weekly checklist of 23 daily sunnahs. ✅ = confirmed by Mum or Dad.', 'قائمة الكتاب الأسبوعية للسنن اليومية الـ23. ✅ = أكّدها الوالدان.'),
  weekSunnah: l('سنت', 'Sunnah', 'السنة'),
  weekScore: l('میرا روزانہ سنت اسکور', 'My daily Sunnah score', 'نتيجتي اليومية'),
  bookBadges: l('بچوں کے اعزازی سنت بیجز', 'Award Sunnah badges', 'أوسمة السنة التكريمية'),
  bookBadgesSub: l('ہر شعبے کی سنتوں پر 7 دن عمل کرنے پر', 'For keeping each group of sunnahs for 7 days', 'لمن يواظب على كل مجموعة سنن 7 أيام'),
  badgeNo: l('اعزازی بیج نمبر {n}', 'Award badge {n}', 'الوسام رقم {n}'),
  sanadBtn: l('📜 سندِ تکمیل و محبتِ سنتِ نبوی ﷺ', '📜 Certificate of completing the Sunnah ﷺ', '📜 شهادة إتمام ومحبة السنة النبوية ﷺ'),
  sanadHead: l('سندِ تکمیل و محبتِ سنتِ نبوی ﷺ', 'Certificate of Completion and Love of the Sunnah ﷺ', 'شهادة إتمام ومحبة السنة النبوية ﷺ'),
  sanadSub: l('بچوں کے لیے تمام سنتوں پر عمل کرنے کا خصوصی اعزازی سرٹیفکیٹ', 'A special award for children who practise all the sunnahs', 'شهادة تكريمية خاصة للأطفال المتّبعين لكل السنن'),
  sanadGiven: l('بڑی مسرت، فخر اور دعاؤں کے ساتھ یہ اعزازی سند پیارے بچے / پیاری بچی', 'With great joy, pride and prayers, this certificate is awarded to our dear child', 'بكل سرور وفخر ودعاء تُمنح هذه الشهادة للطفل العزيز'),
  sanadLine: l('کو عطا کی جاتی ہے، جنہوں نے کتاب «ایک دن حضور ﷺ کے ساتھ» سے صبح جاگنے سے لے کر رات سونے تک کی تمام 23 مسنون دعائیں اور پیاری نبوی سنتیں شوق سے سیکھیں اور اپنی روزمرہ زندگی میں ان پر عمل کر کے سچی محبت اور اطاعت کا روشن ثبوت پیش کیا۔', 'who learned with love all 23 Sunnah duas and practices, from waking to sleeping, from the book “A Day with the Prophet ﷺ”, and showed true love and obedience by living them every day.', 'الذي تعلّم بشوق من كتاب «يوم مع النبي ﷺ» السنن والأدعية الـ23 من الاستيقاظ إلى النوم، وطبّقها في حياته اليومية دليلًا على المحبة والطاعة.'),
  sanadDuaMeaning: l('اللہ تعالیٰ آپ کے علم، عمل اور عمر میں برکت عطا فرمائے اور آپ کو ہمیشہ سنتِ رسول ﷺ کا چمکتا ہوا ستارہ بنائے۔ آمین!', 'May Allah bless your knowledge, deeds and life, and always make you a shining star of the Sunnah ﷺ. Ameen!', 'بارك الله في علمك وعملك وعمرك، وجعلك دائمًا نجمًا لامعًا في سنة رسول الله ﷺ. آمين!'),
  sanadSeal: l('ماشاء اللہ', 'MashaAllah', 'ما شاء الله'),
  signMother: l('دستخط والدہ محترمہ', 'Mother’s signature', 'توقيع الأم'),
  signFather: l('دستخط والد محترم', 'Father’s signature', 'توقيع الأب'),
  showAll: l('+ بچہ کوئی سنت چُننا بھول گیا؟ سب دکھائیں', '+ Child forgot to tick one? Show all', '+ نسي الطفل سنة؟ اعرض الكل'),
  sotdHome: l('🎯 آج کی سنت:', '🎯 Today’s Sunnah:', '🎯 سنة اليوم:'),
};
export type UIKey = keyof typeof UI;

// ---------- hadith reference translation (written once in Urdu, as in the book) ----------
const REF_WORDS: [RegExp, string, string][] = [
  [/صحیح بخاری/g, 'Sahih al-Bukhari', 'صحيح البخاري'],
  [/صحیح مسلم/g, 'Sahih Muslim', 'صحيح مسلم'],
  [/سنن ابوداؤد/g, 'Sunan Abi Dawud', 'سنن أبي داود'],
  [/سنن نسائی/g, 'Sunan an-Nasa’i', 'سنن النسائي'],
  [/سنن ابن ماجہ/g, 'Sunan Ibn Majah', 'سنن ابن ماجه'],
  [/جامع ترمذی/g, 'Jami‘ at-Tirmidhi', 'جامع الترمذي'],
  [/فتاویٰ عالمگیری/g, 'Fatawa Alamgiri', 'الفتاوى الهندية (العالمكيرية)'],
  [/کتاب الطہارۃ/g, 'Book of Purity', 'كتاب الطهارة'],
  [/جلد (\d+)/g, 'Vol. $1', 'ج $1'],
  [/حدیث/g, 'Hadith', 'حديث'],
  [/کدو:/g, 'Pumpkin:', 'القرع:'],
  [/سرکہ:/g, 'Vinegar:', 'الخل:'],
  [/شہد:/g, 'Honey:', 'العسل:'],
  [/کتاب «ایک دن حضور ﷺ کے ساتھ»/g, 'Book “Ek Din Huzoor ﷺ ke Saath”', 'كتاب «يوم مع النبي ﷺ»'],
  [/مسواک کی سنتیں/g, 'Sunnahs of the miswak', 'سنن السواك'],
  [/سوتے وقت کی سنتیں/g, 'Sunnahs of sleeping', 'سنن النوم'],
  [/جوتا پہننے کی سنتیں/g, 'Sunnahs of wearing shoes', 'سنن لبس الحذاء'],
  [/شمائل ترمذی/g, 'Shama’il at-Tirmidhi', 'الشمائل للترمذي'],
  [/طبرانی/g, 'At-Tabarani', 'الطبراني'],
  [/مشکوٰۃ/g, 'Mishkat', 'مشكاة المصابيح'],
  [/امام نوویؒ/g, 'Imam an-Nawawi', 'الإمام النووي'],
  [/عمل الیوم واللیلۃ، ابن السنی/g, '‘Amal al-Yawm wa al-Laylah, Ibn as-Sunni', 'عمل اليوم والليلة لابن السني'],
  [/ملخصاً شمائل رسول اللہ ﷺ/g, 'summarised from Shama’il Rasulillah ﷺ', 'ملخّصًا من شمائل رسول الله ﷺ'],
  [/معارف السنن/g, 'Ma‘arif as-Sunan', 'معارف السنن'],
  [/کتاب الصلوٰۃ/g, 'Book of Prayer', 'كتاب الصلاة'],
  [/حضور ﷺ کا حلیہ مبارک — ڈاکٹر محمد اعظم رضا تبسم/g, 'The blessed appearance of the Prophet ﷺ, Dr Muhammad Azam Raza Tabassum', 'حلية النبي ﷺ، د. محمد أعظم رضا تبسم'],
  [/احیاء العلوم/g, 'Ihya’ ‘Ulum ad-Din', 'إحياء علوم الدين'],
  [/قرآن پاک، سورۃ النساء، آیت 43/g, 'The Qur’an, Surah an-Nisa, verse 43', 'القرآن الكريم، سورة النساء، الآية 43'],
  [/غسل کی سنتیں/g, 'Sunnahs of ghusl', 'سنن الغسل'],
  [/تیمم کی سنتیں/g, 'Sunnahs of tayammum', 'سنن التيمم'],
  [/مراقی مع الطحطاوی، باب الاذان/g, 'Maraqi al-Falah with at-Tahtawi, chapter of adhan', 'مراقي الفلاح مع الطحطاوي، باب الأذان'],
  [/صحیح ابن خزیمہ/g, 'Sahih Ibn Khuzaymah', 'صحيح ابن خزيمة'],
  [/مسجد آنے اور جانے کی سنتیں/g, 'Sunnahs of the masjid', 'سنن المسجد'],
  [/اذان و اقامت کی سنتیں/g, 'Sunnahs of adhan and iqamah', 'سنن الأذان والإقامة'],
  [/جمعہ کے دن کی سنتیں/g, 'Sunnahs of Friday', 'سنن يوم الجمعة'],
  [/سورۃ التوبہ، آیت 100/g, 'Surah at-Tawbah, verse 100', 'سورة التوبة، الآية 100'],
  [/سورۃ البقرہ، آیت 144/g, 'Surah al-Baqarah, verse 144', 'سورة البقرة، الآية 144'],
  [/نماز کی سنتیں/g, 'Sunnahs of prayer', 'سنن الصلاة'],
  [/قیام کی سنتیں/g, 'Sunnahs of standing', 'سنن القيام'],
  [/رکوع کی سنتیں/g, 'Sunnahs of ruku', 'سنن الركوع'],
  [/سجدے کی سنتیں/g, 'Sunnahs of sajdah', 'سنن السجود'],
  [/سترہ کی سنتیں/g, 'Sunnahs of the sutrah', 'سنن السترة'],
  [/الطحطاوی/g, 'At-Tahtawi', 'الطحطاوي'],
  [/ابن خزیمہ/g, 'Ibn Khuzaymah', 'ابن خزيمة'],
  [/کنز العمال/g, 'Kanz al-‘Ummal', 'كنز العمال'],
  [/مراسیل ابی داؤد/g, 'Marasil Abi Dawud', 'مراسيل أبي داود'],
  [/سنن بیہقی/g, 'Sunan al-Bayhaqi', 'سنن البيهقي'],
  [/مسند امام اعظم/g, 'Musnad al-Imam al-A‘zam', 'مسند الإمام الأعظم'],
  [/کرسی پر نماز کی شرعی حیثیت — مولانا محمد علی کریمی/g, 'The ruling on praying on a chair, Mawlana Muhammad Ali Karimi', 'حكم الصلاة على الكرسي، مولانا محمد علي كريمي'],
  [/کیا بیٹھ کر نماز پڑھی جا سکتی ہے — محمد نبیل اشرف/g, 'Can one pray sitting? Muhammad Nabeel Ashraf', 'هل تجوز الصلاة جالسًا؟ محمد نبيل أشرف'],
  [/متفرق سنتیں اور آداب/g, 'Other sunnahs and manners', 'سنن وآداب متفرقة'],
  [/صحیح بخاری، جلد 7، باب رحمۃ الولد/g, 'Sahih al-Bukhari, Vol. 7, chapter on mercy to children', 'صحيح البخاري، ج 7، باب رحمة الولد'],
  [/باب اماطۃ الاذی/g, 'chapter on removing harm', 'باب إماطة الأذى'],
  [/سنن ترمذی/g, 'Sunan at-Tirmidhi', 'سنن الترمذي'],
  [/سنن ابی داؤد/g, 'Sunan Abi Dawud', 'سنن أبي داود'],
  [/القرآن، سورۃ القلم، آیت 4/g, 'The Qur’an, Surah al-Qalam, verse 4', 'القرآن، سورة القلم، الآية 4'],
  [/سورۃ البقرہ، آیت 264/g, 'Surah al-Baqarah, verse 264', 'سورة البقرة، الآية 264'],
  [/سورۃ المجادلہ، آیت 11/g, 'Surah al-Mujadilah, verse 11', 'سورة المجادلة، الآية 11'],
  [/سورۃ النور، آیت 21/g, 'Surah an-Nur, verse 21', 'سورة النور، الآية 21'],
  [/سورۃ الاحزاب، آیت 41/g, 'Surah al-Ahzab, verse 41', 'سورة الأحزاب، الآية 41'],
  [/سورۃ الحجرات، آیت (\d+)/g, 'Surah al-Hujurat, verse $1', 'سورة الحجرات، الآية $1'],
  [/سورۃ التحریم، آیت 6/g, 'Surah at-Tahrim, verse 6', 'سورة التحريم، الآية 6'],
  [/سورۃ المائدہ، آیت 105/g, 'Surah al-Ma’idah, verse 105', 'سورة المائدة، الآية 105'],
  [/حضور ﷺ کی زندگی کا ایک دن/g, 'A day in the life of the Prophet ﷺ', 'يوم في حياة النبي ﷺ'],
  [/صفحہ (\d+)/g, 'p. $1', 'ص $1'],
];
export function refIn(ur: string, lang: Lang): string {
  if (lang === 'ur') return ur;
  let s = ur;
  for (const [re, en, ar] of REF_WORDS) s = s.replace(re, lang === 'en' ? en : ar);
  if (lang === 'en') s = s.replace(/،/g, ',');
  return s;
}

// ---------- context ----------
const KEY = 'ekdin.lang';
type Ctx = { lang: Lang; setLang: (x: Lang) => void; t: (k: UIKey, vars?: Record<string, string | number>) => string; tr: (x: L) => string };
const LangCtx = createContext<Ctx>(null!);

function initial(): Lang {
  try {
    const s = localStorage.getItem(KEY) as Lang | null;
    if (s && LANGS.some((x) => x.id === s)) return s;
  } catch { /* storage unavailable */ }
  return 'ur';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const setLang = (x: Lang) => {
    setLangState(x);
    try { localStorage.setItem(KEY, x); } catch { /* storage unavailable */ }
  };
  useEffect(() => {
    const meta = LANGS.find((x) => x.id === lang)!;
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.documentElement.className = `lang-${lang}`;
    document.title = `${UI.brandName[lang]} — ${UI.tagline[lang]}`;
  }, [lang]);
  const tr = (x: L) => x[lang];
  const t = (k: UIKey, vars?: Record<string, string | number>) => {
    let s = UI[k][lang];
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, String(b));
    return s;
  };
  return <LangCtx.Provider value={{ lang, setLang, t, tr }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
export const speechLang = (lang: Lang) => LANGS.find((x) => x.id === lang)!.speech;
