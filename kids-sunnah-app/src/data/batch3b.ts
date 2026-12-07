// Batch 3b: prayer. Book chapters 21 (sunnahs of prayer: qiyam, ruku, sajdah, qa'dah, salam),
// 22 (rulings for men and women), 23 (some rulings for women's prayer), 24 (praying sitting / on a chair)
// and 26 (sutrah). Where the book says both methods are proven (raising the hands, where to fold the
// hands, knees or hands first in sajdah) both are shown, as in the book, with its call to unity.

import { l } from '../i18n';
import type { Stop } from './stops';

export const BATCH3B: Stop[] = [
  {
    id: 'salah',
    title: l('نماز کا طریقہ', 'How to pray', 'صفة الصلاة'),
    time: l('پانچ وقت', 'Five times a day', 'خمس مرات'),
    emoji: '🧎',
    sky: ['#c1dfc4', '#deecdd'],
    habit: l('سنت کے مطابق سکون سے نماز پڑھی', 'prayed calmly the Sunnah way', 'صلّيتُ بطمأنينة على السنة'),
    cards: [
      {
        text: l('نماز کے کچھ طریقوں میں صحیح حدیثوں سے دونوں طرح ثابت ہے (جیسے رفع یدین کرنا یا نہ کرنا، ہاتھ ناف کے نیچے یا سینے پر باندھنا)۔ یہ اختلاف حق و باطل کا نہیں، افضلیت کا ہے۔ جس پر یقین ہو اُس پر عمل کریں اور دوسرے مسلمان بھائی کو غلط نہ کہیں۔', 'For some parts of prayer, authentic hadiths prove both ways (e.g. raising the hands or not, folding the hands below the navel or on the chest). This is a difference of preference, not of right and wrong. Follow what you are sure of, and never call your Muslim brother wrong.', 'في بعض صفات الصلاة ثبتت الصورتان بالأحاديث الصحيحة (كرفع اليدين وتركه، ووضع اليدين تحت السرة أو على الصدر). والخلاف هنا في الأفضل لا في الحق والباطل؛ فاعمل بما تطمئن إليه ولا تُخطّئ أخاك.'),
        ref: 'سورۃ التوبہ، آیت 100 — کتاب «ایک دن حضور ﷺ کے ساتھ»، نماز کی سنتیں', icon: '🤝',
      },
      {
        text: l('قبلہ کی طرف رُخ کر کے سیدھے کھڑے ہوں، اور پاؤں کی اُنگلیاں بھی قبلہ رُخ ہوں۔ دونوں پاؤں کے درمیان مناسب فاصلہ ہو کہ سکون سے کھڑے ہو سکیں۔', 'Stand straight facing the Qiblah, with your toes also pointing to the Qiblah. Keep a comfortable gap between your feet.', 'قف مستقيمًا مستقبل القبلة، وأصابع قدميك نحو القبلة، وبين القدمين مسافة مناسبة.'),
        ref: 'سورۃ البقرہ، آیت 144 — صحیح بخاری، جلد 1، حدیث 391', img: 'pr_toes_right',
      },
      {
        text: l('جماعت میں صفیں سیدھی کریں: ساتھ والے کے کندھے سے کندھا اور ٹخنے سے ٹخنہ ملائیں۔ مردوں کا پاجامہ ٹخنوں سے اوپر ہو اور آستینیں نیچے ہوں۔ نیت دل میں کرنا ضروری ہے؛ زبان سے کہنا ضروری نہیں۔', 'In congregation, straighten the rows: shoulder to shoulder and ankle to ankle. Men’s trousers above the ankles and sleeves down. The intention is in the heart; saying it aloud isn’t required.', 'سوِّ الصفوف: المنكب بالمنكب والكعب بالكعب. وثوب الرجل فوق الكعبين والأكمام مُرسلة. والنية في القلب ولا يلزم التلفظ بها.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 717، 725 — معارف السنن، جلد 1، کتاب الصلوٰۃ', icon: '📏',
      },
      {
        text: l('تکبیر تحریمہ میں ہاتھ کانوں کی لو تک اُٹھائیں کہ انگوٹھے کانوں کی لو کے برابر آ جائیں؛ ہتھیلیاں قبلہ رُخ اور اُنگلیاں نارمل حالت میں ہوں۔ کندھوں تک اُٹھانا بھی ثابت ہے۔', 'For the opening takbir, raise your hands so the thumbs are level with the earlobes, palms facing the Qiblah and fingers relaxed. Raising them to the shoulders is also proven.', 'في تكبيرة الإحرام ارفع يديك حتى يحاذي الإبهامان شحمتي الأذنين، والكفان نحو القبلة والأصابع على حالها. ويثبت الرفع إلى المنكبين أيضًا.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 894 — صحیح بخاری، جلد 1، حدیث 738 — سنن ابوداؤد، جلد 1، حدیث 732', img: 'pr_takbir',
      },
      {
        text: l('ہتھیلیوں کا رُخ کانوں کی طرف کرنا، یا کان کی لو پکڑ لینا، یا بس ہلکا سا اشارہ کرنا سنت کے خلاف ہے۔', 'Turning the palms towards the ears, holding the earlobes, or just giving a small wave is against the Sunnah.', 'توجيه الكفين نحو الأذنين أو مسك شحمتهما أو الإشارة الخفيفة خلاف السنة.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، قیام کی سنتیں', img: 'pr_takbir_wrong',
      },
      {
        text: l('دائیں ہتھیلی بائیں ہاتھ کی پُشت پر رکھیں: انگوٹھے اور چھوٹی اُنگلی سے کلائی پکڑیں اور باقی تین اُنگلیاں کہنی کی طرف ہوں۔ ہاتھ ناف کے نیچے اور سینے پر، دونوں جگہ باندھنا ثابت ہے۔', 'Place your right palm on the back of your left hand: grip the wrist with thumb and little finger, the other three fingers towards the elbow. Folding below the navel and on the chest are both proven.', 'ضع كفك اليمنى على ظهر يدك اليسرى: أمسك الرسغ بالإبهام والخنصر والأصابع الثلاث نحو المرفق. ويثبت الوضع تحت السرة وعلى الصدر.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 740 — سنن ابوداؤد، جلد 1، حدیث 749، 751 — الطحطاوی، جلد 1', img: 'pr_hands',
      },
      {
        text: l('قیام میں نظر سجدے کی جگہ پر رکھیں۔ قرأت میں زبان اور ہونٹوں کو حرکت دینا ضروری ہے۔', 'While standing, keep your eyes on the place of sajdah. When reciting, your tongue and lips must move.', 'في القيام انظر إلى موضع السجود، ولا بد من تحريك اللسان والشفتين في القراءة.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'pr_gaze_qiyam',
      },
      {
        text: l('رکوع میں گردن اور پیٹھ ایک سیدھ میں ہوں، دونوں ہاتھوں سے گھٹنوں کو پکڑیں اور اُنگلیاں کھلی ہوں، بازو سیدھے اور کہنیاں پہلو سے دور ہوں۔ نظر پاؤں پر ہو۔', 'In ruku, keep the neck and back level, hold your knees with fingers spread, arms straight and elbows away from your sides. Look at your feet.', 'في الركوع اجعل الرأس والظهر مستويين، وأمسك ركبتيك مفرّج الأصابع، والذراعين مستقيمتين والمرفقين بعيدين عن الجنبين، والنظر إلى القدمين.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1110، 1191 — جامع ترمذی، جلد 1، حدیث 245، 246', img: 'pr_ruku',
      },
      {
        text: l('رکوع میں کم از کم اتنی دیر رہیں کہ تین بار سکون سے یہ پڑھ سکیں:', 'Stay in ruku at least long enough to say this calmly three times:', 'امكث في الركوع حتى تقول ثلاثًا بطمأنينة:'),
        dua: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ',
        meaning: l('پاک ہے میرا رب جو عظمت والا ہے۔', 'Glory be to my Lord, the Most Great.', ''),
        ref: 'سنن ابن ماجہ، جلد 1، حدیث 937', img: 'pr_ruku_knees',
      },
      {
        text: l('رکوع سے اُٹھتے وقت امام «سَمِعَ اللّٰہُ لِمَنْ حَمِدَہٗ» کہے اور مقتدی «رَبَّنَا لَکَ الْحَمْدُ» کہے۔ پھر بالکل سیدھے کھڑے ہوں کہ ساری ہڈیاں اپنی جگہ آ جائیں؛ جسم کا خم ختم کیے بغیر سجدے میں جانا درست نہیں۔', 'Rising from ruku, the imam says “Sami‘allahu liman hamidah” and those behind say “Rabbana laka al-hamd”. Then stand fully straight; going to sajdah without straightening is not right.', 'عند الرفع يقول الإمام: سمع الله لمن حمده، ويقول المأموم: ربنا لك الحمد، ثم يعتدل قائمًا تمامًا؛ ولا يصح الهويّ إلى السجود قبل الاعتدال.'),
        dua: 'رَبَّنَا لَكَ الْحَمْدُ',
        ref: 'صحیح بخاری، جلد 1، حدیث 795 — صحیح بخاری، جلد 2، حدیث 828 — صحیح مسلم، جلد 1، حدیث 1110', icon: '🧍',
      },
      {
        text: l('نماز میں ستر ڈھکا ہونا ضروری ہے۔ رکوع اور سجدے میں چھوٹی شرٹ اوپر اُٹھ جائے اور کمر کھل جائے تو یہ غلط ہے؛ ایسے کپڑے پہنیں جو پوری طرح ڈھانپیں۔', 'Your body must be properly covered in prayer. If a short shirt rides up in ruku or sajdah and the back shows, that is wrong; wear clothes that cover fully.', 'ستر العورة شرط في الصلاة؛ فإن انكشف الظهر في الركوع أو السجود لقِصَر القميص فهذا خطأ، فالبس ما يستر تمامًا.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، رکوع کی سنتیں', img: 'pr_satr',
      },
      {
        text: l('سجدے میں جاتے وقت دونوں طریقے ثابت ہیں: (1) پہلے گھٹنے، پھر ہاتھ، پھر ناک اور پیشانی؛ یا (2) پہلے ہاتھ، پھر گھٹنے، پھر ناک اور پیشانی۔ اُٹھتے وقت اس کے اُلٹ ترتیب سے اُٹھیں۔', 'Going down to sajdah, both ways are proven: (1) knees first, then hands, then nose and forehead; or (2) hands first, then knees, then nose and forehead. Rise in the reverse order.', 'في الهويّ إلى السجود ثبتت الصورتان: (1) الركبتان ثم اليدان ثم الأنف والجبهة، أو (2) اليدان ثم الركبتان ثم الأنف والجبهة. وعند القيام بالعكس.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 829، 830، 832 — جامع ترمذی، جلد 1، حدیث 254 — ابن خزیمہ، حدیث 627', img: 'pr_sajda',
      },
      {
        text: l('حضور ﷺ نے فرمایا: سجدہ سات ہڈیوں پر ہے: پیشانی (ناک کے ساتھ)، دونوں ہتھیلیاں، دونوں گھٹنے اور دونوں پاؤں۔', 'The Prophet ﷺ said sajdah is on seven bones: the forehead (with the nose), both palms, both knees and both feet.', 'قال النبي ﷺ: أُمرت أن أسجد على سبعة أعظم: الجبهة (مع الأنف) واليدين والركبتين وأطراف القدمين.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1095، 1096، 1097، 1098', img: 'pr_seven',
      },
      {
        text: l('سجدے میں پیشانی دونوں ہاتھوں کے درمیان ہو، اُنگلیاں ملی ہوئی اور قبلہ رُخ ہوں۔ کہنیاں زمین سے اُٹھی ہوں (کلائیاں زمین پر بچھانا منع ہے)، بازو پہلو سے الگ ہوں (لیکن ساتھ والے کو تکلیف نہ ہو)، رانیں پیٹ سے الگ ہوں۔', 'In sajdah, put your forehead between your hands, fingers together and pointing to the Qiblah. Lift your elbows off the ground (spreading the forearms on the floor is forbidden), keep the arms away from your sides (without bothering your neighbour) and thighs away from your stomach.', 'في السجود اجعل الجبهة بين الكفين، والأصابع مضمومة نحو القبلة، وارفع المرفقين (ويُنهى عن افتراش الذراعين)، وجافِ العضدين عن الجنبين (بلا أذى لجارك) والفخذين عن البطن.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 727، 731 — صحیح بخاری، جلد 1، حدیث 390 — صحیح مسلم، جلد 1، حدیث 1104، 1105', img: 'pr_sajda_feet',
      },
      {
        text: l('دونوں پاؤں کی ایڑیاں اوپر ہوں اور پاؤں کی تمام اُنگلیاں مڑ کر قبلہ رُخ ہوں۔ سجدے میں کم از کم اتنی دیر رہیں کہ تین بار اطمینان سے یہ پڑھ سکیں:', 'Keep both heels up and all toes bent towards the Qiblah. Stay in sajdah long enough to say this calmly three times:', 'ارفع العقبين واجعل أصابع القدمين مثنية نحو القبلة، وامكث حتى تقول ثلاثًا بطمأنينة:'),
        dua: 'سُبْحَانَ رَبِّيَ الْاَعْلٰى',
        meaning: l('پاک ہے میرا رب جو سب سے بلند ہے۔', 'Glory be to my Lord, the Most High.', ''),
        ref: 'جامع ترمذی، جلد 1، حدیث 263 — سنن ابوداؤد، جلد 1، حدیث 727 — سنن ابن ماجہ، جلد 1، حدیث 937', img: 'pr_sajda_toes',
      },
      {
        text: l('دونوں سجدوں کے درمیان اطمینان سے سیدھے بیٹھیں: بایاں پاؤں بچھا کر اس پر بیٹھیں اور دایاں پاؤں کھڑا رکھیں کہ اُنگلیاں قبلہ رُخ ہوں۔ ہاتھ رانوں پر ہوں (اُنگلیاں گھٹنوں کی طرف لٹکیں نہیں)، نظر گود میں ہو۔', 'Between the two sajdahs, sit calmly upright: sit on your left foot laid flat, with the right foot upright and its toes towards the Qiblah. Hands on the thighs (fingers not hanging over the knees), eyes on your lap.', 'بين السجدتين اجلس مطمئنًا: افرش اليسرى واجلس عليها وانصب اليمنى وأصابعها نحو القبلة، واليدان على الفخذين (لا تتدلى الأصابع على الركبتين)، والنظر إلى الحِجر.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1110، 1308، 1311 — سنن ابوداؤد، جلد 1، حدیث 729', img: 'pr_sit_back',
      },
      {
        text: l('ہاتھوں کی اُنگلیاں گھٹنوں سے نیچے نہ لٹکیں؛ اُنگلیوں کے سرے گھٹنوں کے شروع تک ہوں۔', 'Don’t let your fingers hang down past the knees; the fingertips should reach the start of the knees.', 'لا تتدلَّ الأصابع على الركبتين، بل تكون أطرافها عند أوائلهما.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، سجدے کی سنتیں', img: 'pr_sit_wrong',
      },
      {
        text: l('تشہد (قعدہ) میں بھی اسی طرح بیٹھیں۔ «اَشْہَدُ اَنْ لَّا اِلٰہَ» پر دائیں ہاتھ کی شہادت کی اُنگلی سے اشارہ کریں: بیچ کی اُنگلی اور انگوٹھے سے حلقہ بنائیں، چھوٹی اور اس کے ساتھ والی اُنگلی بند کر لیں، اور «اِلَّا اللّٰہ» پر اُنگلی نیچے کر لیں۔', 'Sit the same way in tashahhud. At “Ashhadu an la ilaha” point with the index finger of your right hand: make a ring with the middle finger and thumb, close the little and ring fingers, and lower the finger at “illallah”.', 'واجلس كذلك في التشهد، وأشِر بسبابة اليمنى عند «أشهد أن لا إله»: حلّق الوسطى مع الإبهام، واقبض الخنصر والبنصر، وأنزل الإصبع عند «إلا الله».'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 949 — الطحطاوی، جلد 1 — معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'pr_finger',
      },
      {
        text: l('سلام پھیرتے وقت نظر کندھے کی طرف رکھیں اور اتنا سر موڑیں کہ پیچھے والا آپ کا رُخسار دیکھ لے۔ دائیں طرف سلام میں دائیں طرف کے انسانوں، نیک جنات اور فرشتوں کو سلام کی نیت کریں، اور اسی طرح بائیں طرف۔', 'When giving salam, look towards your shoulder and turn your head so the person behind sees your cheek. With the right salam, intend greeting the people, righteous jinn and angels on the right; the same on the left.', 'عند التسليم انظر إلى منكبك والتفت حتى يُرى خدّك، وانوِ بالتسليمة اليمنى السلام على من عن يمينك من الناس والجن الصالحين والملائكة، وكذلك اليسرى.'),
        dua: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ',
        ref: 'صحیح مسلم، جلد 1، حدیث 1315 — الطحطاوی، جلد 1', img: 'pr_salam',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('نماز کی ترتیب بنائیں', 'Put the prayer in order', 'رتّب أركان الصلاة'),
      steps: [
        { label: l('تکبیر تحریمہ', 'Opening takbir', 'تكبيرة الإحرام'), img: 'pr_takbir' },
        { label: l('قیام، ہاتھ باندھنا', 'Standing, hands folded', 'القيام ووضع اليدين'), img: 'pr_hands' },
        { label: l('رکوع', 'Ruku', 'الركوع'), img: 'pr_ruku' },
        { label: l('سجدہ', 'Sajdah', 'السجود'), img: 'pr_sajda' },
        { label: l('قعدہ اور تشہد', 'Sitting and tashahhud', 'الجلوس والتشهد'), img: 'pr_qaida' },
        { label: l('سلام', 'Salam', 'التسليم'), img: 'pr_salam' },
      ],
    },
  },
  {
    id: 'salah_more',
    title: l('نماز کے مزید آداب', 'More prayer manners', 'آداب أخرى للصلاة'),
    time: l('نماز کے ساتھ', 'With every prayer', 'مع كل صلاة'),
    emoji: '📿',
    sky: ['#e6dada', '#c2d6e3'],
    habit: l('نماز کے بعد تسبیح اور دعا کی', 'did the tasbih and dua after prayer', 'سبّحتُ ودعوتُ بعد الصلاة'),
    cards: [
      {
        text: l('نماز باجماعت اکیلے نماز پڑھنے سے 27 گنا افضل ہے۔ شرعی عذر ہو تو جماعت چھوڑنے کی اجازت ہے (عذر کے لیے عالم سے رائے لیں)۔ نماز کے لیے پیدل جانا افضل ہے۔', 'Praying in congregation is 27 times better than praying alone. With a valid excuse you may miss it (ask a scholar about excuses). Walking to prayer is better.', 'صلاة الجماعة تفضل صلاة الفذّ بسبع وعشرين درجة، ويُرخّص في تركها لعذر شرعي (يُسأل عنه العالم)، والمشي إليها أفضل.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1473، 1494، 1516', icon: '👥',
      },
      {
        text: l('امام کے بعد پہلی صف کی بہت فضیلت ہے۔ نماز کے وقت صفیں سیدھی رکھنا بہت ضروری ہے؛ حضور ﷺ اس کی خاص تاکید فرماتے تھے۔', 'The first row behind the imam has great virtue. Keeping the rows straight is very important; the Prophet ﷺ stressed it strongly.', 'للصف الأول فضل عظيم، وتسوية الصفوف واجبة الاهتمام؛ وكان النبي ﷺ يؤكد عليها.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 975، 980', icon: '📏',
      },
      {
        text: l('جب دو نمازی ہوں تو مقتدی امام کے دائیں جانب کھڑا ہو۔ رکوع، سجدے اور تکبیر میں امام کی پیروی کریں؛ امام سے پہلے کوئی رُکن کرنے پر سخت وعید ہے۔', 'When there are two praying, the follower stands on the imam’s right. Follow the imam in ruku, sajdah and takbir; doing any movement before the imam carries a stern warning.', 'إذا كانا اثنين وقف المأموم عن يمين الإمام، وتابِع الإمام في الركوع والسجود والتكبير؛ ففي مسابقته وعيد شديد.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 697 — صحیح مسلم، جلد 1، حدیث 960، 961', icon: '👳',
      },
      {
        text: l('نماز میں اِدھر اُدھر دیکھنا منع ہے۔ امام کو چاہیے کہ نماز ہلکی پڑھائے کیونکہ جماعت میں بوڑھے، کمزور اور بیمار سب ہوتے ہیں۔', 'Looking around during prayer is forbidden. The imam should keep the prayer light, because the elderly, weak and sick pray behind him.', 'يُنهى عن الالتفات في الصلاة، وليخفّف الإمام فإن فيهم الكبير والضعيف والمريض.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 751، 702، 703', icon: '👀',
      },
      {
        text: l('کچا لہسن یا پیاز کھا کر مسجد آنا منع ہے، جب تک منہ سے بُو نہ جائے۔', 'Coming to the masjid after eating raw garlic or onion is forbidden, until the smell has gone.', 'يُنهى عن إتيان المسجد بعد أكل الثوم أو البصل النيء حتى تذهب الرائحة.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 853', icon: '🧄',
      },
      {
        text: l('حضور ﷺ نے نمازی کے آگے سے گزرنے سے سختی سے منع فرمایا: گزرنے والے کو معلوم ہو کہ کتنا گناہ ہے تو وہ 40 سال تک کھڑا رہنے کو ترجیح دے۔', 'The Prophet ﷺ strictly forbade passing in front of someone praying: if the passer knew the sin, he would prefer standing for 40 years.', 'نهى النبي ﷺ عن المرور بين يدي المصلي، ولو يعلم المارّ ما عليه لكان أن يقف أربعين خيرًا له.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 696', img: 'pr_passing',
      },
      {
        text: l('نماز مکمل ہونے پر امام کا بلند آواز سے «اللہ اکبر» کہنا اور تین مرتبہ «استغفر اللہ» کہنا سنت ہے۔', 'When the prayer ends, saying “Allahu akbar” aloud and “Astaghfirullah” three times is Sunnah.', 'بعد الصلاة يُسنّ التكبير والاستغفار ثلاثًا.'),
        dua: 'اَسْتَغْفِرُ اللّٰهَ',
        ref: 'صحیح مسلم، جلد 1، حدیث 1316، 1318', icon: '🤲',
      },
      {
        text: l('نماز کے بعد حضور ﷺ سے یہ دعائیں ثابت ہیں:', 'These duas after prayer are proven from the Prophet ﷺ:', 'ثبتت عن النبي ﷺ هذه الأدعية بعد الصلاة:'),
        dua: 'اَللّٰهُمَّ اَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْاِكْرَامِ',
        meaning: l('اے اللہ! تو سلامتی والا ہے اور تجھ ہی سے سلامتی ہے، تو بڑی برکت والا ہے، اے عظمت اور عزت والے!', 'O Allah, You are Peace and from You is peace. Blessed are You, O Possessor of majesty and honour.', ''),
        ref: 'صحیح مسلم، جلد 1، حدیث 1333، 1334', icon: '🤲',
      },
      {
        text: l('اور یہ دعا بھی:', 'And this dua as well:', 'وهذا الدعاء أيضًا:'),
        dua: 'لَآ اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ، اَللّٰهُمَّ لَا مَانِعَ لِمَآ اَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
        meaning: l('اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔ اے اللہ! جو تو دے اسے کوئی روکنے والا نہیں، اور جو تو روکے اسے کوئی دینے والا نہیں، اور کسی دولت مند کو اس کی دولت تیرے مقابلے میں فائدہ نہیں دیتی۔', 'There is no god but Allah alone, without partner; His is the kingdom and His the praise, and He has power over all things. O Allah, none can withhold what You give, none can give what You withhold, and no one’s wealth avails against You.', ''),
        ref: 'صحیح بخاری، جلد 2، حدیث 844 — صحیح مسلم، جلد 1، حدیث 1337', icon: '🤲',
      },
      {
        text: l('حضور ﷺ نماز کے بعد یہ پناہ بھی مانگتے تھے:', 'After prayer the Prophet ﷺ also sought this protection:', 'وكان النبي ﷺ يستعيذ بعد الصلاة:'),
        dua: 'اَللّٰهُمَّ اِنِّيْٓ اَعُوْذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيْحِ الدَّجَّالِ',
        meaning: l('اے اللہ! میں تیری پناہ مانگتا ہوں جہنم کے عذاب سے، قبر کے عذاب سے، زندگی اور موت کے فتنے سے، اور مسیح دجال کے فتنے کے شر سے۔', 'O Allah, I seek Your protection from the punishment of Hell, the punishment of the grave, the trials of life and death, and the evil of the trial of the False Messiah.', ''),
        ref: 'صحیح مسلم، جلد 1، حدیث 1324، 1326', icon: '🛡️',
      },
      {
        text: l('نماز کے بعد 33 بار سبحان اللہ، 33 بار الحمد للہ اور 33 بار اللہ اکبر (بعض حدیثوں میں 34 بار) کی تسبیح کریں۔ اُنگلیوں کی پوروں پر گننا آسان ہے۔', 'After prayer say SubhanAllah 33 times, Alhamdulillah 33 times and Allahu Akbar 33 times (34 in some hadiths). Counting on the finger joints is easy.', 'بعد الصلاة سبّح ثلاثًا وثلاثين، واحمد ثلاثًا وثلاثين، وكبّر ثلاثًا وثلاثين (وفي بعض الروايات أربعًا وثلاثين)، والعدّ على الأنامل سهل.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 843 — صحیح مسلم، جلد 1، حدیث 1346، 1347، 1348', img: 'pr_tasbeeh_hand',
      },
      {
        text: l('فجر کی سنتیں چھوٹی سورتوں کے ساتھ پڑھنا سنت ہے۔ نفل نماز گھر میں پڑھنا افضل ہے۔ حضور ﷺ فجر کے بعد سورج نکلنے تک اپنے مصلے پر بیٹھے رہتے تھے۔', 'Praying the Fajr sunnah with short surahs is Sunnah. Voluntary prayers are better at home. After Fajr the Prophet ﷺ stayed sitting on his prayer place until sunrise.', 'يُسنّ تخفيف سنة الفجر، والنافلة في البيت أفضل، وكان النبي ﷺ يجلس في مصلاه بعد الفجر حتى تطلع الشمس.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 618، 432 — صحیح مسلم، جلد 1، حدیث 1523، 1817', icon: '🌅',
      },
      {
        text: l('چار رکعت والی فرض نماز (ظہر، عصر، عشاء) میں پہلی دو رکعتوں میں سورۃ فاتحہ کے ساتھ کوئی اور سورۃ پڑھیں اور آخری دو رکعتوں میں صرف سورۃ فاتحہ۔', 'In four-rak‘ah obligatory prayers (Zuhr, ‘Asr, ‘Isha), recite another surah with al-Fatihah in the first two rak‘ahs, and only al-Fatihah in the last two.', 'في الرباعية (الظهر والعصر والعشاء) اقرأ مع الفاتحة سورة في الأوليين، والفاتحة وحدها في الأخريين.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 776', icon: '4️⃣',
      },
      {
        text: l('قضا نمازیں جلدی ادا کرنا مستحب ہے؛ مکروہ اوقات کے سوا کسی بھی وقت پڑھی جا سکتی ہیں۔ شرعی سفر میں نماز قصر کرنے کا حکم ہے؛ لیکن جماعت مل جائے تو پوری نماز پڑھیں۔', 'Making up missed prayers quickly is recommended; they can be prayed at any time except the disliked times. On a journey prayers are shortened; but if you pray behind a resident imam, pray in full.', 'يُستحب التعجيل بقضاء الفوائت في غير أوقات الكراهة، ويُقصر في السفر، فإن صلى خلف مقيم أتمّ.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1558، 1571', icon: '🧳',
      },
      {
        text: l('صف کے پیچھے اکیلے کھڑے ہو کر نماز پڑھنا مکروہ ہے؛ حضور ﷺ نے ایسے شخص کو نماز دوبارہ پڑھنے کا حکم دیا۔ بہتر ہے امام کے رکوع تک کسی کے آنے کا انتظار کریں۔', 'Praying alone behind a full row is disliked; the Prophet ﷺ told such a person to repeat the prayer. It is better to wait until the imam’s ruku for someone else to join.', 'تُكره صلاة المنفرد خلف الصف؛ وأمر النبي ﷺ رجلًا بذلك أن يعيد. والأحسن أن ينتظر من يأتي قبل ركوع الإمام.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 677', icon: '🧍',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('جماعت کی نماز کتنی گنا افضل ہے؟', 'Praying in congregation is how many times better?', 'صلاة الجماعة أفضل بكم درجة؟'), options: [{ label: l('27 گنا', '27 times', '27 درجة'), emoji: '👥', correct: true }, { label: l('ایک جیسی', 'The same', 'سواء'), emoji: '🧍' }], why: l('جماعت 27 گنا افضل ہے۔', 'Congregation is 27 times better.', 'الجماعة أفضل بسبع وعشرين درجة.') },
        { q: l('کوئی نماز پڑھ رہا ہے، کیا اس کے آگے سے گزریں؟', 'Someone is praying. Do you walk in front of them?', 'أحدهم يصلي، هل تمرّ أمامه؟'), options: [{ label: l('ہاں، جلدی سے', 'Yes, quickly', 'نعم بسرعة'), emoji: '🏃' }, { label: l('نہیں، انتظار کروں', 'No, I wait', 'لا، أنتظر'), emoji: '✋', correct: true }], why: l('نمازی کے آگے سے گزرنا سخت منع ہے۔', 'Passing in front of someone praying is strictly forbidden.', 'المرور بين يدي المصلي منهي عنه بشدة.') },
        { q: l('نماز کے بعد تسبیح کیسے؟', 'The tasbih after prayer?', 'التسبيح بعد الصلاة؟'), options: [{ label: l('33-33-33 (یا 34)', '33-33-33 (or 34)', '33-33-33 (أو 34)'), emoji: '📿', correct: true }, { label: l('ضرورت نہیں', 'Not needed', 'لا حاجة'), emoji: '🤷' }], why: l('سبحان اللہ، الحمد للہ، اللہ اکبر 33، 33، 33 (یا 34) بار۔', 'SubhanAllah, Alhamdulillah, Allahu Akbar 33, 33, 33 (or 34).', 'سبحان الله والحمد لله والله أكبر 33 (أو 34).') },
        { q: l('امام سے پہلے رکوع میں جانا؟', 'Going into ruku before the imam?', 'الركوع قبل الإمام؟'), options: [{ label: l('ٹھیک ہے', 'It’s fine', 'لا بأس'), emoji: '👍' }, { label: l('نہیں، امام کی پیروی کریں', 'No, follow the imam', 'لا، أتابع الإمام'), emoji: '👳', correct: true }], why: l('امام سے پہلے کوئی رُکن کرنے پر سخت وعید ہے۔', 'Doing a movement before the imam carries a stern warning.', 'في مسابقة الإمام وعيد شديد.') },
        { q: l('کچی پیاز کھا کر؟', 'After eating raw onion?', 'بعد أكل البصل النيء؟'), options: [{ label: l('بُو جانے تک مسجد نہ جائیں', 'Don’t go to the masjid until the smell goes', 'لا أذهب إلى المسجد حتى تذهب الرائحة'), emoji: '🧄', correct: true }, { label: l('فوراً مسجد جائیں', 'Go straight to the masjid', 'أذهب فورًا'), emoji: '🕌' }], why: l('بُو کے ساتھ مسجد آنا منع ہے۔', 'Coming to the masjid with that smell is forbidden.', 'يُنهى عن إتيان المسجد بالرائحة.') },
      ],
    },
  },
  {
    id: 'girls_salah',
    title: l('بچیوں اور خواتین کی نماز', 'Prayer for girls and women', 'صلاة البنات والنساء'),
    time: l('پانچ وقت', 'Five times a day', 'خمس مرات'),
    emoji: '🧕',
    sky: ['#fbd3e9', '#bbd2f0'],
    habit: l('(بچیوں کے لیے) دوپٹے کے ساتھ سنت کے مطابق نماز پڑھی', '(for girls) prayed with a scarf the Sunnah way', '(للبنات) صلّيتُ بالخمار على السنة'),
    cards: [
      {
        text: l('مردوں کو رکوع میں اُنگلیاں کھول کر اور سجدے میں ملا کر رکھنے کا حکم ہے۔ عورتوں کے لیے ہر حالت میں اُنگلیاں ملا کر رکھنے کا حکم ہے: رکوع، سجدہ، دونوں سجدوں کے درمیان اور قعدے میں بھی۔', 'Men spread their fingers in ruku and keep them together in sajdah. Women keep their fingers together in every position: ruku, sajdah, between the sajdahs and in the sitting.', 'يفرّج الرجل أصابعه في الركوع ويضمها في السجود، وتضم المرأة أصابعها في كل الأحوال: الركوع والسجود وبين السجدتين والقعود.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', icon: '✋',
      },
      {
        text: l('تکبیر تحریمہ: حضور ﷺ نے فرمایا: مرد ہاتھ کانوں کے برابر اُٹھائے اور عورت اپنے ہاتھ چھاتی کے برابر۔ عورتیں کندھوں تک ہاتھ اُٹھائیں، ہتھیلیاں قبلہ رُخ ہوں اور ہاتھ دوپٹے کے اندر رہیں۔', 'Opening takbir: the Prophet ﷺ said the man raises his hands to his ears and the woman to her chest. Women raise their hands to the shoulders, palms to the Qiblah, keeping the hands inside the scarf.', 'تكبيرة الإحرام: قال النبي ﷺ: يرفع الرجل يديه حذاء أذنيه والمرأة حذاء ثدييها. فترفع المرأة إلى منكبيها والكفان نحو القبلة واليدان داخل الخمار.'),
        ref: 'کنز العمال، جلد 7، حدیث 19640 — معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'w_takbir',
      },
      {
        text: l('پھر ہاتھ سینے پر باندھیں: دایاں ہاتھ بائیں ہاتھ کی پُشت پر ہو اور اُنگلیوں کا رُخ بائیں کہنی کی طرف۔', 'Then fold the hands on the chest: right hand over the back of the left, fingers towards the left elbow.', 'ثم تضع يديها على صدرها: اليمنى على ظهر اليسرى والأصابع نحو المرفق الأيسر.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'w_hands',
      },
      {
        text: l('حضرت عائشہ رضی اللہ عنہا سے روایت ہے کہ حضور ﷺ نے فرمایا: بالغ عورت کی نماز اوڑھنی (دوپٹے) کے بغیر قبول نہیں ہوتی۔ عورت کے ٹخنے بھی ڈھکے ہونے چاہییں۔', '‘A’ishah (may Allah be pleased with her) reported that the Prophet ﷺ said: the prayer of a grown woman is not accepted without a head covering. A woman’s ankles should also be covered.', 'عن عائشة رضي الله عنها قال النبي ﷺ: لا يقبل الله صلاة حائض إلا بخمار، ويجب ستر قدميها.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 94، 635 — جامع ترمذی، جلد 1، صفحہ 75', icon: '🧕',
      },
      {
        text: l('قیام میں عورتیں پاؤں ملا کر کھڑی ہوں؛ پاؤں کے درمیان زیادہ فاصلہ نہ ہو۔', 'When standing, women keep their feet together, without a wide gap.', 'تقف المرأة في القيام ضامّة قدميها بلا تباعد.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', icon: '🦶',
      },
      {
        text: l('رکوع: عورتیں مردوں کے مقابلے میں کم جھکیں؛ کمر کو گردن کے برابر کرنا ضروری نہیں۔ بازو پہلو سے ملا کر رکھیں، ہاتھ گھٹنوں پر ہوں اور اُنگلیاں ملی ہوئی۔ رکوع سے پوری طرح سیدھی کھڑی ہو کر پھر سجدے میں جائیں۔', 'Ruku: women bow less than men; the back need not be level with the neck. Keep the arms close to the sides, hands on the knees with fingers together. Stand fully upright from ruku before going to sajdah.', 'الركوع: تنحني المرأة أقل من الرجل ولا يلزمها استواء الظهر، وتضم عضديها إلى جنبيها، ويداها على ركبتيها مضمومتا الأصابع، وتعتدل قائمة قبل السجود.'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'w_ruku',
      },
      {
        text: l('رکوع میں عورت کے ہاتھ ایسے ہوں:', 'A woman’s hands in ruku look like this:', 'وتكون يدا المرأة في الركوع هكذا:'),
        ref: 'معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'w_ruku_hands',
      },
      {
        text: l('سجدہ: حضور ﷺ دو عورتوں کے پاس سے گزرے جو نماز پڑھ رہی تھیں تو فرمایا: جب سجدہ کرو تو جسم کو زمین سے ملا دو، کیونکہ عورت اس بارے میں مرد کی طرح نہیں۔ عورت سمٹ کر سجدہ کرے: پیٹ رانوں سے اور بازو پہلو سے ملے ہوں، کہنیاں زمین پر ہوں۔', 'Sajdah: the Prophet ﷺ passed two women praying and said: when you prostrate, keep your body close to the ground, for a woman is not like a man in this. A woman prostrates compactly: stomach to thighs, arms to sides, elbows on the ground.', 'السجود: مرّ النبي ﷺ بامرأتين تصليان فقال: إذا سجدتما فضمّا بعض اللحم إلى الأرض، فإن المرأة ليست في ذلك كالرجل. فتسجد المرأة منضمّة: البطن على الفخذين والعضدان إلى الجنبين والمرفقان على الأرض.'),
        ref: 'مراسیل ابی داؤد — سنن بیہقی، جلد 2، صفحہ 222، 223', img: 'w_sajda',
      },
      {
        text: l('سجدے میں پاؤں کھڑے کرنے کے بجائے دائیں طرف بچھا دیں۔ سجدوں کے درمیان اور تشہد میں بائیں کولہے پر بیٹھیں اور دونوں پاؤں دائیں طرف نکال دیں؛ دونوں ہاتھ رانوں پر ہوں۔', 'In sajdah, lay the feet out to the right instead of standing them up. Between the sajdahs and in tashahhud, sit on the left hip with both feet out to the right; hands on the thighs.', 'في السجود تُخرج قدميها إلى اليمين بدل نصبهما، وفي الجلوس تجلس على وركها الأيسر وتُخرج رجليها من الجانب الأيمن، ويداها على فخذيها.'),
        ref: 'مسند امام اعظم، صفحہ 73 — معارف السنن، جلد 1، کتاب الصلوٰۃ', img: 'w_sajda_feet',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('بچیوں کی نماز: درست جواب چنیں', 'Girls’ prayer: choose the right answer', 'صلاة البنات: اختر الجواب الصحيح'),
      questions: [
        { q: l('تکبیر میں عورت ہاتھ کہاں تک اُٹھائے؟', 'How high does a woman raise her hands for takbir?', 'إلى أين ترفع المرأة يديها في التكبير؟'), options: [{ label: l('کندھوں / چھاتی تک', 'To the shoulders / chest', 'إلى المنكبين / الصدر'), emoji: '🙌', correct: true }, { label: l('سر سے اوپر', 'Above the head', 'فوق الرأس'), emoji: '🙆' }], why: l('عورت ہاتھ چھاتی کے برابر اُٹھائے۔', 'A woman raises her hands to her chest.', 'ترفع المرأة يديها حذاء صدرها.') },
        { q: l('بالغ عورت کی نماز کس چیز کے بغیر قبول نہیں؟', 'A grown woman’s prayer isn’t accepted without what?', 'لا تُقبل صلاة المرأة البالغة بدون ماذا؟'), options: [{ label: l('دوپٹہ', 'A head covering', 'الخمار'), emoji: '🧕', correct: true }, { label: l('جوتے', 'Shoes', 'الحذاء'), emoji: '👟' }], why: l('اوڑھنی کے بغیر نماز قبول نہیں ہوتی۔', 'The prayer isn’t accepted without a head covering.', 'لا تُقبل صلاتها إلا بخمار.') },
        { q: l('عورت سجدہ کیسے کرے؟', 'How does a woman prostrate?', 'كيف تسجد المرأة؟'), options: [{ label: l('سمٹ کر، زمین سے ملا کر', 'Compactly, close to the ground', 'منضمّة قريبة من الأرض'), emoji: '🧎‍♀️', correct: true }, { label: l('بازو پھیلا کر', 'With arms spread wide', 'باسطة ذراعيها'), emoji: '🙅' }], why: l('عورت سمٹ کر سجدہ کرے۔', 'A woman prostrates compactly.', 'تسجد المرأة منضمّة.') },
      ],
    },
  },
  {
    id: 'chair',
    title: l('بیٹھ کر نماز', 'Praying sitting down', 'الصلاة جالسًا'),
    time: l('بیماری یا کمزوری میں', 'When ill or weak', 'عند المرض أو الضعف'),
    emoji: '🪑',
    sky: ['#cfd9df', '#e2ebf0'],
    habit: l('(بڑوں کو) بیٹھ کر نماز کا طریقہ بتایا', 'shared the sitting-prayer method with an elder', 'علّمتُ كبيرًا صفة الصلاة جالسًا'),
    cards: [
      {
        text: l('حضور ﷺ نے فرمایا: کھڑے ہو کر نماز پڑھنا افضل ہے؛ اگر اس کی طاقت نہ ہو تو بیٹھ کر پڑھو، اور اگر اس کی بھی طاقت نہ ہو تو پہلو کے بل لیٹ کر پڑھو۔', 'The Prophet ﷺ said: pray standing; if you can’t, then sitting; and if you can’t, then lying on your side.', 'قال النبي ﷺ: صلِّ قائمًا، فإن لم تستطع فقاعدًا، فإن لم تستطع فعلى جنب.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 1117', icon: '🧍',
      },
      {
        text: l('اگر آپ زمین پر بیٹھ سکتے ہیں اور سجدہ کر سکتے ہیں تو کرسی پر بیٹھ کر نماز پڑھنا صحیح نہیں۔ زمین پر بیٹھ کر نماز پڑھنا زیادہ پسندیدہ ہے۔ کرسی صرف آخری حل ہے جب کسی اور طرح نماز پڑھنا ممکن نہ ہو۔', 'If you can sit on the floor and do sajdah, praying on a chair is not correct. Praying sitting on the floor is preferred. A chair is only the last resort when there is no other way.', 'إن استطعت الجلوس على الأرض والسجود فلا تصح الصلاة على الكرسي؛ والصلاة جالسًا على الأرض أفضل، والكرسي آخر الحلول.'),
        ref: 'کرسی پر نماز کی شرعی حیثیت — مولانا محمد علی کریمی', icon: '⚠️',
      },
      {
        text: l('قیام: کرسی کی پُشت کے ساتھ سیدھے بیٹھیں کہ پاؤں قبلہ رُخ ہوں۔', 'Standing part: sit straight against the back of the chair with your feet facing the Qiblah.', 'القيام: اجلس مستقيمًا مستندًا إلى ظهر الكرسي وقدماك نحو القبلة.'),
        ref: 'کرسی پر نماز کی شرعی حیثیت — مولانا محمد علی کریمی', img: 'chair_qiyam',
      },
      {
        text: l('رکوع: دونوں ہاتھ رانوں پر رکھ کر گھٹنوں کو پکڑیں اور جسم کو آگے جھکائیں؛ رکوع کا جھکنا سجدے سے کم ہو۔', 'Ruku: put both hands on your thighs holding the knees and lean forward; bow less than for sajdah.', 'الركوع: ضع يديك على فخذيك ممسكًا ركبتيك وانحنِ إلى الأمام، أقل من انحناء السجود.'),
        ref: 'کرسی پر نماز کی شرعی حیثیت — مولانا محمد علی کریمی', img: 'chair_ruku',
      },
      {
        text: l('سجدہ: جتنا ممکن ہو جسم آگے جھکائیں (رکوع سے زیادہ)، دونوں ہاتھ رانوں پر رکھیں، اُنگلیاں ملی ہوئی اور قبلہ رُخ ہوں۔', 'Sajdah: lean forward as far as you can (more than for ruku), with both hands on your thighs, fingers together facing the Qiblah.', 'السجود: انحنِ قدر استطاعتك (أكثر من الركوع)، واليدان على الفخذين والأصابع مضمومة نحو القبلة.'),
        ref: 'کیا بیٹھ کر نماز پڑھی جا سکتی ہے — محمد نبیل اشرف', img: 'chair_sajda',
      },
      {
        text: l('رکوع یا سجدہ کرتے ہوئے ہاتھوں کو جسم کے اطراف یا سامنے ہوا میں رکھنا غلط ہے۔', 'Holding your hands out at your sides or in the air in front while doing ruku or sajdah is wrong.', 'من الخطأ جعل اليدين في الهواء عند الجنبين أو أمام البدن في الركوع والسجود.'),
        ref: 'کیا بیٹھ کر نماز پڑھی جا سکتی ہے — محمد نبیل اشرف', img: 'chair_sajda_wrong',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('درست جواب چنیں', 'Choose the right answer', 'اختر الجواب الصحيح'),
      questions: [
        { q: l('کھڑے نہ ہو سکیں تو؟', 'If you can’t stand?', 'إن لم تستطع القيام؟'), options: [{ label: l('بیٹھ کر نماز', 'Pray sitting', 'أصلي جالسًا'), emoji: '🪑', correct: true }, { label: l('نماز چھوڑ دیں', 'Skip the prayer', 'أترك الصلاة'), emoji: '🚫' }], why: l('طاقت نہ ہو تو بیٹھ کر پڑھیں۔', 'If you can’t stand, pray sitting.', 'إن لم تستطع فصلِّ قاعدًا.') },
        { q: l('کرسی پر سجدہ کیسے؟', 'Sajdah on a chair?', 'السجود على الكرسي؟'), options: [{ label: l('رکوع سے زیادہ جھکیں', 'Lean more than for ruku', 'أنحني أكثر من الركوع'), emoji: '⬇️', correct: true }, { label: l('ہاتھ ہوا میں رکھیں', 'Hold hands in the air', 'يداي في الهواء'), emoji: '🙌' }], why: l('سجدے میں رکوع سے زیادہ جھکیں، ہاتھ رانوں پر۔', 'Lean more than in ruku, hands on the thighs.', 'انحنِ أكثر من الركوع واليدان على الفخذين.') },
      ],
    },
  },
  {
    id: 'sutrah',
    title: l('سُترہ', 'Sutrah', 'السترة'),
    time: l('نماز سے پہلے', 'Before prayer', 'قبل الصلاة'),
    emoji: '📍',
    sky: ['#e3fdf5', '#ffe6fa'],
    habit: l('نماز کے لیے سامنے سترہ رکھا', 'placed a sutrah in front of me for prayer', 'وضعتُ سترة أمامي للصلاة'),
    cards: [
      {
        text: l('سُترہ: کوئی بھی آڑ یا رکاوٹ جو نمازی اپنے سجدے کی جگہ سے تھوڑا آگے رکھے، تاکہ لوگوں کے گزرنے سے نماز میں خلل نہ آئے۔', 'Sutrah: any barrier the person praying places a little in front of the place of sajdah, so that people passing don’t disturb the prayer.', 'السترة: ما يضعه المصلي أمام موضع سجوده قليلًا حتى لا يقطع المارّون صلاته.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، سترہ کی سنتیں', img: 'sutrah',
      },
      {
        text: l('جب حضور ﷺ سفر میں یا میدان میں نماز پڑھاتے تو آپ ﷺ کے سامنے نیزہ یا برچھا گاڑا جاتا تھا۔', 'When the Prophet ﷺ led prayer on a journey or in the open, a spear was set up in front of him.', 'كان النبي ﷺ إذا صلى في السفر أو الفضاء تُركز له حربة يصلي إليها.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 498', icon: '🏕️',
      },
      {
        text: l('اگر سامنے رکھنے کو کچھ نہ ملے تو ایک لکیر کھینچ لے؛ یہی اس کا سترہ ہوگا۔', 'If there is nothing to put in front, draw a line; that will be the sutrah.', 'فإن لم يجد شيئًا فليخطّ خطًّا يكون سترته.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 684', icon: '➖',
      },
      {
        text: l('سترہ اپنے دائیں اَبرو کے سامنے رکھیں، بالکل ناک کی سیدھ میں نہیں۔ نمازی اور سترے کے درمیان زیادہ فاصلہ نہ ہو: سجدے کی جگہ اور سترے کے درمیان ایک بکری کے گزرنے جتنی جگہ۔', 'Place the sutrah in front of your right eyebrow, not exactly in line with your nose. Don’t leave a big gap: between the place of sajdah and the sutrah, just room for a goat to pass.', 'اجعل السترة حيال حاجبك الأيمن لا قبالة الأنف تمامًا، ولا تتباعد عنها: بين موضع السجود والسترة ممرّ شاة.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 688، 690 — صحیح بخاری، جلد 1، حدیث 496 — صحیح مسلم، جلد 1، حدیث 1134', icon: '🐐',
      },
      {
        text: l('امام کا سترہ پیچھے والے نمازیوں کے لیے بھی کافی ہے۔', 'The imam’s sutrah is enough for those praying behind him.', 'سترة الإمام سترة لمن خلفه.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 495', icon: '👳',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('سنت والا جواب چنیں', 'Choose the Sunnah answer', 'اختر جواب السنة'),
      questions: [
        { q: l('سترہ کہاں رکھیں؟', 'Where do we put the sutrah?', 'أين نضع السترة؟'), options: [{ label: l('سجدے کی جگہ سے تھوڑا آگے', 'A little beyond the place of sajdah', 'أمام موضع السجود قليلًا'), emoji: '📍', correct: true }, { label: l('پیچھے', 'Behind me', 'خلفي'), emoji: '🔙' }], why: l('سجدے کی جگہ سے بکری کے گزرنے جتنا آگے۔', 'Just beyond the place of sajdah, room for a goat to pass.', 'أمام موضع السجود بقدر ممرّ شاة.') },
        { q: l('سامنے رکھنے کو کچھ نہ ہو تو؟', 'Nothing to put in front?', 'لا يوجد شيء أضعه؟'), options: [{ label: l('لکیر کھینچ لیں', 'Draw a line', 'أخطّ خطًّا'), emoji: '➖', correct: true }, { label: l('نماز نہ پڑھیں', 'Don’t pray', 'لا أصلي'), emoji: '🚫' }], why: l('لکیر کھینچ لیں، یہی سترہ ہے۔', 'Draw a line; that is the sutrah.', 'خُطّ خطًّا فهو السترة.') },
        { q: l('جماعت میں ہر ایک کو سترہ چاہیے؟', 'In congregation, does everyone need a sutrah?', 'في الجماعة، هل يحتاج كل واحد سترة؟'), options: [{ label: l('امام کا سترہ کافی ہے', 'The imam’s sutrah is enough', 'سترة الإمام تكفي'), emoji: '👳', correct: true }, { label: l('ہر ایک الگ رکھے', 'Everyone needs their own', 'لكل واحد سترة'), emoji: '📍' }], why: l('امام کا سترہ سب کے لیے کافی ہے۔', 'The imam’s sutrah covers everyone.', 'سترة الإمام سترة لمن خلفه.') },
      ],
    },
  },
];
