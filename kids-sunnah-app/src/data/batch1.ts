// Batch 1 of the remaining chapters: daily life.
// Book chapters 7 (clothes), 8 (shoes), 9 (washroom), 17 (water), 18 (meeting people),
// 19 (guests), 20 (hair), 25 (entering/leaving home), 28 (yawning), 29 (sneezing).
// Same rules as stops.ts: wording from the book, reference on every card, picture only of what the card says.

import { l } from '../i18n';
import type { Stop } from './stops';

export const BATCH1: Stop[] = [
  {
    id: 'clothes',
    title: l('کپڑے پہننا', 'Getting dressed', 'اللباس'),
    time: l('صبح', 'Morning', 'الصباح'),
    emoji: '👕',
    sky: ['#c3f0ff', '#e0d4ff'],
    habit: l('کپڑے دائیں طرف سے پہنے', 'dressed starting with the right side', 'لبستُ ثيابي باليمين'),
    cards: [
      {
        text: l('حضور ﷺ ہر کام دائیں جانب سے شروع کرتے تھے۔', 'The Prophet ﷺ began every good thing from the right.', 'كان النبي ﷺ يبدأ كل أمر حسن باليمين.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 168 — جامع ترمذی، جلد 1، حدیث 1821', icon: '👉',
      },
      {
        text: l('کُرتا یا قمیص پہنیں تو پہلے دائیں بازو میں ہاتھ ڈالیں۔', 'When you put on a shirt or kurta, put your right arm in first.', 'إذا لبستَ القميص فأدخل يدك اليمنى أولًا.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 168', img: 'clothes_kurta',
      },
      {
        text: l('شلوار یا پاجامہ پہنیں تو پہلے دایاں پاؤں ڈالیں۔ کپڑے اُتارتے وقت پہلے بائیں طرف سے اُتاریں۔', 'When you put on trousers, put your right leg in first. When taking clothes off, start with the left.', 'إذا لبستَ السروال فأدخل رجلك اليمنى أولًا، وعند الخلع ابدأ باليسرى.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 168', img: 'clothes_pajama',
      },
      {
        text: l('حضور ﷺ کو سفید رنگ کا کپڑا پسند تھا، اور آپ ﷺ نے سفید کپڑے پہننے کی تلقین فرمائی۔', 'The Prophet ﷺ liked white clothes and encouraged wearing white.', 'كان النبي ﷺ يحب الثياب البيض وحثّ على لبسها.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 660 — جامع ترمذی، جلد 2، حدیث 7142', icon: '🤍',
      },
      {
        text: l('حضور ﷺ کو دُھلے ہوئے اور صاف ستھرے کپڑے پہننا پسند تھا۔', 'The Prophet ﷺ liked to wear washed, clean clothes.', 'كان النبي ﷺ يحب لبس الثياب النظيفة المغسولة.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 662 — مشکوٰۃ، حدیث 4154', icon: '🧺',
      },
      {
        text: l('نیا کپڑا پہنیں تو یہ دعا پڑھیں:', 'When you wear new clothes, say this dua:', 'إذا لبستَ ثوبًا جديدًا فقل:'),
        dua: 'اَللّٰهُمَّ لَكَ الْحَمْدُ اَنْتَ كَسَوْتَنِيْهِ، اَسْاَلُكَ مِنْ خَيْرِهٖ وَخَيْرِ مَا صُنِعَ لَهٗ، وَاَعُوْذُ بِكَ مِنْ شَرِّهٖ وَشَرِّ مَا صُنِعَ لَهٗ',
        meaning: l(
          'اے اللہ! تمام تعریفیں تیرے لیے ہیں، تو نے مجھے یہ پہنایا۔ میں تجھ سے اس کی بھلائی اور جس مقصد کے لیے یہ بنایا گیا اس کی بھلائی مانگتا ہوں، اور اس کی برائی اور جس مقصد کے لیے یہ بنایا گیا اس کی برائی سے تیری پناہ چاہتا ہوں۔',
          'O Allah, all praise is Yours; You clothed me with it. I ask You for its good and the good it was made for, and I seek Your protection from its harm and the harm it was made for.',
          '',
        ),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 622 — جامع ترمذی، جلد 1، حدیث 1823', icon: '🤲',
      },
      {
        text: l('پاجامہ اور شلوار ٹخنوں سے اوپر رکھیں۔ حضور ﷺ نے تکبر سے کپڑا زمین پر گھسیٹنے سے منع فرمایا۔', 'Keep trousers above the ankles. The Prophet ﷺ forbade dragging clothes on the ground out of pride.', 'اجعل السروال فوق الكعبين؛ نهى النبي ﷺ عن جرّ الثوب خُيَلاء.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5784 — صحیح مسلم، جلد 3، حدیث 5420', icon: '👖',
      },
      {
        text: l('حضور ﷺ نے مردوں کو ریشمی کپڑا پہننے سے منع فرمایا؛ عورتوں کے لیے ریشمی کپڑا جائز ہے۔', 'The Prophet ﷺ forbade men from wearing silk; silk is allowed for women.', 'نهى النبي ﷺ الرجال عن لبس الحرير، وهو مباح للنساء.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5828، 5840 — صحیح مسلم، جلد 3، حدیث 5368، 5388', icon: '🧣',
      },
      {
        text: l('دوپٹہ یا چادر اوڑھیں تو دائیں جانب سے اپنے اوپر اوڑھیں۔', 'When you put on a scarf or shawl, wrap it over yourself from the right.', 'إذا لبستِ الخمار أو الرداء فابدئي من الجهة اليمنى.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 168', icon: '🧕',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('قمیص پہنتے وقت پہلے کون سا بازو؟', 'Which arm goes into the shirt first?', 'أي يد تُدخلها في القميص أولًا؟'), options: [{ label: l('دایاں', 'Right', 'اليمنى'), emoji: '👉', correct: true }, { label: l('بایاں', 'Left', 'اليسرى'), emoji: '👈' }], why: l('حضور ﷺ ہر اچھا کام دائیں طرف سے شروع کرتے تھے۔', 'The Prophet ﷺ began good things from the right.', 'كان النبي ﷺ يبدأ باليمين.') },
        { q: l('کپڑے اُتارتے وقت پہلے کون سی طرف؟', 'Which side do we take off first?', 'بأي جهة نبدأ عند الخلع؟'), options: [{ label: l('دائیں', 'Right', 'اليمين'), emoji: '👉' }, { label: l('بائیں', 'Left', 'اليسار'), emoji: '👈', correct: true }], why: l('اُتارتے وقت بائیں طرف سے شروع کریں۔', 'When taking off, start with the left.', 'عند الخلع ابدأ باليسار.') },
        { q: l('حضور ﷺ کو کون سا رنگ پسند تھا؟', 'Which colour of clothes did the Prophet ﷺ like?', 'أي لون أحبّه النبي ﷺ للثياب؟'), options: [{ label: l('سفید', 'White', 'الأبيض'), emoji: '🤍', correct: true }, { label: l('کوئی بھی نہیں', 'None', 'لا شيء'), emoji: '❔' }], why: l('حضور ﷺ کو سفید کپڑا پسند تھا۔', 'The Prophet ﷺ liked white clothes.', 'كان النبي ﷺ يحب الثياب البيض.') },
        { q: l('نیا کپڑا پہنیں تو؟', 'You wear new clothes. What do you do?', 'لبستَ ثوبًا جديدًا، ماذا تفعل؟'), options: [{ label: l('دعا پڑھیں', 'Say the dua', 'أقول الدعاء'), emoji: '🤲', correct: true }, { label: l('دوسروں کو دکھا کر اِترائیں', 'Show off', 'أتفاخر به'), emoji: '😎' }], why: l('نیا کپڑا پہن کر اللہ کا شکر اور دعا سنت ہے۔', 'Thanking Allah with the dua for new clothes is Sunnah.', 'حمد الله بدعاء الثوب الجديد سنة.') },
      ],
    },
  },
  {
    id: 'shoes',
    title: l('جوتا پہننا', 'Shoes', 'الحذاء'),
    time: l('باہر جانے سے پہلے', 'Before going out', 'قبل الخروج'),
    emoji: '👟',
    sky: ['#ffe29f', '#ffa99f'],
    habit: l('دایاں جوتا پہلے پہنا', 'put my right shoe on first', 'لبستُ الحذاء الأيمن أولًا'),
    cards: [
      {
        text: l('جوتا پہنتے وقت پہلے دائیں پاؤں میں، پھر بائیں پاؤں میں پہنیں۔', 'When putting on shoes, start with the right foot, then the left.', 'عند لبس الحذاء ابدأ بالرجل اليمنى ثم اليسرى.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5854 — صحیح مسلم، جلد 3، حدیث 5462', img: 'shoes',
      },
      {
        text: l('جوتا اُتارتے وقت پہلے بائیں پاؤں سے، پھر دائیں پاؤں سے اُتاریں۔', 'When taking shoes off, start with the left foot, then the right.', 'عند خلع الحذاء ابدأ باليسرى ثم اليمنى.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5855 — صحیح مسلم، جلد 3، حدیث 5462', img: 'shoes',
      },
      {
        text: l('حضور ﷺ نے ایک پاؤں میں جوتا پہن کر چلنے سے منع فرمایا: دونوں پہنو یا دونوں اُتار دو۔', 'The Prophet ﷺ forbade walking in one shoe: wear both or take both off.', 'نهى النبي ﷺ عن المشي في نعل واحدة: البسهما جميعًا أو اخلعهما جميعًا.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5856 — صحیح مسلم، جلد 3، حدیث 5462', icon: '🚫',
      },
      {
        text: l('موزے اور بند جوتے پہننے سے پہلے جھاڑ لیں، تاکہ کوئی کیڑا اندر نہ ہو۔', 'Shake out socks and closed shoes before wearing them, in case an insect is inside.', 'انفض الجوارب والأحذية المغلقة قبل لبسها خشية حشرة في داخلها.'),
        ref: 'طبرانی — شمائل ترمذی، صفحہ 60', icon: '🦂',
      },
      {
        text: l('مسجد میں کوئی آپ کا جوتا غلطی سے لے جائے تو کسی اور کا جوتا پہن کر نہ جائیں؛ اس سے دوسرے کو بھی پریشانی ہوگی۔', 'If someone takes your shoes at the masjid by mistake, don’t wear someone else’s; that would trouble them too.', 'إن أخذ أحدٌ حذاءك في المسجد خطأً فلا تلبس حذاء غيرك، فتؤذيه أيضًا.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، جوتا پہننے کی سنتیں', icon: '🕌',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('جوتا پہنتے وقت پہلے کون سا پاؤں؟', 'Which foot goes into a shoe first?', 'أي رجل تلبس الحذاء أولًا؟'), options: [{ label: l('دایاں پاؤں', 'Right foot', 'اليمنى'), emoji: '🦶', correct: true }, { label: l('بایاں پاؤں', 'Left foot', 'اليسرى'), emoji: '🦵' }], why: l('پہنتے وقت دائیں پاؤں سے شروع کریں۔', 'Start with the right foot when putting on.', 'ابدأ باليمنى عند اللبس.') },
        { q: l('جوتا اُتارتے وقت پہلے کون سا پاؤں؟', 'Which shoe comes off first?', 'أي حذاء تخلعه أولًا؟'), options: [{ label: l('دایاں پاؤں', 'Right foot', 'اليمنى'), emoji: '🦶' }, { label: l('بایاں پاؤں', 'Left foot', 'اليسرى'), emoji: '🦵', correct: true }], why: l('اُتارتے وقت بائیں پاؤں سے شروع کریں۔', 'Start with the left foot when taking off.', 'ابدأ باليسرى عند الخلع.') },
        { q: l('ایک ہی جوتا پہن کر چلنا؟', 'Walking in just one shoe?', 'المشي بحذاء واحد؟'), options: [{ label: l('ٹھیک ہے', 'It’s fine', 'لا بأس'), emoji: '👟' }, { label: l('نہیں، دونوں پہنیں', 'No, wear both', 'لا، البس الاثنين'), emoji: '👟👟', correct: true }], why: l('حضور ﷺ نے ایک جوتا پہن کر چلنے سے منع فرمایا۔', 'The Prophet ﷺ forbade walking in one shoe.', 'نهى النبي ﷺ عن المشي في نعل واحدة.') },
        { q: l('بند جوتا پہننے سے پہلے کیا کریں؟', 'What do we do before putting on closed shoes?', 'ماذا نفعل قبل لبس الحذاء المغلق؟'), options: [{ label: l('جھاڑ لیں', 'Shake it out', 'ننفضه'), emoji: '🫳', correct: true }, { label: l('سیدھا پہن لیں', 'Just put it on', 'نلبسه مباشرة'), emoji: '⚡' }], why: l('جھاڑ لیں تاکہ کوئی موذی کیڑا اندر نہ ہو۔', 'Shake it so no harmful insect is inside.', 'ننفضه حتى لا تكون فيه حشرة مؤذية.') },
      ],
    },
  },
  {
    id: 'washroom',
    title: l('بیت الخلاء', 'The washroom', 'دخول الخلاء'),
    time: l('صبح', 'Morning', 'الصباح'),
    emoji: '🚪',
    sky: ['#d4fc79', '#96e6a1'],
    habit: l('بیت الخلاء کی دعا پڑھی اور بایاں پاؤں پہلے رکھا', 'said the washroom dua and stepped in with my left foot', 'قرأتُ دعاء الخلاء ودخلتُ باليسرى'),
    cards: [
      {
        text: l('بیت الخلاء میں داخل ہونے سے پہلے یہ دعا پڑھیں اور پہلے بایاں پاؤں اندر رکھیں:', 'Before entering the washroom, say this dua and step in with your left foot first:', 'قبل دخول الخلاء قل هذا الدعاء وقدّم رجلك اليسرى:'),
        dua: 'اَللّٰهُمَّ اِنِّيْٓ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَآئِثِ',
        meaning: l('اے اللہ! میں ناپاکی اور ناپاک چیزوں سے تیری پناہ میں آتا ہوں۔', 'O Allah, I seek Your protection from all evil and impure things.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 142 — صحیح مسلم، جلد 1، حدیث 829', img: 'washroom_enter',
      },
      {
        text: l('بیت الخلاء میں باتیں نہ کریں، ذکر نہ کریں، اور سلام کا جواب بھی نہ دیں۔', 'Don’t talk or do dhikr in the washroom, and don’t answer a salam there.', 'لا تتكلم ولا تذكر الله في الخلاء، ولا تردّ السلام.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 821 — سنن ابوداؤد، جلد 1، حدیث 15', icon: '🤫',
      },
      {
        text: l('بیت الخلاء میں قبلہ کی طرف نہ منہ کریں اور نہ پیٹھ۔', 'In the washroom, neither face the Qiblah nor turn your back to it.', 'لا تستقبل القبلة ولا تستدبرها في الخلاء.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 144 — جامع ترمذی، جلد 1، حدیث 7', icon: '🧭',
      },
      {
        text: l('صفائی کے لیے بایاں ہاتھ استعمال کریں، اور پانی سے صفائی کرنا افضل ہے (ٹشو بھی استعمال کیا جا سکتا ہے)۔', 'Use your left hand for cleaning yourself; cleaning with water is best (tissue may also be used).', 'استعمل يدك اليسرى في الاستنجاء، والماء أفضل (ويجوز المناديل).'),
        ref: 'صحیح بخاری، جلد 1، حدیث 153، 154 — سنن ابوداؤد، جلد 1، حدیث 31، 43', icon: '💧',
      },
      {
        text: l('نہانے کی جگہ پر پیشاب نہ کریں؛ حضور ﷺ نے اس سے منع فرمایا۔', 'Don’t urinate where you take a bath; the Prophet ﷺ forbade it.', 'لا تبُل في مكان الاغتسال؛ نهى النبي ﷺ عن ذلك.'),
        ref: 'سنن نسائی، جلد 1، حدیث 36', icon: '🚿',
      },
      {
        text: l('باہر آتے وقت پہلے دایاں پاؤں باہر رکھیں اور یہ دعا پڑھیں:', 'When coming out, step out with your right foot and say:', 'عند الخروج قدّم رجلك اليمنى وقل:'),
        dua: 'غُفْرَانَكَ',
        meaning: l('(اے اللہ) میں تجھ سے بخشش چاہتا ہوں۔', '(O Allah) I ask Your forgiveness.', ''),
        ref: 'سنن ابن ماجہ، جلد 1، حدیث 320 — جامع ترمذی، جلد 1، حدیث 6', img: 'washroom_exit',
      },
      {
        text: l('باہر آ کر یہ دعا پڑھنا بھی ثابت ہے:', 'This dua after coming out is also reported:', 'ويُروى بعد الخروج أيضًا:'),
        dua: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَذْهَبَ عَنِّي الْاَذٰى وَعَافَانِيْ',
        meaning: l('تمام تعریفیں اُس اللہ کے لیے ہیں جس نے تکلیف مجھ سے دور کر دی اور عافیت بخشی۔', 'All praise is for Allah, who removed the discomfort from me and gave me well-being.', ''),
        ref: 'سنن ابن ماجہ، جلد 1، حدیث 322', icon: '🤲',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('بیت الخلاء کی سنت ترتیب بنائیں', 'Put the washroom Sunnahs in order', 'رتّب سنن الخلاء'),
      steps: [
        { label: l('داخل ہونے کی دعا', 'Dua before entering', 'دعاء الدخول'), icon: '🤲' },
        { label: l('بایاں پاؤں اندر', 'Left foot in', 'اليسرى أولًا'), img: 'washroom_enter' },
        { label: l('اندر خاموش رہیں', 'Stay quiet inside', 'الصمت في الداخل'), icon: '🤫' },
        { label: l('دایاں پاؤں باہر', 'Right foot out', 'اليمنى عند الخروج'), img: 'washroom_exit' },
        { label: l('غُفرانک', 'Ghufranak', 'غفرانك'), icon: '💚' },
      ],
    },
  },
  {
    id: 'water',
    title: l('پانی پینا', 'Drinking water', 'الشرب'),
    time: l('دن بھر', 'All day', 'طوال اليوم'),
    emoji: '🥛',
    sky: ['#a1c4fd', '#c2e9fb'],
    habit: l('بیٹھ کر، دائیں ہاتھ سے، تین سانس میں پانی پیا', 'drank sitting, with my right hand, in three breaths', 'شربتُ جالسًا بيميني على ثلاثة أنفاس'),
    cards: [
      {
        text: l('پانی دائیں ہاتھ سے پینا سنت ہے۔', 'Drinking with the right hand is Sunnah.', 'الشرب باليمين سنة.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 5233', img: 'water_right',
      },
      {
        text: l('پانی پینے سے پہلے بسم اللہ پڑھیں۔', 'Say Bismillah before drinking.', 'سمِّ الله قبل الشرب.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5630', img: 'water_bismillah',
      },
      {
        text: l('تین سانسوں میں پانی پئیں۔ حضور ﷺ نے برتن کے اندر سانس لینے سے منع فرمایا؛ سانس لیتے وقت برتن منہ سے ہٹا لیں۔', 'Drink in three breaths. The Prophet ﷺ forbade breathing into the cup; move it away from your mouth to breathe.', 'اشرب على ثلاثة أنفاس، ونهى النبي ﷺ عن التنفس في الإناء؛ أبعده عن فمك عند التنفس.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5630، 5631 — صحیح مسلم، جلد 3، حدیث 5253، 5255', img: 'water_breaths',
      },
      {
        text: l('بیٹھ کر پانی پینا سنت ہے؛ حضور ﷺ نے کھڑے ہو کر پینے سے منع فرمایا۔', 'Drinking while sitting is Sunnah; the Prophet ﷺ forbade drinking while standing.', 'الشرب جالسًا سنة، ونهى النبي ﷺ عن الشرب قائمًا.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 5242، 5243، 5244 — سنن ابوداؤد، جلد 3، حدیث 318', img: 'water_sit',
      },
      {
        text: l('آبِ زمزم اور وضو کا بچا ہوا پانی کھڑے ہو کر پینا بھی سنت ہے۔', 'Drinking Zamzam water, and water left over from wudu, while standing is also Sunnah.', 'ويُسنّ شرب ماء زمزم وفضل الوضوء قائمًا.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5616، 5617 — صحیح مسلم، جلد 3، حدیث 5248', icon: '🕋',
      },
      {
        text: l('پینے کی کسی چیز میں پھونک نہ ماریں، اور ٹوٹے ہوئے کنارے سے نہ پئیں۔', 'Don’t blow into any drink, and don’t drink from a chipped edge of a cup.', 'لا تنفخ في الشراب، ولا تشرب من الموضع المكسور من الإناء.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 323 — جامع ترمذی، جلد 1، حدیث 1949', icon: '🚫',
      },
      {
        text: l('مشکیزے یا بڑے برتن کو منہ لگا کر نہ پئیں (پانی اچانک زیادہ آ سکتا ہے اور اندر کچھ نظر نہیں آتا)۔ دیکھ کر پئیں۔', 'Don’t drink straight from the mouth of a water-skin or big container (water may gush, and you can’t see inside). Look before you drink.', 'لا تشرب من فم القربة أو الإناء الكبير (قد يندفع الماء ولا ترى ما فيه). انظر قبل أن تشرب.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 5239، 5240 — سنن ابن ماجہ، جلد 2، حدیث 1209', img: 'water_look',
      },
      {
        text: l('پانی پلاتے وقت دائیں جانب سے شروع کریں، اور پلانے والا خود آخر میں پئے۔', 'When serving drinks, start from the right, and the one serving drinks last.', 'عند سقي الناس ابدأ بمن على اليمين، وساقي القوم آخرهم شربًا.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5620 — سنن ابوداؤد، جلد 3، حدیث 326 — جامع ترمذی، جلد 1، حدیث 1956', icon: '🫗',
      },
      {
        text: l('پی کر الحمد للہ کہیں۔ دودھ پی کر یہ دعا پڑھیں، پھر پانی سے کُلّی کریں (دودھ میں چکناہٹ ہوتی ہے):', 'Say Alhamdulillah after drinking. After milk, say this dua, then rinse your mouth (milk is greasy):', 'قل: الحمد لله بعد الشرب. وبعد اللبن قل هذا الدعاء ثم تمضمض (فإن له دسمًا):'),
        dua: 'اَللّٰهُمَّ بَارِكْ لَنَا فِيْهِ وَزِدْنَا مِنْهُ',
        meaning: l('اے اللہ! ہمیں اس میں برکت دے اور ہمیں یہ زیادہ عطا فرما۔', 'O Allah, bless it for us and give us more of it.', ''),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 331 — جامع ترمذی، جلد 1، حدیث 83 — سنن نسائی، جلد 1، حدیث 189', img: 'water_hamd',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('پانی پینے کی سنتیں ترتیب سے', 'The Sunnahs of drinking, in order', 'سنن الشرب بالترتيب'),
      steps: [
        { label: l('دایاں ہاتھ', 'Right hand', 'اليد اليمنى'), img: 'water_right' },
        { label: l('بسم اللہ', 'Bismillah', 'بسم الله'), img: 'water_bismillah' },
        { label: l('دیکھ کر پینا', 'Look first', 'النظر قبل الشرب'), img: 'water_look' },
        { label: l('بیٹھ کر پینا', 'Sit down', 'الجلوس'), img: 'water_sit' },
        { label: l('تین سانس', 'Three breaths', 'ثلاثة أنفاس'), img: 'water_breaths' },
        { label: l('الحمد للہ', 'Alhamdulillah', 'الحمد لله'), img: 'water_hamd' },
      ],
    },
  },
  {
    id: 'hair',
    title: l('بال اور ناخن', 'Hair and nails', 'الشعر والأظافر'),
    time: l('صبح', 'Morning', 'الصباح'),
    emoji: '💇',
    sky: ['#fbc2eb', '#a6c1ee'],
    habit: l('کنگھا دائیں طرف سے کیا', 'combed my hair starting from the right', 'سرّحتُ شعري بدءًا باليمين'),
    cards: [
      {
        text: l('بالوں میں کنگھا کرتے وقت پہلے دائیں طرف کنگھا کرنا سنت ہے۔', 'When combing, start with the right side. This is Sunnah.', 'عند التسريح ابدأ بالجهة اليمنى، وهذا سنة.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 426 — صحیح بخاری، جلد 7، حدیث 5926', img: 'hair_comb',
      },
      {
        text: l('بالوں کے درمیان مانگ نکالنا سنت ہے۔', 'Parting the hair in the middle is Sunnah.', 'فرق الشعر من الوسط سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5917 — سنن ابوداؤد، جلد 3، حدیث 787', icon: '💇',
      },
      {
        text: l('بالوں کو دھونا، صاف رکھنا، تیل لگانا اور کنگھا کرنا سنت ہے؛ ضرورت نہ ہو تو کنگھا کرنے میں ناغہ بھی کریں۔', 'Washing, cleaning, oiling and combing the hair is Sunnah; when not needed, skip combing some days.', 'غسل الشعر وتنظيفه ودهنه وتسريحه سنة، ولا يُكثر من التسريح بلا حاجة.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 758، 762 — جامع ترمذی، جلد 1، حدیث 1810', icon: '🧴',
      },
      {
        text: l('تیل لگانے کا طریقہ: بائیں ہتھیلی میں تیل لیں، بسم اللہ پڑھ کر دائیں ہاتھ کی اُنگلی سے پہلے بھنووں پر لگائیں (پہلے دائیں)، پھر پلکوں پر، پھر دونوں ہاتھوں سے سر کے درمیان سے پورے سر پر۔', 'How to oil: take oil in your left palm, say Bismillah, and with a finger of the right hand apply it first to the eyebrows (right first), then the eyelashes, then with both hands over the whole head from the middle.', 'طريقة الدهن: ضع الدهن في كفك اليسرى، وسمِّ الله، وادهن بإصبع اليمنى الحاجبين (الأيمن أولًا) ثم الأهداب، ثم الرأس كله باليدين من الوسط.'),
        ref: 'عمل الیوم واللیلۃ، ابن السنی — ملخصاً شمائل رسول اللہ ﷺ', img: 'oil_brows',
      },
      {
        text: l('سر اور داڑھی کے بالوں میں خوشبو لگانا سنت ہے۔', 'Applying perfume to the hair and beard is Sunnah.', 'التطيب في شعر الرأس واللحية سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5923', icon: '🌸',
      },
      {
        text: l('حضور ﷺ نے داڑھی بڑھانے اور مونچھیں کم کرنے کا حکم دیا۔ داڑھی رکھنا انبیاء کی سنت ہے۔', 'The Prophet ﷺ commanded letting the beard grow and trimming the moustache. Keeping a beard is the Sunnah of the prophets.', 'أمر النبي ﷺ بإعفاء اللحية وقصّ الشارب، وإعفاء اللحية من سنن الأنبياء.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5893 — سنن ابوداؤد، جلد 3، حدیث 797', icon: '🧔',
      },
      {
        text: l('ناخن کاٹنا فطرت کی سنت ہے۔ ناخن، مونچھ وغیرہ چالیس دن سے زیادہ نہ چھوڑیں۔', 'Cutting the nails is a natural Sunnah (fitrah). Don’t leave nails or moustache uncut for more than forty days.', 'تقليم الأظافر من سنن الفطرة، ولا تُترك الأظافر والشارب أكثر من أربعين يومًا.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5891 — سنن ابوداؤد، جلد 3، حدیث 798', icon: '✂️',
      },
      {
        text: l('ہاتھ کے ناخن: دائیں ہاتھ کی شہادت کی اُنگلی سے شروع کر کے چھوٹی اُنگلی تک، پھر بائیں ہاتھ کی چھوٹی اُنگلی سے انگوٹھے تک، اور آخر میں دائیں انگوٹھے کا ناخن کاٹیں۔', 'Fingernails: start with the right index finger to the little finger, then the left little finger to the thumb, and finally the right thumb.', 'أظافر اليدين: ابدأ بسبابة اليمنى إلى الخنصر، ثم خنصر اليسرى إلى الإبهام، ثم إبهام اليمنى أخيرًا.'),
        ref: 'امام نوویؒ — کتاب «ایک دن حضور ﷺ کے ساتھ»', img: 'nails_hands',
      },
      {
        text: l('پاؤں کے ناخن: دائیں پاؤں کی چھوٹی اُنگلی سے انگوٹھے تک، پھر بائیں پاؤں کے انگوٹھے سے چھوٹی اُنگلی تک کاٹیں۔', 'Toenails: from the little toe of the right foot to its big toe, then from the big toe of the left foot to its little toe.', 'أظافر القدمين: من خنصر اليمنى إلى إبهامها، ثم من إبهام اليسرى إلى خنصرها.'),
        ref: 'امام نوویؒ — کتاب «ایک دن حضور ﷺ کے ساتھ»', img: 'nails_feet',
      },
      {
        text: l('حضور ﷺ نے سفید بال اُکھیڑنے سے منع فرمایا اور فرمایا: سفید بال مؤمن کا نور ہے۔', 'The Prophet ﷺ forbade plucking white hairs, and said a white hair is the light of the believer.', 'نهى النبي ﷺ عن نتف الشيب وقال: إنه نور المسلم.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 800 — جامع ترمذی، جلد 2، حدیث 727 — سنن نسائی، جلد 3، حدیث 5073', icon: '🤍',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('کنگھا کہاں سے شروع کریں؟', 'Where do we start combing?', 'من أين نبدأ التسريح؟'), options: [{ label: l('دائیں طرف', 'Right side', 'اليمين'), emoji: '👉', correct: true }, { label: l('بائیں طرف', 'Left side', 'اليسار'), emoji: '👈' }], why: l('کنگھا پہلے دائیں طرف کرنا سنت ہے۔', 'Combing the right side first is Sunnah.', 'البدء باليمين في التسريح سنة.') },
        { q: l('ہاتھ کے ناخن کس اُنگلی سے شروع کریں؟', 'Which finger do we start cutting nails from?', 'بأي إصبع نبدأ تقليم الأظافر؟'), options: [{ label: l('دائیں شہادت کی اُنگلی', 'Right index finger', 'سبابة اليمنى'), emoji: '☝️', correct: true }, { label: l('بائیں انگوٹھا', 'Left thumb', 'إبهام اليسرى'), emoji: '👍' }], why: l('دائیں ہاتھ کی شہادت کی اُنگلی سے شروع کریں۔', 'Start with the index finger of the right hand.', 'ابدأ بسبابة اليد اليمنى.') },
        { q: l('ناخن زیادہ سے زیادہ کتنے دن میں کاٹ لیں؟', 'Cut nails within at most how many days?', 'في كم يومًا على الأكثر نقلّم الأظافر؟'), options: [{ label: l('40 دن', '40 days', '40 يومًا'), emoji: '📅', correct: true }, { label: l('کبھی نہیں', 'Never', 'أبدًا'), emoji: '🙅' }], why: l('چالیس دن سے زیادہ نہ چھوڑیں۔', 'Don’t leave them more than forty days.', 'لا تتركها أكثر من أربعين يومًا.') },
        { q: l('سفید بال نظر آیا؟', 'You see a white hair?', 'رأيتَ شعرة بيضاء؟'), options: [{ label: l('اُکھیڑ دیں', 'Pluck it', 'أنتفها'), emoji: '✋' }, { label: l('چھوڑ دیں، یہ نور ہے', 'Leave it, it’s light', 'أتركها، إنها نور'), emoji: '🤍', correct: true }], why: l('حضور ﷺ نے سفید بال اُکھیڑنے سے منع فرمایا۔', 'The Prophet ﷺ forbade plucking white hairs.', 'نهى النبي ﷺ عن نتف الشيب.') },
      ],
    },
  },
  {
    id: 'people',
    title: l('لوگوں سے ملنا', 'Meeting people', 'لقاء الناس'),
    time: l('دن میں', 'During the day', 'خلال النهار'),
    emoji: '🤝',
    sky: ['#f6d365', '#fda085'],
    habit: l('مسکرا کر سلام میں پہل کی', 'smiled and said salam first', 'ابتسمتُ وبدأتُ بالسلام'),
    cards: [
      {
        text: l('اپنے مسلمان بھائی سے مسکرا کر ملنا سنت ہے۔', 'Meeting your Muslim brother with a smile is Sunnah.', 'لقاء أخيك المسلم بوجه مبتسم سنة.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 6633 — جامع ترمذی، جلد 1، حدیث 2037', icon: '😊',
      },
      {
        text: l('ایک دوسرے سے ملتے وقت سلام کرنا سنت ہے۔', 'Saying salam when you meet each other is Sunnah.', 'السلام عند اللقاء سنة.'),
        dua: 'اَلسَّلَامُ عَلَيْكُمْ',
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1486', icon: '👋',
      },
      {
        text: l('حضور ﷺ نے فرمایا: چھوٹا بڑے کو سلام کرے، گزرنے والا بیٹھے ہوئے کو، اور سوار پیدل چلنے والے کو سلام کرے۔', 'The Prophet ﷺ said: the young greet the old, the one passing greets the one sitting, and the rider greets the one walking.', 'قال النبي ﷺ: يسلّم الصغير على الكبير، والمارّ على القاعد، والراكب على الماشي.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6232', icon: '🧒',
      },
      {
        text: l('حضور ﷺ نے فرمایا: اچھا وہ ہے جو سلام میں پہل کرے؛ اسے بھی سلام کرو جسے جانتے ہو اور اسے بھی جسے نہیں جانتے۔', 'The Prophet ﷺ said the best is the one who greets first; greet those you know and those you don’t.', 'قال النبي ﷺ: خيرهما الذي يبدأ بالسلام، وسلِّم على من عرفتَ ومن لم تعرف.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6236، 6237', icon: '🥇',
      },
      {
        text: l('آپس میں ملاقات ہو تو مصافحہ کریں۔ حضور ﷺ نے فرمایا: مصافحہ کرنے والوں کی جدا ہونے سے پہلے مغفرت کر دی جاتی ہے۔', 'Shake hands when you meet. The Prophet ﷺ said those who shake hands are forgiven before they part.', 'تصافحوا عند اللقاء؛ قال النبي ﷺ: ما من مسلمَين يلتقيان فيتصافحان إلا غُفر لهما قبل أن يفترقا.'),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1496', icon: '🤝',
      },
      {
        text: l('ملتے وقت حال احوال پوچھیں۔ حضور ﷺ مصافحہ کرتے تو اپنا ہاتھ پہلے نہیں چھڑاتے تھے، جب تک ملنے والا خود نہ چھوڑ دیتا۔', 'Ask how the person is. When the Prophet ﷺ shook hands, he did not pull his hand away first until the other person let go.', 'اسأل عن حاله. وكان النبي ﷺ إذا صافح لم ينزع يده حتى يكون الآخر هو الذي ينزع.'),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1504، 1505، 1510', icon: '💬',
      },
      {
        text: l('حضور ﷺ نے فرمایا: جب تمہارے پاس کوئی معزز آدمی آئے تو اس کا احترام کرو۔ حضور ﷺ سے گلے ملنا (معانقہ) بھی ثابت ہے۔', 'The Prophet ﷺ said: when an honoured person comes to you, show respect. Hugging (mu‘anaqah) is also reported from him ﷺ.', 'قال النبي ﷺ: إذا أتاكم كريم قوم فأكرموه. وثبتت عنه ﷺ المعانقة.'),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1506 — سنن ابوداؤد، جلد 3، حدیث 1773', icon: '🫂',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('کون پہلے سلام کرے؟', 'Who greets first?', 'من يبدأ بالسلام؟'),
      questions: [
        { q: l('آپ اور دادا جان، پہلے کون سلام کرے؟', 'You and Grandpa: who greets first?', 'أنت وجدّك، من يسلّم أولًا؟'), options: [{ label: l('میں (چھوٹا)', 'Me (younger)', 'أنا (الأصغر)'), emoji: '🧒', correct: true }, { label: l('دادا جان', 'Grandpa', 'الجد'), emoji: '👴' }], why: l('چھوٹا بڑے کو سلام کرے۔', 'The younger greets the older.', 'يسلّم الصغير على الكبير.') },
        { q: l('آپ گزر رہے ہیں، دوست بیٹھا ہے۔ پہلے کون؟', 'You’re walking past, your friend is sitting. Who first?', 'أنت تمرّ وصديقك جالس، من أولًا؟'), options: [{ label: l('گزرنے والا (میں)', 'The one passing (me)', 'المارّ (أنا)'), emoji: '🚶', correct: true }, { label: l('بیٹھنے والا', 'The one sitting', 'الجالس'), emoji: '🪑' }], why: l('گزرنے والا بیٹھے ہوئے کو سلام کرے۔', 'The one passing greets the one sitting.', 'يسلّم المارّ على القاعد.') },
        { q: l('سائیکل پر ہیں اور کوئی پیدل جا رہا ہے؟', 'You’re on a bicycle and someone is walking?', 'أنت على دراجة وآخر يمشي؟'), options: [{ label: l('سوار (میں)', 'The rider (me)', 'الراكب (أنا)'), emoji: '🚲', correct: true }, { label: l('پیدل والا', 'The walker', 'الماشي'), emoji: '🚶' }], why: l('سوار پیدل چلنے والے کو سلام کرے۔', 'The rider greets the walker.', 'يسلّم الراكب على الماشي.') },
        { q: l('کسی سے ملیں تو چہرہ کیسا ہو؟', 'How should your face be when you meet someone?', 'كيف يكون وجهك عند اللقاء؟'), options: [{ label: l('مسکراتا ہوا', 'Smiling', 'مبتسمًا'), emoji: '😊', correct: true }, { label: l('غصے والا', 'Grumpy', 'عابسًا'), emoji: '😠' }], why: l('مسکرا کر ملنا سنت ہے۔', 'Meeting with a smile is Sunnah.', 'الابتسامة عند اللقاء سنة.') },
        { q: l('مصافحہ میں ہاتھ پہلے کون چھڑائے؟', 'In a handshake, who lets go first?', 'في المصافحة، من يترك اليد أولًا؟'), options: [{ label: l('جلدی چھڑا لوں', 'I pull away quickly', 'أسحب يدي سريعًا'), emoji: '💨' }, { label: l('دوسرا چھوڑے تو', 'Wait until they let go', 'أنتظر حتى يترك'), emoji: '🤝', correct: true }], why: l('حضور ﷺ اپنا ہاتھ پہلے نہیں چھڑاتے تھے۔', 'The Prophet ﷺ did not pull his hand away first.', 'كان النبي ﷺ لا ينزع يده أولًا.') },
      ],
    },
  },
  {
    id: 'home',
    title: l('گھر آنا جانا', 'Coming and going home', 'دخول البيت والخروج'),
    time: l('دن میں', 'During the day', 'خلال النهار'),
    emoji: '🏡',
    sky: ['#84fab0', '#8fd3f4'],
    habit: l('گھر میں سلام کر کے داخل ہوا', 'said salam when I came home', 'سلّمتُ عند دخول البيت'),
    cards: [
      {
        text: l('گھر میں داخل ہو کر سلام کریں۔', 'Say salam when you enter your home.', 'سلِّم إذا دخلتَ بيتك.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1657 — جامع ترمذی، جلد 2، حدیث 592', icon: '👋',
      },
      {
        text: l('گھر میں داخل ہوتے وقت پہلے دایاں پاؤں اندر رکھیں اور یہ دعا پڑھیں:', 'When entering the home, step in with your right foot and say:', 'عند دخول البيت قدّم رجلك اليمنى وقل:'),
        dua: 'اَللّٰهُمَّ اِنِّيْٓ اَسْاَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا، وَعَلَى اللّٰهِ رَبِّنَا تَوَكَّلْنَا',
        meaning: l('اے اللہ! میں تجھ سے داخل ہونے کی بھلائی اور نکلنے کی بھلائی مانگتا ہوں۔ اللہ کے نام سے ہم داخل ہوئے اور اللہ کے نام سے نکلے، اور اپنے رب اللہ پر ہم بھروسہ رکھتے ہیں۔', 'O Allah, I ask You for the good of entering and the good of leaving. In Allah’s name we enter, in Allah’s name we leave, and in Allah our Lord we trust.', ''),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1657', img: 'home_enter',
      },
      {
        text: l('کسی کے گھر جائیں تو تین بار اجازت مانگیں۔ اجازت مل جائے تو بہتر، ورنہ واپس آ جائیں اور اس بات کا بُرا نہ منائیں۔', 'When visiting someone, ask permission up to three times. If allowed, good; if not, come back and don’t feel upset.', 'إذا زرتَ أحدًا فاستأذن ثلاثًا؛ فإن أُذن لك فادخل وإلا فارجع ولا تحزن.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6245 — صحیح مسلم، جلد 3، حدیث 5591 — جامع ترمذی، جلد 2، حدیث 588', img: 'home_knock',
      },
      {
        text: l('اجازت مانگتے وقت دروازے کے سامنے نہیں، ایک طرف (بہتر ہے دائیں جانب) کھڑے ہوں، تاکہ گھر کے اندر نظر نہ جائے۔', 'When asking permission, stand to one side of the door (preferably the right), not in front, so you don’t look inside the house.', 'عند الاستئذان قف بجانب الباب (والأفضل الأيمن) لا أمامه، حتى لا ترى ما في البيت.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6241، 6242 — جامع ترمذی، جلد 2، حدیث 605', icon: '🚪',
      },
      {
        text: l('اجازت مانگنے سے پہلے سلام کریں، پھر پوچھیں: «کیا میں اندر آ سکتا ہوں؟»', 'Say salam before asking permission, then ask: “May I come in?”', 'سلِّم أولًا ثم استأذن: «أأدخل؟»'),
        ref: 'جامع ترمذی، جلد 2، حدیث 608', icon: '🙋',
      },
      {
        text: l('گھر والے پوچھیں «کون ہے؟» تو «میں ہوں» کہنے کے بجائے اپنا نام بتائیں؛ حضور ﷺ نے «میں ہوں» کہنا ناپسند فرمایا۔', 'If they ask “Who is it?”, say your name instead of “It’s me”; the Prophet ﷺ disliked just saying “me”.', 'إذا قيل: من؟ فاذكر اسمك ولا تقل «أنا»؛ فقد كرهها النبي ﷺ.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6250 — صحیح مسلم، جلد 3، حدیث 5600 — جامع ترمذی، جلد 2، حدیث 609', icon: '🪪',
      },
      {
        text: l('گھر سے باہر نکلیں تو پہلے بایاں پاؤں باہر رکھیں اور یہ دعا پڑھیں:', 'When leaving home, step out with your left foot and say:', 'عند الخروج من البيت قدّم رجلك اليسرى وقل:'),
        dua: 'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ، لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ',
        meaning: l('اللہ کے نام کے ساتھ، میں نے اللہ پر بھروسہ کیا۔ اللہ کے سوا کسی کے پاس طاقت یا قوت نہیں۔', 'In the name of Allah, I trust in Allah. There is no power and no strength except with Allah.', ''),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1656 — سنن ابن ماجہ، جلد 2، حدیث 1681', img: 'home_exit',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('کسی کے گھر جانے کی ترتیب بنائیں', 'Visiting someone’s home: put it in order', 'رتّب آداب زيارة البيت'),
      steps: [
        { label: l('دروازے کی ایک طرف کھڑے ہوں', 'Stand to the side of the door', 'قف بجانب الباب'), icon: '🚪' },
        { label: l('السلام علیکم', 'Assalamu alaikum', 'السلام عليكم'), icon: '👋' },
        { label: l('اجازت مانگیں', 'Ask permission', 'استأذن'), img: 'home_knock' },
        { label: l('اپنا نام بتائیں', 'Say your name', 'اذكر اسمك'), icon: '🪪' },
        { label: l('دایاں پاؤں اندر، دعا', 'Right foot in, dua', 'اليمنى والدعاء'), img: 'home_enter' },
      ],
    },
  },
  {
    id: 'guests',
    title: l('مہمان', 'Guests', 'الضيف'),
    time: l('جب مہمان آئیں', 'When guests come', 'عند قدوم الضيف'),
    emoji: '🫖',
    sky: ['#fccb90', '#d57eeb'],
    habit: l('مہمان کی عزت کی', 'honoured our guest', 'أكرمتُ الضيف'),
    cards: [
      {
        text: l('گھر آئے مہمان کا احترام کرنا اور اسے عزت دینا سنت ہے۔', 'Respecting and honouring a guest who comes home is Sunnah.', 'إكرام الضيف القادم إلى البيت سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6135 — سنن ابن ماجہ، جلد 2، حدیث 1469', icon: '🤗',
      },
      {
        text: l('مہمان کے سامنے غصے کا اظہار کرنا مکروہ ہے۔', 'Showing anger in front of a guest is disliked.', 'يُكره إظهار الغضب أمام الضيف.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6140', icon: '😌',
      },
      {
        text: l('مہمان کے لیے (ضرورت کے مطابق) کھانا تیار کر کے ضیافت کرنا بھی سنت ہے۔', 'Preparing food for a guest (as needed) and hosting them is also Sunnah.', 'إعداد الطعام للضيف (بقدر الحاجة) وضيافته سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6139', icon: '🍲',
      },
      {
        text: l('مہمان کو دروازے تک رُخصت کرنا سنت ہے۔', 'Walking a guest to the door when they leave is Sunnah.', 'تشييع الضيف إلى الباب سنة.'),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1147', icon: '🚪',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('اچھا میزبان کیا کرتا ہے؟', 'What does a good host do?', 'ماذا يفعل المضيف الطيب؟'),
      questions: [
        { q: l('مہمان آئے تو؟', 'A guest arrives. What do you do?', 'وصل ضيف، ماذا تفعل؟'), options: [{ label: l('عزت سے ملیں', 'Welcome them with respect', 'أستقبله بإكرام'), emoji: '🤗', correct: true }, { label: l('کمرے میں چھپ جائیں', 'Hide in your room', 'أختبئ في غرفتي'), emoji: '🙈' }], why: l('مہمان کی عزت کرنا سنت ہے۔', 'Honouring the guest is Sunnah.', 'إكرام الضيف سنة.') },
        { q: l('مہمان کے سامنے بہن بھائی سے ناراض ہوں تو؟', 'You’re upset with your sibling while a guest is there?', 'أنت غاضب من أخيك والضيف حاضر؟'), options: [{ label: l('غصہ دکھائیں', 'Show your anger', 'أُظهر غضبي'), emoji: '😡' }, { label: l('صبر کریں', 'Stay calm', 'أصبر'), emoji: '😌', correct: true }], why: l('مہمان کے سامنے غصہ ظاہر کرنا مکروہ ہے۔', 'Showing anger in front of a guest is disliked.', 'يُكره إظهار الغضب أمام الضيف.') },
        { q: l('مہمان جا رہے ہیں؟', 'The guest is leaving?', 'الضيف يغادر؟'), options: [{ label: l('دروازے تک چھوڑنے جائیں', 'Walk them to the door', 'أشيّعه إلى الباب'), emoji: '🚪', correct: true }, { label: l('بیٹھے رہیں', 'Stay sitting', 'أبقى جالسًا'), emoji: '🛋️' }], why: l('مہمان کو دروازے تک رخصت کرنا سنت ہے۔', 'Seeing the guest off at the door is Sunnah.', 'تشييع الضيف إلى الباب سنة.') },
      ],
    },
  },
  {
    id: 'sneeze',
    title: l('چھینک', 'Sneezing', 'العطاس'),
    time: l('جب چھینک آئے', 'When you sneeze', 'عند العطاس'),
    emoji: '🤧',
    sky: ['#e0c3fc', '#8ec5fc'],
    habit: l('چھینک پر الحمد للہ کہا', 'said Alhamdulillah when I sneezed', 'قلتُ الحمد لله عند العطاس'),
    cards: [
      {
        text: l('چھینک آئے تو اپنا ہاتھ یا کپڑا منہ پر رکھ لیں اور آواز آہستہ رکھیں۔', 'When you sneeze, cover your mouth with your hand or a cloth and keep the sound low.', 'إذا عطستَ فضع يدك أو ثوبك على فمك واخفض صوتك.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1594', img: 'sneeze_cover',
      },
      {
        text: l('جسے چھینک آئے وہ «الحمد للہ» کہے۔', 'The one who sneezes says “Alhamdulillah”.', 'من عطس فليقل: الحمد لله.'),
        dua: 'اَلْحَمْدُ لِلّٰهِ',
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1596', icon: '🤲',
      },
      {
        text: l('سننے والا چھینکنے والے کو جواب دے:', 'The listener replies to the one who sneezed:', 'ويردّ السامع على العاطس:'),
        dua: 'يَرْحَمُكَ اللّٰهُ',
        meaning: l('اللہ آپ پر رحم فرمائے۔', 'May Allah have mercy on you.', ''),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1596، 1597، 1598', icon: '💬',
      },
      {
        text: l('پھر چھینکنے والا جواب دینے والے کو کہے:', 'Then the one who sneezed says to them:', 'ثم يقول العاطس للمجيب:'),
        dua: 'يَهْدِيْكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ',
        meaning: l('اللہ آپ کو ہدایت دے اور آپ کا حال درست فرمائے۔', 'May Allah guide you and set your affairs right.', ''),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1598', img: 'sneeze_talk',
      },
      {
        text: l('چھینکنے والے کو تین دفعہ تک جواب دیں؛ اس سے زیادہ ہو تو یہ زکام کی نشانی ہے۔ جو الحمد للہ نہ کہے اسے جواب نہ دیں۔', 'Reply up to three times; more than that is a sign of a cold. Don’t reply to someone who doesn’t say Alhamdulillah.', 'شمّت العاطس ثلاثًا؛ فما زاد فهو زكام. ولا تشمّت من لم يحمد الله.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1601، 1604', icon: '3️⃣',
      },
      {
        text: l('غیر مسلم کو چھینک آئے تو اسے یوں جواب دیں:', 'If a non-Muslim sneezes, reply like this:', 'وإذا عطس غير المسلم فقل له:'),
        dua: 'يَهْدِيْكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ',
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1603', icon: '🌍',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('چھینک کے آداب ترتیب سے', 'Sneezing manners, in order', 'آداب العطاس بالترتيب'),
      steps: [
        { label: l('منہ ڈھانپیں', 'Cover your mouth', 'غطِّ فمك'), img: 'sneeze_cover' },
        { label: l('الحمد للہ', 'Alhamdulillah', 'الحمد لله'), icon: '🤲' },
        { label: l('دوست: یرحمک اللہ', 'Friend: Yarhamukallah', 'الصديق: يرحمك الله'), icon: '💬' },
        { label: l('آپ: یہدیکم اللہ', 'You: Yahdikumullah', 'أنت: يهديكم الله'), img: 'sneeze_talk' },
      ],
    },
  },
  {
    id: 'yawn',
    title: l('جمائی', 'Yawning', 'التثاؤب'),
    time: l('جب جمائی آئے', 'When you yawn', 'عند التثاؤب'),
    emoji: '🥱',
    sky: ['#fdfbfb', '#c9d6ff'],
    habit: l('جمائی آئی تو منہ ڈھانپا', 'covered my mouth when I yawned', 'غطّيتُ فمي عند التثاؤب'),
    cards: [
      {
        text: l('حضور ﷺ نے فرمایا: جب تم میں سے کسی کو جمائی آئے تو جہاں تک ہو سکے اسے روکنے کی کوشش کرے۔', 'The Prophet ﷺ said: when any of you yawns, try to hold it back as much as you can.', 'قال النبي ﷺ: إذا تثاءب أحدكم فليكظم ما استطاع.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1592', icon: '😮',
      },
      {
        text: l('اللہ تعالیٰ چھینک کو پسند کرتا ہے اور جمائی کو ناپسند کرتا ہے۔ جمائی میں آواز نہ نکالیں، یہ شیطان کی حرکت ہے۔', 'Allah likes sneezing and dislikes yawning. Don’t make a sound when yawning; that is from Shaytan.', 'إن الله يحب العطاس ويكره التثاؤب، فلا تُصدر صوتًا عند التثاؤب فإنه من الشيطان.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1593', icon: '🔇',
      },
      {
        text: l('جمائی نہ رُکے تو منہ پر ہاتھ رکھ لیں: بائیں ہاتھ کی پُشت منہ کے سامنے رکھیں۔', 'If you can’t stop the yawn, cover your mouth: put the back of your left hand in front of it.', 'إن لم تستطع كظمه فضع ظهر يدك اليسرى على فمك.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'yawn',
      },
      {
        text: l('حضور ﷺ کو کبھی جمائی نہیں آئی۔ سبحان اللہ!', 'The Prophet ﷺ never yawned. SubhanAllah!', 'لم يتثاءب النبي ﷺ قط. سبحان الله!'),
        ref: 'حضور ﷺ کا حلیہ مبارک — ڈاکٹر محمد اعظم رضا تبسم', icon: '✨',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('جمائی آ رہی ہے، پہلے کیا کریں؟', 'You feel a yawn coming. What first?', 'تشعر بالتثاؤب، ماذا تفعل أولًا؟'), options: [{ label: l('روکنے کی کوشش', 'Try to hold it back', 'أحاول كظمه'), emoji: '😮', correct: true }, { label: l('زور سے آواز نکالیں', 'Yawn out loud', 'أتثاءب بصوت عالٍ'), emoji: '📢' }], why: l('جمائی کو جہاں تک ہو سکے روکیں۔', 'Hold back the yawn as much as you can.', 'اكظم التثاؤب ما استطعت.') },
        { q: l('نہ رُکے تو؟', 'It won’t stop?', 'لم يتوقف؟'), options: [{ label: l('منہ پر ہاتھ رکھیں', 'Cover your mouth', 'أغطي فمي'), emoji: '🤚', correct: true }, { label: l('منہ کھلا چھوڑ دیں', 'Leave it open', 'أتركه مفتوحًا'), emoji: '😲' }], why: l('بائیں ہاتھ کی پشت منہ کے سامنے رکھیں۔', 'Put the back of your left hand over your mouth.', 'ضع ظهر يدك اليسرى على فمك.') },
        { q: l('اللہ کو کیا پسند ہے؟', 'What does Allah like?', 'ماذا يحب الله؟'), options: [{ label: l('چھینک', 'Sneezing', 'العطاس'), emoji: '🤧', correct: true }, { label: l('جمائی', 'Yawning', 'التثاؤب'), emoji: '🥱' }], why: l('اللہ چھینک کو پسند اور جمائی کو ناپسند کرتا ہے۔', 'Allah likes sneezing and dislikes yawning.', 'إن الله يحب العطاس ويكره التثاؤب.') },
      ],
    },
  },
];
