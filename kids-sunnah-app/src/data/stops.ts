// Content for the first 5 stops of the day, taken from
// "ایک دن حضور ﷺ کے ساتھ" (محمد احسان ملک), in Urdu, English and Arabic.
// Kid-friendly wording and the translations are a DRAFT: every card must be approved
// by a scholar before release (see SPEC.md, "Approval").
//
// Picture rule: every card shows ONLY a picture of what its own text says.
//   art3d -> 3D scene showing exactly this action (book picture of the same action as the small inset)
//   img   -> the book's illustration of this action, shown large
//   imgs  -> several book illustrations side by side (e.g. the 3 ways of sitting)
//   icon  -> no matching picture exists (duas, Quran, intentions): a large symbol instead
//
// `ref` is written once, in Urdu exactly as in the book; i18n.refIn() translates it.

import { l, type L } from '../i18n';

export type Card = {
  text: L;
  dua?: string;          // Arabic text with harakat (same in every language)
  meaning?: L;           // meaning of the dua (empty for Arabic: not needed)
  ref: string;
  art3d?: string;
  img?: string;
  imgs?: { img: string; label: L }[];
  icon?: string;
};

export type Game =
  | { type: 'sequence'; prompt: L; steps: { label: L; img?: string; icon?: string }[] }
  | { type: 'quiz'; prompt: L; questions: { q: L; options: { label: L; emoji: string; correct?: boolean }[]; why: L }[] }
  | { type: 'teeth'; prompt: L }
  | { type: 'tasbeeh'; prompt: L }
  | { type: 'truefalse'; prompt: L; items: { s: L; ok: boolean; why: L }[] }
  | { type: 'match'; prompt: L; pairs: { a: L; b: L; icon: string }[] }
  | { type: 'picture'; prompt: L; questions: { q: L; options: { img: string; correct?: boolean }[]; why: L }[] };

export type Stop = {
  id: string;
  title: L;
  time: L;
  emoji: string;
  sky: [string, string];
  mapArt?: string;
  habit: L;
  cards: Card[];
  game: Game;
  extra?: Game[]; // bonus games (premium)
};

const DUA_WAKE = 'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَحْيَانَا بَعْدَ مَآ اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ';
const DUA_SHAHADA = 'اَشْهَدُ اَنْ لَّآ اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهٗ وَرَسُوْلُهٗ';
const DUA_AFTER_FOOD = 'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ';
const DUA_SLEEP = 'اَللّٰهُمَّ بِاسْمِكَ اَمُوْتُ وَاَحْيٰى';

export const STOPS: Stop[] = [
  {
    id: 'wake',
    title: l('سو کر اُٹھنا', 'Waking up', 'الاستيقاظ'),
    time: l('صبح سویرے', 'Early morning', 'الصباح الباكر'),
    emoji: '🌅',
    sky: ['#ffd89b', '#ff9a8b'],
    mapArt: 'wake',
    habit: l('اُٹھ کر دعا پڑھی', 'said the dua when I woke up', 'قرأتُ الدعاء عند الاستيقاظ'),
    cards: [
      {
        text: l(
          'نیند سے اُٹھتے ہی دونوں ہاتھوں سے آنکھوں کو ملیں اور چہرے پر ہاتھ پھیریں۔',
          'As soon as you wake up, rub your eyes with both hands and wipe your face.',
          'عند الاستيقاظ امسح عينيك بيديك وامسح بهما وجهك.',
        ),
        ref: 'صحیح بخاری، جلد 2، حدیث 1198', art3d: 'wake', img: 'wake_face',
      },
      {
        text: l('سو کر اُٹھنے کے بعد یہ دعا پڑھیں:', 'After waking up, say this dua:', 'بعد الاستيقاظ قل هذا الدعاء:'),
        dua: DUA_WAKE,
        meaning: l(
          'تمام تعریفیں اللہ کے لیے ہیں جس نے ہم کو نیند دینے کے بعد بیدار کیا، اور اسی کی طرف اُٹھنا ہے۔',
          'All praise is for Allah, who gave us life after causing us to sleep, and to Him is the return.',
          '',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 6324 — صحیح مسلم، جلد 3، حدیث 6825 — سنن ابن ماجہ، جلد 3، حدیث 761',
        icon: '🤲',
      },
      {
        text: l(
          'سو کر اُٹھنے کے بعد مسواک کریں۔ حضور ﷺ کو پیلو کے درخت کی مسواک بہت پسند تھی۔',
          'After waking up, use the miswak. The Prophet ﷺ loved a miswak from the Peelu (Arak) tree.',
          'بعد الاستيقاظ استعمل السواك. وكان النبي ﷺ يحب سواك شجر الأراك.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 245 — صحیح مسلم، جلد 1، حدیث 594', art3d: 'miswak', img: 'miswak_hold',
      },
      {
        text: l(
          'سو کر اُٹھنے کے بعد وضو کرتے ہوئے تین بار ناک میں پانی ڈال کر ناک صاف کریں۔',
          'After waking up, when you make wudu, put water in your nose three times and clean it.',
          'بعد الاستيقاظ، عند الوضوء، أدخل الماء في أنفك ثلاث مرات ثم انثره.',
        ),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 142 — سنن نسائی، جلد 1، حدیث 91', img: 'wudu_nose',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('صبح اُٹھ کر پہلے کیا کریں؟ ترتیب سے دبائیں', 'What do we do first in the morning? Tap in order', 'ماذا نفعل أولًا في الصباح؟ اضغط بالترتيب'),
      steps: [
        { label: l('آنکھیں ملنا', 'Rub eyes', 'مسح العينين'), img: 'wake_face' },
        { label: l('دعا پڑھنا', 'Say the dua', 'قراءة الدعاء'), icon: '🤲' },
        { label: l('مسواک کرنا', 'Use miswak', 'السواك'), img: 'miswak_hold' },
      ],
    },
  },
  {
    id: 'miswak',
    title: l('مسواک', 'Miswak', 'السواك'),
    time: l('صبح', 'Morning', 'الصباح'),
    emoji: '🪥',
    sky: ['#a1ffce', '#faffd1'],
    mapArt: 'miswak',
    habit: l('مسواک کی', 'used the miswak', 'استعملتُ السواك'),
    cards: [
      {
        text: l('ہر وضو کرتے وقت مسواک کرنا سنت ہے۔', 'Using the miswak at every wudu is Sunnah.', 'السواك عند كل وضوء سنة.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 595 — سنن ابوداؤد، جلد 1، حدیث 48، 57', art3d: 'miswak', img: 'miswak_hold',
      },
      {
        text: l(
          'مسواک ایسے پکڑیں: دائیں ہاتھ کی چھوٹی اُنگلی مسواک کے نیچے، انگوٹھا مسواک کے سرے کے نیچے، اور باقی تین اُنگلیاں اوپر۔',
          'Hold the miswak like this: the little finger of your right hand underneath, your thumb under its tip, and the other three fingers on top.',
          'أمسك السواك هكذا: الخنصر من يدك اليمنى تحته، والإبهام تحت رأسه، والأصابع الثلاث الباقية فوقه.',
        ),
        ref: 'فتاویٰ عالمگیری، جلد 1، کتاب الطہارۃ', img: 'miswak_hold',
      },
      {
        text: l(
          'پہلے اوپر کے دانتوں پر دائیں طرف، پھر بائیں طرف۔ پھر نیچے کے دانتوں پر دائیں طرف، پھر بائیں طرف۔ یہ تین دفعہ کریں اور ہر بار مسواک پانی سے دھو لیں۔',
          'First the upper teeth on the right, then on the left. Then the lower teeth on the right, then on the left. Do this three times and rinse the miswak with water each time.',
          'ابدأ بالأسنان العليا من اليمين ثم من اليسار، ثم الأسنان السفلى من اليمين ثم من اليسار. كرّر ذلك ثلاث مرات واغسل السواك بالماء في كل مرة.',
        ),
        ref: 'فتاویٰ عالمگیری، جلد 1، کتاب الطہارۃ', img: 'miswak_teeth',
      },
      {
        text: l(
          'مسواک چھوٹی اُنگلی جتنی موٹی اور ایک بالشت لمبی ہو۔ مسواک دانتوں کی چوڑائی کے رُخ کریں۔ لیٹ کر مسواک کرنا مکروہ ہے۔',
          'A miswak should be as thick as your little finger and one hand-span long. Brush across the width of the teeth. Using the miswak while lying down is disliked (makruh).',
          'يكون السواك بغِلَظ الخنصر وطول شبر. استَك بعرض الأسنان. ويُكره السواك مستلقيًا.',
        ),
        ref: 'فتاویٰ عالمگیری، جلد 1، کتاب الطہارۃ', icon: '📏',
      },
      {
        text: l(
          'مسواک کب کریں؟ نماز کے لیے وضو کرتے وقت، گھر میں داخل ہو کر سب سے پہلے، جاگنے کے بعد اور سوتے وقت۔',
          'When to use the miswak? At wudu for prayer, first thing on entering the house, after waking up, and before sleeping.',
          'متى نستاك؟ عند الوضوء للصلاة، وأول ما ندخل البيت، وبعد الاستيقاظ، وعند النوم.',
        ),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، مسواک کی سنتیں', icon: '🕰️',
      },
    ],
    game: {
      type: 'teeth',
      prompt: l('مسواک کی سنت ترتیب: دانتوں کو 1، 2، 3، 4 کی ترتیب سے دبائیں', 'The Sunnah order of miswak: tap the teeth 1, 2, 3, 4', 'ترتيب السواك في السنة: اضغط على الأسنان 1، 2، 3، 4'),
    },
  },
  {
    id: 'wudu',
    title: l('وضو', 'Wudu', 'الوضوء'),
    time: l('نماز سے پہلے', 'Before prayer', 'قبل الصلاة'),
    emoji: '💧',
    sky: ['#89f7fe', '#66a6ff'],
    mapArt: 'wudu',
    habit: l('سنت کے مطابق وضو کیا', 'made wudu the Sunnah way', 'توضأتُ على السنة'),
    cards: [
      {
        text: l(
          'وضو کی نیت کریں (کہ میں نماز کے لیے وضو کرتا ہوں) اور وضو سے پہلے بسم اللہ پڑھیں۔',
          'Make the intention for wudu (“I am making wudu for prayer”) and say Bismillah before you begin.',
          'انوِ الوضوء (أتوضأ للصلاة) وقل: بسم الله قبل أن تبدأ.',
        ),
        dua: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
        ref: 'سنن نسائی، جلد 1، حدیث 76 — صحیح بخاری، جلد 1، حدیث 141', icon: '🤲',
      },
      {
        text: l(
          'پانی کم استعمال کریں! حضور ﷺ ایک مُد پانی (تقریباً 775 ملی لیٹر) سے وضو فرماتے تھے۔ وضو کے دوران نل بند رکھیں۔',
          'Use little water! The Prophet ﷺ made wudu with one mudd of water (about 775 ml). Turn the tap off while you do each part.',
          'لا تُسرف في الماء! كان النبي ﷺ يتوضأ بالمُدّ (نحو 775 مل). أغلق الصنبور أثناء الوضوء.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 201', img: 'wudu_bottle',
      },
      {
        text: l(
          'وضو کے شروع میں تین بار دونوں ہاتھ دھوئیں۔ ہر کام دائیں طرف سے شروع کریں۔',
          'At the start of wudu, wash both hands three times. Always begin with the right side.',
          'في أول الوضوء اغسل يديك ثلاث مرات، وابدأ دائمًا باليمين.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 159، 167 — صحیح مسلم، جلد 1، حدیث 554', art3d: 'wudu', img: 'wudu_hands',
      },
      {
        text: l('تین بار کُلّی کریں۔', 'Rinse your mouth three times.', 'تمضمض ثلاث مرات.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 159 — صحیح مسلم، جلد 1، حدیث 554', img: 'wudu_kulli',
      },
      {
        text: l(
          'تین بار ناک میں پانی ڈالیں اور بائیں ہاتھ سے ناک صاف کریں۔',
          'Put water in your nose three times and clean it with your left hand.',
          'استنشق الماء ثلاث مرات وانثره بيدك اليسرى.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 159 — سنن نسائی، جلد 1، حدیث 92', img: 'wudu_nose',
      },
      {
        text: l(
          'تین بار چہرہ دھوئیں: ماتھے کے بالوں سے ٹھوڑی کے نیچے تک، اور ایک کان کی لو سے دوسرے کان کی لو تک۔',
          'Wash your face three times: from the hairline to below the chin, and from one earlobe to the other.',
          'اغسل وجهك ثلاث مرات: من منابت الشعر إلى أسفل الذقن، ومن شحمة الأذن إلى شحمة الأذن الأخرى.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 159 — صحیح مسلم، جلد 1، حدیث 554', img: 'wudu_face',
      },
      {
        text: l(
          'تین بار دونوں ہاتھ کہنیوں سمیت دھوئیں، پہلے دایاں پھر بایاں۔',
          'Wash both arms up to and including the elbows three times, right first, then left.',
          'اغسل يديك إلى المرفقين ثلاث مرات، اليمنى ثم اليسرى.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 159 — سنن ابوداؤد، جلد 1، حدیث 135', img: 'wudu_arms',
      },
      {
        text: l('ہاتھوں کی اُنگلیوں کا خلال کریں۔', 'Pass water between the fingers (khilal).', 'خلّل بين أصابع يديك.'),
        ref: 'سنن نسائی، جلد 1، حدیث 115 — سنن ابن ماجہ، جلد 1، حدیث 483', img: 'wudu_fingers',
      },
      {
        text: l('پورے سر کا مسح کریں۔', 'Wipe over your whole head (masah).', 'امسح رأسك كله.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 185 — سنن ابوداؤد، جلد 1، حدیث 122', img: 'wudu_masah',
      },
      {
        text: l(
          'دونوں کانوں کا اندر اور باہر سے مسح کریں: شہادت کی اُنگلی کان کے اندر، انگوٹھا کان کے پیچھے۔',
          'Wipe both ears inside and out: index finger inside the ear, thumb behind it.',
          'امسح أذنيك ظاهرهما وباطنهما: السبابة في داخل الأذن والإبهام خلفها.',
        ),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 123 — جامع ترمذی، جلد 1، حدیث 33', img: 'wudu_ears',
      },
      {
        text: l(
          'دونوں پاؤں ٹخنوں سمیت دھوئیں، پہلے دایاں پاؤں پھر بایاں۔',
          'Wash both feet up to and including the ankles, the right foot first, then the left.',
          'اغسل رجليك إلى الكعبين، اليمنى ثم اليسرى.',
        ),
        ref: 'صحیح بخاری، جلد 1، حدیث 186 — صحیح مسلم، جلد 1، حدیث 554', img: 'wudu_feet',
      },
      {
        text: l(
          'وضو کے بعد آسمان کی طرف منہ کر کے کلمہ شہادت پڑھیں۔ حضور ﷺ نے فرمایا: اس کے لیے جنت کے آٹھوں دروازے کھول دیے جاتے ہیں۔',
          'After wudu, face the sky and say the Shahadah. The Prophet ﷺ said that all eight gates of Paradise are opened for such a person.',
          'بعد الوضوء ارفع وجهك إلى السماء وقل الشهادتين. قال النبي ﷺ: تُفتح له أبواب الجنة الثمانية.',
        ),
        dua: DUA_SHAHADA,
        meaning: l(
          'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور گواہی دیتا ہوں کہ محمد ﷺ اللہ کے بندے اور رسول ہیں۔',
          'I bear witness that there is no god but Allah, alone, without partner, and I bear witness that Muhammad ﷺ is His servant and Messenger.',
          '',
        ),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 169 — سنن ابن ماجہ، جلد 1، حدیث 506',
        icon: '☝️',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('وضو کی ترتیب بنائیں: پہلے کیا، پھر کیا؟', 'Put wudu in order: what comes first?', 'رتّب خطوات الوضوء: ماذا أولًا؟'),
      steps: [
        { label: l('ہاتھ دھونا', 'Wash hands', 'غسل اليدين'), img: 'wudu_hands' },
        { label: l('کُلّی کرنا', 'Rinse mouth', 'المضمضة'), img: 'wudu_kulli' },
        { label: l('ناک میں پانی', 'Water in nose', 'الاستنشاق'), img: 'wudu_nose' },
        { label: l('چہرہ دھونا', 'Wash face', 'غسل الوجه'), img: 'wudu_face' },
        { label: l('کہنیوں تک ہاتھ', 'Arms to elbows', 'اليدان إلى المرفقين'), img: 'wudu_arms' },
        { label: l('سر کا مسح', 'Wipe head', 'مسح الرأس'), img: 'wudu_masah' },
        { label: l('کانوں کا مسح', 'Wipe ears', 'مسح الأذنين'), img: 'wudu_ears' },
        { label: l('پاؤں دھونا', 'Wash feet', 'غسل الرجلين'), img: 'wudu_feet' },
      ],
    },
  },
  {
    id: 'eat',
    title: l('کھانا کھانا', 'Eating', 'الطعام'),
    time: l('دوپہر', 'Afternoon', 'الظهيرة'),
    emoji: '🍽️',
    sky: ['#fddb92', '#d1fdff'],
    habit: l('دائیں ہاتھ سے بسم اللہ پڑھ کر کھایا', 'ate with my right hand after Bismillah', 'أكلتُ باليمين بعد البسملة'),
    cards: [
      {
        text: l('کھانے سے پہلے اور بعد میں ہاتھ دھوئیں۔', 'Wash your hands before and after eating.', 'اغسل يديك قبل الطعام وبعده.'),
        ref: 'جامع ترمذی، جلد 1، حدیث 1906', img: 'hands_wash',
      },
      {
        text: l('دسترخوان پر بیٹھ کر کھانا سنت ہے۔', 'Eating sitting at a dastarkhwan (a cloth spread on the floor) is Sunnah.', 'الأكل على السُّفرة سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5386، 5387 — سنن ابن ماجہ، جلد 2، حدیث 1081', icon: '🍽️',
      },
      {
        text: l('کھانے کے لیے بیٹھنے کے تین طریقے:', 'Three ways to sit when eating:', 'ثلاث طرق للجلوس عند الأكل:'),
        ref: 'صحیح مسلم، جلد 3، حدیث 5299 — سنن ابوداؤد، جلد 3، حدیث 374',
        imgs: [
          { img: 'eat_sit_dozanu', label: l('1۔ دو زانو', '1. Kneeling', '1. جاثيًا على الركبتين') },
          { img: 'eat_sit_knees', label: l('2۔ دونوں گھٹنے کھڑے', '2. Both knees up', '2. نصب الركبتين') },
          { img: 'eat_sit_oneknee', label: l('3۔ دایاں گھٹنا کھڑا', '3. Right knee up', '3. نصب الركبة اليمنى') },
        ],
      },
      {
        text: l(
          'کھانے سے پہلے بسم اللہ پڑھیں۔ شروع میں بھول جائیں تو جب یاد آئے یہ پڑھ لیں:',
          'Say Bismillah before eating. If you forget at the start, say this when you remember:',
          'قل: بسم الله قبل الطعام. فإن نسيت في أوله فقل حين تتذكر:',
        ),
        dua: 'بِسْمِ اللّٰهِ اَوَّلَهٗ وَاٰخِرَهٗ',
        meaning: l('اللہ کے نام سے، اس کے شروع میں بھی اور آخر میں بھی۔', 'In the name of Allah, at its beginning and at its end.', ''),
        ref: 'صحیح بخاری، جلد 7، حدیث 5376 — سنن ابوداؤد، جلد 3، حدیث 368', icon: '🤲',
      },
      {
        text: l(
          'دائیں ہاتھ سے کھائیں، اور اگر ایک قسم کا کھانا ہو تو اپنے سامنے سے کھائیں۔',
          'Eat with your right hand, and if there is one kind of food, eat from what is in front of you.',
          'كُل بيمينك، وإن كان الطعام نوعًا واحدًا فكُل مما يليك.',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 5376 — سنن ابوداؤد، جلد 3، حدیث 377', icon: '🫱',
      },
      {
        text: l('تین اُنگلیوں سے کھانا سنت ہے۔', 'Eating with three fingers is Sunnah.', 'الأكل بثلاثة أصابع سنة.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 5265', img: 'eat_fingers',
      },
      {
        text: l(
          'لقمہ نیچے گر جائے تو اُسے اُٹھا کر صاف کر کے کھا لیں۔',
          'If a bite falls down, pick it up, clean it and eat it.',
          'إذا سقطت لقمة فارفعها وأمِط عنها الأذى وكُلها.',
        ),
        ref: 'صحیح مسلم، جلد 3، حدیث 5269، 5271 — سنن ابن ماجہ، جلد 2، حدیث 1067', icon: '🍚',
      },
      {
        text: l(
          'کھانا گرم ہو تو اُسے پھونک نہ ماریں، ٹھنڈا ہونے کا انتظار کریں۔',
          'If food is hot, don’t blow on it; wait for it to cool.',
          'إذا كان الطعام حارًّا فلا تنفخ فيه، وانتظر حتى يبرد.',
        ),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1077، 1068', icon: '♨️',
      },
      {
        text: l(
          'حضور ﷺ نے کھانے میں عیب نکالنے سے منع فرمایا۔ پسند ہو تو کھائیں، ورنہ نہ کھائیں۔',
          'The Prophet ﷺ forbade finding fault with food. If you like it, eat it; if not, leave it.',
          'نهى النبي ﷺ عن عيب الطعام؛ إن أعجبك فكُله، وإلا فاتركه.',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 5409 — صحیح مسلم، جلد 3، حدیث 5347', icon: '🙂',
      },
      {
        text: l(
          'کھانے کے بعد اللہ کا شکر ادا کریں اور یہ دعا پڑھیں:',
          'After eating, thank Allah and say this dua:',
          'بعد الطعام احمد الله وقل هذا الدعاء:',
        ),
        dua: DUA_AFTER_FOOD,
        meaning: l(
          'سب تعریفیں اللہ عزوجل کے لیے ہیں جس نے ہمیں کھلایا اور پلایا اور ہمیں مسلمان بنایا۔',
          'All praise is for Allah, who fed us, gave us drink and made us Muslims.',
          '',
        ),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 450 — سنن ابن ماجہ، جلد 2، حدیث 1072',
        icon: '🤲',
      },
      {
        text: l(
          'رسول اللہ ﷺ کی پسندیدہ غذائیں: دستی کا گوشت، زیتون کا تیل، سرکہ، کدو، شہد اور ثرید۔',
          'Foods the Messenger of Allah ﷺ liked: meat from the foreleg, olive oil, vinegar, pumpkin (gourd), honey and thareed.',
          'أطعمة أحبها رسول الله ﷺ: لحم الذراع، وزيت الزيتون، والخل، والقرع (الدُّبّاء)، والعسل، والثريد.',
        ),
        ref: 'کدو: صحیح بخاری، جلد 7، حدیث 5433 — سرکہ: صحیح مسلم، جلد 3، حدیث 5318 — شہد: صحیح بخاری، جلد 7، حدیث 5268', img: 'foods',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        {
          q: l('کھانا کس ہاتھ سے کھائیں؟', 'Which hand do we eat with?', 'بأي يد نأكل؟'),
          options: [{ label: l('دائیں ہاتھ سے', 'Right hand', 'باليمين'), emoji: '🫱', correct: true }, { label: l('بائیں ہاتھ سے', 'Left hand', 'باليسار'), emoji: '🫲' }],
          why: l('دائیں ہاتھ سے کھانا سنت ہے۔', 'Eating with the right hand is Sunnah.', 'الأكل باليمين سنة.'),
        },
        {
          q: l('کھانا شروع کرنے سے پہلے کیا پڑھیں؟', 'What do we say before we start eating?', 'ماذا نقول قبل الأكل؟'),
          options: [{ label: l('بسم اللہ', 'Bismillah', 'بسم الله'), emoji: '🤲', correct: true }, { label: l('کچھ نہیں', 'Nothing', 'لا شيء'), emoji: '🤐' }],
          why: l('کھانا کھانے سے پہلے بسم اللہ پڑھنا سنت ہے۔', 'Saying Bismillah before eating is Sunnah.', 'التسمية قبل الطعام سنة.'),
        },
        {
          q: l('کھانا بہت گرم ہے، تو کیا کریں؟', 'The food is very hot. What do we do?', 'الطعام حارّ جدًّا، ماذا نفعل؟'),
          options: [{ label: l('پھونک ماریں', 'Blow on it', 'ننفخ فيه'), emoji: '😮‍💨' }, { label: l('ٹھنڈا ہونے دیں', 'Let it cool', 'ننتظر حتى يبرد'), emoji: '⏳', correct: true }],
          why: l('حضور ﷺ نے گرم کھانے پر پھونک مارنے سے منع فرمایا۔', 'The Prophet ﷺ forbade blowing on hot food.', 'نهى النبي ﷺ عن النفخ في الطعام.'),
        },
        {
          q: l('لقمہ نیچے گر گیا! کیا کریں؟', 'A bite fell down! What do we do?', 'سقطت لقمة! ماذا نفعل؟'),
          options: [{ label: l('صاف کر کے کھا لیں', 'Clean it and eat it', 'ننظفها ونأكلها'), emoji: '✨', correct: true }, { label: l('وہیں چھوڑ دیں', 'Leave it there', 'نتركها'), emoji: '🙈' }],
          why: l('گرا ہوا لقمہ اُٹھا کر صاف کر کے کھانا سنت ہے۔', 'Picking up a fallen bite, cleaning it and eating it is Sunnah.', 'رفع اللقمة الساقطة وتنظيفها وأكلها سنة.'),
        },
        {
          q: l('کھانا پسند نہیں آیا تو؟', 'You don’t like the food. What do you do?', 'لم يعجبك الطعام، ماذا تفعل؟'),
          options: [{ label: l('عیب نکالیں', 'Complain about it', 'أعيبه'), emoji: '😖' }, { label: l('خاموشی سے چھوڑ دیں', 'Quietly leave it', 'أتركه بهدوء'), emoji: '🙂', correct: true }],
          why: l('حضور ﷺ نے کھانے میں عیب نکالنے سے منع فرمایا۔', 'The Prophet ﷺ forbade finding fault with food.', 'نهى النبي ﷺ عن عيب الطعام.'),
        },
        {
          q: l('کتنی اُنگلیوں سے کھانا سنت ہے؟', 'How many fingers is it Sunnah to eat with?', 'بكم إصبعًا يُسنّ الأكل؟'),
          options: [{ label: l('تین اُنگلیاں', 'Three fingers', 'ثلاثة أصابع'), emoji: '🤟', correct: true }, { label: l('پوری مٹھی', 'Whole fist', 'القبضة كلها'), emoji: '✊' }],
          why: l('تین اُنگلیوں سے کھانا سنت ہے۔', 'Eating with three fingers is Sunnah.', 'الأكل بثلاثة أصابع سنة.'),
        },
      ],
    },
  },
  {
    id: 'sleep',
    title: l('سونا', 'Sleeping', 'النوم'),
    time: l('رات', 'Night', 'الليل'),
    emoji: '🌙',
    sky: ['#30cfd0', '#330867'],
    habit: l('دائیں کروٹ پر دعا پڑھ کر سویا', 'slept on my right side after the dua', 'نمتُ على جنبي الأيمن بعد الدعاء'),
    cards: [
      {
        text: l('باوضو ہو کر سونا سنت ہے۔', 'Sleeping with wudu is Sunnah.', 'النوم على وضوء سنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6311 — صحیح مسلم، جلد 3، حدیث 6820', icon: '💧',
      },
      {
        text: l(
          'جب بستر پر آئیں تو اُسے جھاڑ لیں، تاکہ اگر کوئی کیڑا ہو تو پتا چل جائے۔',
          'When you come to bed, dust it off, so that if there is an insect you will find it.',
          'إذا أتيت فراشك فانفضه، حتى إن كانت فيه حشرة عرفتَ.',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 6320 — صحیح مسلم، جلد 3، حدیث 6830', img: 'bed_dust',
      },
      {
        text: l(
          'سورۃ اخلاص، سورۃ الفلق اور سورۃ الناس پڑھ کر دونوں ہتھیلیوں پر پھونکیں اور سر، چہرے اور پورے جسم پر ہاتھ پھیریں۔ یہ تین بار کریں۔',
          'Recite Surah al-Ikhlas, al-Falaq and an-Nas, blow into both palms and wipe your head, face and whole body. Do this three times.',
          'اقرأ سورة الإخلاص والفلق والناس، وانفث في كفيك، وامسح بهما رأسك ووجهك وجسدك. افعل ذلك ثلاث مرات.',
        ),
        ref: 'صحیح بخاری، جلد 6، حدیث 5017', icon: '📖',
      },
      {
        text: l(
          'جو سونے سے پہلے آیت الکرسی پڑھ لے، اللہ تعالیٰ اُس پر ایک نگران فرشتہ مقرر فرما دیتا ہے اور صبح تک شیطان اُس کے پاس نہیں آتا۔',
          'Whoever recites Ayat al-Kursi before sleeping, Allah appoints a guardian angel over them, and Shaytan does not come near them until morning.',
          'من قرأ آية الكرسي قبل النوم جعل الله عليه حافظًا، ولا يقربه شيطان حتى يصبح.',
        ),
        ref: 'صحیح بخاری، جلد 3، حدیث 2311 — صحیح بخاری، جلد 6، حدیث 5010', icon: '🛡️',
      },
      {
        text: l(
          'تسبیحِ فاطمہ: 33 مرتبہ سبحان اللہ، 33 مرتبہ الحمد للہ، 34 مرتبہ اللہ اکبر۔',
          'Tasbih of Fatimah: SubhanAllah 33 times, Alhamdulillah 33 times, Allahu Akbar 34 times.',
          'تسبيح فاطمة: سبحان الله 33 مرة، والحمد لله 33 مرة، والله أكبر 34 مرة.',
        ),
        ref: 'صحیح بخاری، جلد 4، حدیث 3113 — صحیح مسلم، جلد 3، حدیث 2418، 2421', img: 'tasbeeh',
      },
      {
        text: l('سوتے وقت یہ دعا پڑھیں:', 'When going to sleep, say this dua:', 'عند النوم قل هذا الدعاء:'),
        dua: DUA_SLEEP,
        meaning: l(
          'اے اللہ! میں تیرے نام سے مرتا (سوتا) ہوں اور تیرے نام سے جیتا (اُٹھتا) ہوں۔',
          'O Allah, in Your name I die (sleep) and I live (wake).',
          '',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 6312 — صحیح مسلم، جلد 3، حدیث 6824',
        icon: '🤲',
      },
      {
        text: l(
          'دائیں کروٹ پر، دایاں ہاتھ دائیں گال کے نیچے رکھ کر سوئیں۔',
          'Sleep on your right side, with your right hand under your right cheek.',
          'نَم على جنبك الأيمن، ويدك اليمنى تحت خدك الأيمن.',
        ),
        ref: 'صحیح بخاری، جلد 7، حدیث 6310، 6314 — صحیح مسلم، جلد 3، حدیث 6827', img: 'sleep_right',
      },
      {
        text: l('حضور ﷺ نے پیٹ کے بل لیٹنے سے منع فرمایا۔', 'The Prophet ﷺ forbade lying on the stomach.', 'نهى النبي ﷺ عن الاضطجاع على البطن.'),
        ref: 'جامع ترمذی، جلد 2، حدیث 670', icon: '🚫',
      },
      {
        text: l(
          'سونے سے پہلے سب کو معاف کر دیں، اور فجر کی نماز کے لیے اُٹھنے کی نیت کر کے سوئیں۔',
          'Before sleeping, forgive everyone, and sleep with the intention of waking for Fajr prayer.',
          'قبل النوم سامح الجميع، ونَم بنية القيام لصلاة الفجر.',
        ),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، سوتے وقت کی سنتیں', icon: '💚',
      },
    ],
    game: { type: 'tasbeeh', prompt: l('تسبیحِ فاطمہ پڑھیں: ہر بار بٹن دبائیں', 'Say the Tasbih of Fatimah: tap the button each time', 'سبّح تسبيح فاطمة: اضغط الزر في كل مرة') },
  },
];
