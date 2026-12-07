// Batch 4: book chapters 27 (home life), 30 (other sunnahs and manners) and 31 (Qur'an commands),
// plus two sleeping sunnahs added in the updated 3D Deluxe edition (kohl; the four things before sleep).
// Left out for children (adult topics): marriage, feeding one's wife, women speaking to non-mahram men.

import { l } from '../i18n';
import type { Card, Stop } from './stops';

const YA = 'يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْا';

export const SLEEP_EXTRA: Card[] = [
  {
    text: l('سونے سے پہلے ہر آنکھ میں تین تین سلائی سرمہ لگانا سنت ہے؛ پہلے دائیں آنکھ میں، پھر بائیں آنکھ میں۔', 'Before sleeping, applying kohl (surma) three times in each eye is Sunnah; first the right eye, then the left.', 'من السنة الاكتحال قبل النوم ثلاثًا في كل عين؛ اليمنى ثم اليسرى.'),
    ref: 'جامع ترمذی، جلد 1، حدیث 1812', art3d: 'p026-014',
  },
  {
    text: l('سونے سے پہلے «بسم اللہ» پڑھ کر یہ چار کام کرنا سنت ہے: 1۔ چراغ بجھانا (آج کل غیر ضروری لائٹ بند کرنا)، 2۔ مشکیزوں کے منہ بند کرنا، 3۔ برتنوں کو ڈھانکنا، 4۔ دروازہ بند کرنا۔ بسم اللہ پڑھ کر ڈھانکا ہوا برتن اور بند دروازہ شیطان نہیں کھول سکتا۔', 'Before sleeping, saying “Bismillah” and doing these four things is Sunnah: 1. put out the lamp (today: switch off unneeded lights), 2. close water containers, 3. cover dishes, 4. shut the door. Shaytan cannot open a dish covered or a door shut with Bismillah.', 'من السنة قبل النوم أن تقول «بسم الله» وتفعل أربعًا: 1. إطفاء السراج (اليوم: إطفاء الأنوار غير اللازمة)، 2. إيكاء الأسقية، 3. تخمير الآنية، 4. إغلاق الباب؛ فإن الشيطان لا يفتح بابًا مغلقًا ولا إناءً مخمّرًا ذُكر اسم الله عليه.'),
    ref: 'صحیح مسلم، جلد 3، حدیث 5214 — سنن ابوداؤد، جلد 3، حدیث 332 — سنن ابن ماجہ، جلد 2، حدیث 1199', art3d: 'p029-017',
  },
];

export const BATCH4: Stop[] = [
  {
    id: 'homelife',
    title: l('گھر والوں کے ساتھ', 'With the family', 'مع الأسرة'),
    time: l('گھر میں', 'At home', 'في البيت'),
    emoji: '👨‍👩‍👧',
    sky: ['#ffecd2', '#fcb69f'],
    habit: l('گھر کے کام میں ہاتھ بٹایا', 'helped with the housework', 'ساعدتُ في أعمال البيت'),
    cards: [
      {
        text: l('گھر کے کام کاج کرنا اور گھر والوں کی مدد کرنا سنت ہے؛ حضور ﷺ بھی گھر کے کاموں میں ہاتھ بٹاتے تھے۔', 'Doing housework and helping the family is Sunnah; the Prophet ﷺ also helped with the housework.', 'المساعدة في أعمال البيت سنة؛ وكان النبي ﷺ في مهنة أهله.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5363', art3d: 'p092-052',
      },
      {
        text: l('حضور ﷺ نے فرمایا: اللہ کا حکم ادا کرنے کی نیت سے گھر والوں پر خرچ کرنا صدقہ ہے؛ اور خرچ کی ابتدا اپنے گھر والوں سے کرو۔ سب سے زیادہ ثواب اُس دینار کا ہے جو گھر والوں پر خرچ کیا جائے۔', 'The Prophet ﷺ said: spending on one’s family, intending to obey Allah, is charity; begin your spending with your family. The greatest reward is for the coin spent on one’s family.', 'قال النبي ﷺ: نفقة الرجل على أهله يحتسبها صدقة، وابدأ بمن تعول، وأعظمها أجرًا الذي أنفقته على أهلك.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5351، 5356 — صحیح مسلم، حدیث 2358', img: 'family_spend',
      },
      {
        text: l('حضور ﷺ نے فرمایا: بیواؤں اور مسکینوں پر خرچ کرنے والا اللہ کی راہ میں جہاد کرنے والے کے برابر ہے، یا رات بھر عبادت اور دن کو روزہ رکھنے والے کے برابر۔', 'The Prophet ﷺ said: whoever spends on widows and the poor is like one who strives in Allah’s path, or one who prays all night and fasts all day.', 'قال النبي ﷺ: الساعي على الأرملة والمسكين كالمجاهد في سبيل الله، أو كالذي يقوم الليل ويصوم النهار.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5353', icon: '🤲',
      },
      {
        text: l('سب ملنے والوں کے ساتھ خوش دلی اور نرمی سے پیش آنا سنت ہے۔ حضور ﷺ نے فرمایا: ایمان میں کامل وہ ہے جس کے اخلاق سب سے اچھے ہوں اور جو اپنے گھر والوں کے ساتھ سب سے زیادہ نرم ہو۔', 'Being cheerful and gentle with everyone is Sunnah. The Prophet ﷺ said the most complete in faith is the one with the best character and the gentlest to his family.', 'لقاء الناس ببشاشة ولين سنة؛ وقال النبي ﷺ: أكمل المؤمنين إيمانًا أحسنهم خلقًا وألطفهم بأهله.'),
        ref: 'جامع ترمذی، جلد 1، حدیث 2037 — سنن ترمذی، حدیث 2612', img: 'family_gentle',
      },
      {
        text: l('گھر کی چیزوں کی حفاظت کریں؛ حضور ﷺ نے فرمایا کہ عورت اپنے شوہر کے مال کی محافظ ہے۔ گھر کی چیزیں ضائع نہ کریں۔', 'Look after the things at home; the Prophet ﷺ said the wife is a guardian of her husband’s property. Don’t waste household things.', 'حافظ على أشياء البيت؛ قال النبي ﷺ: المرأة راعية في بيت زوجها. ولا تُضيّع متاع البيت.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 5365', icon: '🏠',
      },
      {
        text: l('والدین بچپن میں اپنے بچوں کو شہزادوں کی طرح رکھتے ہیں؛ جب وہ بوڑھے ہوں تو اولاد کا فرض ہے کہ انہیں گھر کا بادشاہ اور ملکہ بنا کر رکھے۔', 'Parents treat their children like princes and princesses when they are small; when parents grow old, it is the children’s duty to treat them as the king and queen of the house.', 'يعامل الوالدان أولادهما في الصغر كالأمراء، فإذا كبرا وجب على الأولاد أن يجعلوهما ملكَي البيت.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، متفرق سنتیں اور آداب', img: 'parents_old',
      },
      {
        text: l('حضور ﷺ نے اپنے والدین کے دوستوں اور رشتہ داروں کے ساتھ نیکی کا حکم دیا: سب سے بڑی نیکی یہ ہے کہ اولاد اپنے والد کے دوستوں کے ساتھ احسان کرے۔', 'The Prophet ﷺ told us to be good to our parents’ friends and relatives: the finest goodness is for a child to be kind to his father’s friends.', 'أمر النبي ﷺ بالإحسان إلى أصدقاء الوالدين وأقاربهما: إن أبرّ البرّ أن يصل الولد أهل ودّ أبيه.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 6460', img: 'parents_friends',
      },
      {
        text: l('باپ کا اپنے بچوں سے پیار کرنا، شفقت سے پیش آنا اور انہیں بوسہ دینا سنت ہے۔', 'A father loving his children, being tender with them and kissing them is Sunnah.', 'من السنة أن يحب الأب أولاده ويرحمهم ويقبّلهم.'),
        ref: 'صحیح بخاری، جلد 7، باب رحمۃ الولد', icon: '🤗',
      },
      {
        text: l('حضور ﷺ نے فرمایا: جس نے اپنی بیٹیوں کے ساتھ اچھا سلوک کیا، وہ اس کے لیے جہنم سے بچاؤ (پردہ) بن جائیں گی۔', 'The Prophet ﷺ said: whoever is good to his daughters, they will be a shield for him from the Fire.', 'قال النبي ﷺ: من أحسن إلى بناته كنّ له سترًا من النار.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 6636، 6637', icon: '👧',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('اچھا جواب چنیں', 'Choose the good answer', 'اختر الجواب الحسن'),
      questions: [
        { q: l('امی گھر کا کام کر رہی ہیں؟', 'Mum is doing housework?', 'أمي تعمل في البيت؟'), options: [{ label: l('ہاتھ بٹائیں', 'Help her', 'أساعدها'), emoji: '🧹', correct: true }, { label: l('کھیلتے رہیں', 'Keep playing', 'أواصل اللعب'), emoji: '🎮' }], why: l('حضور ﷺ گھر کے کاموں میں ہاتھ بٹاتے تھے۔', 'The Prophet ﷺ helped with the housework.', 'كان النبي ﷺ في مهنة أهله.') },
        { q: l('دادا دادی بوڑھے ہیں؟', 'Grandparents are old?', 'الجدّان كبيران؟'), options: [{ label: l('ان کی عزت اور خدمت', 'Respect and serve them', 'أكرمهما وأخدمهما'), emoji: '👑', correct: true }, { label: l('ان کی بات نہ سنیں', 'Ignore them', 'أتجاهلهما'), emoji: '🙉' }], why: l('بوڑھے والدین کو گھر کا بادشاہ اور ملکہ بنا کر رکھیں۔', 'Treat elderly parents as the king and queen of the house.', 'اجعل الوالدين الكبيرين ملكَي البيت.') },
        { q: l('ابو کے دوست آئے؟', 'Dad’s friend visits?', 'جاء صديق أبي؟'), options: [{ label: l('عزت سے ملیں', 'Greet him respectfully', 'أستقبله بإكرام'), emoji: '🤝', correct: true }, { label: l('پروا نہ کریں', 'Don’t bother', 'لا أهتم'), emoji: '🤷' }], why: l('والد کے دوستوں سے احسان سب سے بڑی نیکی ہے۔', 'Kindness to father’s friends is the finest goodness.', 'صلة أهل ودّ الأب من أبرّ البرّ.') },
      ],
    },
  },
  {
    id: 'kindness',
    title: l('سب کے ساتھ بھلائی', 'Kindness to all', 'الإحسان إلى الجميع'),
    time: l('دن بھر', 'All day', 'طوال اليوم'),
    emoji: '🌱',
    sky: ['#d4fc79', '#a8e063'],
    habit: l('کسی کے ساتھ (انسان یا جانور) بھلائی کی', 'did a kindness to someone (person or animal)', 'أحسنتُ إلى أحد (إنسان أو حيوان)'),
    cards: [
      {
        text: l('حضور ﷺ نے درخت لگانے کا حکم دیا اور فرمایا کہ یہ صدقہ جاریہ ہے۔ ہم میں سے ہر ایک کو زندگی میں کم از کم ایک درخت ضرور لگانا چاہیے۔', 'The Prophet ﷺ encouraged planting trees and said it is an ongoing charity (sadaqah jariyah). Each of us should plant at least one tree in our life.', 'حثّ النبي ﷺ على غرس الشجر وأنه صدقة جارية؛ فليغرس كلٌّ منا شجرة واحدة على الأقل.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6012', art3d: 'p097-054',
      },
      {
        text: l('جانوروں کے ساتھ رحم دلی سے پیش آنا سنت ہے۔ ہر جاندار چیز کے ساتھ بھلائی کرنے میں اجر و ثواب ہے۔', 'Being merciful to animals is Sunnah. There is reward in kindness to every living thing.', 'الرحمة بالحيوان سنة، وفي كل كبد رطبة أجر.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6009 — صحیح بخاری، جلد 3، حدیث 2466', img: 'animals_kid',
      },
      {
        text: l('جانور کو اچھا اور تازہ چارہ دیں؛ یہ بھی سنت ہے۔', 'Give animals good, fresh food; this too is Sunnah.', 'أطعم الحيوان علفًا طيبًا طازجًا؛ فهذا من السنة.'),
        ref: 'صحیح بخاری، جلد 3، حدیث 2466', img: 'animals_kind',
      },
      {
        text: l('یتیموں کا خیال رکھنا سنت ہے۔ بیمار کی عیادت کرنا بھی سنت ہے؛ حدیث کے مطابق بیمار کی عیادت کرنے والا ایسا ہے جیسے جنت کے پھل کھا رہا ہو۔', 'Caring for orphans is Sunnah. Visiting the sick is also Sunnah; a hadith says the visitor of the sick is like one picking the fruits of Paradise.', 'كفالة اليتيم سنة، وعيادة المريض سنة؛ وعائد المريض في خُرفة الجنة.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6005، 5649 — جامع ترمذی، جلد 2، حدیث 982، 955', icon: '🤒',
      },
      {
        text: l('راستے میں پڑی ہوئی رکاوٹ یا تکلیف دہ چیز کو ہٹا دینا بھی صدقہ ہے۔', 'Removing an obstacle or something harmful from the path is also charity.', 'إماطة الأذى عن الطريق صدقة.'),
        ref: 'صحیح بخاری، جلد 3، باب اماطۃ الاذی — صحیح مسلم، جلد 3، حدیث 6612، 6613', icon: '🪨',
      },
      {
        text: l('پڑوسیوں کا خیال رکھیں: حضور ﷺ نے فرمایا: جب سالن پکاؤ تو اس میں پانی زیادہ ڈال دو اور اپنے پڑوسی کو بھی دو۔', 'Take care of neighbours: the Prophet ﷺ said, when you cook a stew add more water and share it with your neighbour.', 'أحسن إلى جارك؛ قال النبي ﷺ: إذا طبخت مرقة فأكثر ماءها وتعاهد جيرانك.'),
        ref: 'صحیح مسلم، حدیث 2625', img: 'neighbours',
      },
      {
        text: l('سب سے افضل صدقہ کیا ہے؟ حضور ﷺ نے فرمایا: پانی پلانا۔', 'What is the best charity? The Prophet ﷺ said: giving water to drink.', 'أي الصدقة أفضل؟ قال النبي ﷺ: سقي الماء.'),
        ref: 'سنن ابوداؤد، حدیث 1679', img: 'water_charity',
      },
      {
        text: l('پانی کو ضائع ہونے سے بچانا سنت ہے۔ حضور ﷺ نے وضو میں بھی پانی کے اسراف سے منع فرمایا، چاہے تم بہتی نہر پر ہو۔ بچا ہوا پانی پودے میں ڈال دیں۔', 'Saving water is Sunnah. The Prophet ﷺ forbade wasting water even in wudu, even at a flowing river. Pour leftover water on a plant.', 'حفظ الماء سنة؛ نهى النبي ﷺ عن الإسراف ولو كنت على نهر جارٍ. صُبّ الماء الباقي في نبتة.'),
        ref: 'سنن ابن ماجہ، جلد 1، حدیث 460', img: 'water_save',
      },
      {
        text: l('حضور ﷺ نے فرمایا: نماز چھوٹی پڑھاؤ، لوگوں کے لیے آسانی پیدا کرو، انہیں تنگی میں نہ ڈالو اور دین سے نفرت نہ دلاؤ۔', 'The Prophet ﷺ said: make things easy for people, don’t make them hard, and don’t drive people away from the religion.', 'قال النبي ﷺ: يسّروا ولا تعسّروا، وبشّروا ولا تنفّروا.'),
        ref: 'صحیح بخاری، جلد 7، حدیث 6124', icon: '😊',
      },
      {
        text: l('وہ اللہ کا شکر ادا نہیں کرتا جو لوگوں کا شکریہ ادا نہیں کرتا۔', 'Whoever does not thank people does not thank Allah.', 'من لا يشكر الناس لا يشكر الله.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1384، 1385', icon: '🙏',
      },
      {
        text: l('حضور ﷺ نے دھوپ اور سائے کے بیچ (آدھا دھوپ میں آدھا سائے میں) بیٹھنے سے منع فرمایا۔', 'The Prophet ﷺ forbade sitting half in the sun and half in the shade.', 'نهى النبي ﷺ عن الجلوس بين الظل والشمس.'),
        ref: 'سنن ابن ماجہ، جلد 2، حدیث 1517', img: 'bench',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('بھلائی والا جواب چنیں', 'Choose the kind answer', 'اختر جواب الإحسان'),
      questions: [
        { q: l('راستے میں پتھر پڑا ہے؟', 'A stone is lying on the path?', 'حجر في الطريق؟'), options: [{ label: l('ہٹا دیں، یہ صدقہ ہے', 'Move it, it’s charity', 'أزيله، إنه صدقة'), emoji: '🪨', correct: true }, { label: l('چھوڑ دیں', 'Leave it', 'أتركه'), emoji: '🚶' }], why: l('راستے سے تکلیف دہ چیز ہٹانا صدقہ ہے۔', 'Removing harm from the path is charity.', 'إماطة الأذى عن الطريق صدقة.') },
        { q: l('بلی پیاسی ہے؟', 'A cat is thirsty?', 'قطة عطشى؟'), options: [{ label: l('پانی پلائیں', 'Give it water', 'أسقيها'), emoji: '🥣', correct: true }, { label: l('بھگا دیں', 'Chase it away', 'أطردها'), emoji: '👋' }], why: l('ہر جاندار کے ساتھ بھلائی میں ثواب ہے۔', 'There is reward in kindness to every living thing.', 'في كل كبد رطبة أجر.') },
        { q: l('دوست بیمار ہے؟', 'A friend is ill?', 'صديقك مريض؟'), options: [{ label: l('عیادت کریں', 'Visit him', 'أعوده'), emoji: '💐', correct: true }, { label: l('بھول جائیں', 'Forget about it', 'أنساه'), emoji: '🙈' }], why: l('بیمار کی عیادت سنت ہے۔', 'Visiting the sick is Sunnah.', 'عيادة المريض سنة.') },
        { q: l('سب سے افضل صدقہ؟', 'The best charity?', 'أفضل الصدقة؟'), options: [{ label: l('پانی پلانا', 'Giving water', 'سقي الماء'), emoji: '💧', correct: true }, { label: l('کچھ نہیں', 'Nothing', 'لا شيء'), emoji: '❔' }], why: l('حضور ﷺ نے فرمایا: پانی پلانا۔', 'The Prophet ﷺ said: giving water.', 'قال النبي ﷺ: سقي الماء.') },
        { q: l('کسی نے مدد کی؟', 'Someone helped you?', 'ساعدك أحد؟'), options: [{ label: l('شکریہ ادا کریں', 'Thank them', 'أشكره'), emoji: '🙏', correct: true }, { label: l('کچھ نہ کہیں', 'Say nothing', 'لا أقول شيئًا'), emoji: '🤐' }], why: l('جو لوگوں کا شکریہ ادا نہ کرے وہ اللہ کا شکر ادا نہیں کرتا۔', 'Whoever doesn’t thank people doesn’t thank Allah.', 'من لا يشكر الناس لا يشكر الله.') },
      ],
    },
  },
  {
    id: 'akhlaq',
    title: l('اچھے اخلاق اور ذکر', 'Good character and dhikr', 'حسن الخلق والذكر'),
    time: l('دن بھر', 'All day', 'طوال اليوم'),
    emoji: '💎',
    sky: ['#fbc2eb', '#fddb92'],
    habit: l('غصہ آیا تو صبر کیا / وعدہ پورا کیا', 'stayed calm when angry / kept a promise', 'صبرتُ عند الغضب / وفّيتُ بالوعد'),
    cards: [
      {
        text: l('اللہ تعالیٰ نے حضور ﷺ کی امتیازی شان اعلیٰ اخلاق کو قرار دیا: «اور یقیناً آپ اخلاق کے اعلیٰ درجے پر ہیں»۔ اس لیے حضور ﷺ کے امتیوں کو بھی اعلیٰ اخلاق کو اپنی پہچان بنانا چاہیے۔', 'Allah made noble character the distinguishing mark of the Prophet ﷺ: “And indeed you are of a great moral character.” So his followers should make good character their mark too.', 'جعل الله الخلق العظيم سمة نبيه ﷺ: «وإنك لعلى خلق عظيم»، فليجعل أتباعه حسن الخلق سمتهم.'),
        dua: 'وَاِنَّكَ لَعَلٰى خُلُقٍ عَظِيْمٍ',
        ref: 'القرآن، سورۃ القلم، آیت 4', img: 'akhlaq',
      },
      {
        text: l('خوش اخلاقی سنت ہے: مومن اچھے اخلاق سے دن کو روزہ رکھنے والے اور رات کو قیام کرنے والے کا درجہ پا لیتا ہے، اور قیامت کے دن میزان پر اچھے اخلاق سے بھاری کوئی چیز نہیں ہوگی۔', 'Good character is Sunnah: by it a believer reaches the rank of one who fasts by day and prays by night, and nothing will be heavier on the Scale on the Day of Judgement.', 'حسن الخلق سنة: يدرك به المؤمن درجة الصائم القائم، وما من شيء أثقل في الميزان من حسن الخلق.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1364، 1367، 1371', icon: '⚖️',
      },
      {
        text: l('غصے سے بچیں: حضور ﷺ نے فرمایا: غصہ شیطان کی طرف سے ہے۔ جب غصہ آئے اور کھڑے ہوں تو بیٹھ جائیں، پھر بھی ختم نہ ہو تو لیٹ جائیں۔ آپ ﷺ نے غصہ ختم کرنے کے لیے وضو کا حکم بھی دیا۔', 'Avoid anger: the Prophet ﷺ said anger is from Shaytan. If you are standing, sit down; if it still doesn’t go, lie down. He ﷺ also told us to make wudu to cool anger.', 'اجتنب الغضب؛ قال النبي ﷺ: الغضب من الشيطان، فإذا غضب أحدكم وهو قائم فليجلس، فإن ذهب وإلا فليضطجع، وأمر بالوضوء.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1355، 1357', icon: '😤',
      },
      {
        text: l('معاف کرنا سنت ہے۔ حضور ﷺ نے فتح مکہ کے موقع پر اپنے جانی دشمنوں کو بھی معاف فرما دیا۔ ایک صحابی نے پوچھا: خادم کو کتنا معاف کریں؟ فرمایا: ہر روز ستر بار۔', 'Forgiving is Sunnah. At the conquest of Makkah the Prophet ﷺ forgave even his bitter enemies. Asked how often to forgive a servant, he said: seventy times a day.', 'العفو سنة؛ عفا النبي ﷺ يوم فتح مكة عن أعدائه، وسُئل كم نعفو عن الخادم؟ قال: كل يوم سبعين مرة.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 1360 — سنن ابی داؤد، حدیث 5166', img: 'forgive_servants',
      },
      {
        text: l('وعدہ پورا کرنا سنت ہے۔ صحبت کا حق ادا کرنا ایمان کی نشانی ہے: حضور ﷺ حضرت خدیجہؓ کے انتقال کے بعد بھی ان کی سہیلیوں کا خیال رکھتے اور تحفے بھیجتے تھے۔', 'Keeping promises is Sunnah. Being loyal is a sign of faith: after Khadijah (may Allah be pleased with her) passed away, the Prophet ﷺ still looked after her friends and sent them gifts.', 'الوفاء بالوعد سنة، وحفظ العهد من الإيمان؛ كان النبي ﷺ بعد وفاة خديجة رضي الله عنها يُكرم صديقاتها ويهدي إليهن.'),
        ref: 'سنن ابوداؤد، جلد 3، حدیث 1561 — صحیح بخاری، جلد 7، حدیث 6004', icon: '🤝',
      },
      {
        text: l('مشورہ کرنا سنت ہے؛ کوئی بھی معاملہ ہو تو والدین یا کسی سمجھ دار سے مشورہ کر لیں۔ حضور ﷺ ہر اہم کام سے پہلے استخارہ کرنے کی تلقین فرماتے۔', 'Taking advice is Sunnah; in any matter, consult your parents or someone wise. The Prophet ﷺ taught istikharah before every important decision.', 'المشورة سنة؛ استشر والديك أو العاقل. وكان النبي ﷺ يعلّم الاستخارة قبل كل أمر مهم.'),
        ref: 'جامع ترمذی، جلد 1، حدیث 1769 — صحیح بخاری، جلد 2، حدیث 1162', icon: '💬',
      },
      {
        text: l('سچی تجارت: چیز کا عیب بتا کر بیچیں (حضور ﷺ نے گیلے اناج کو نیچے چھپانے والے سے فرمایا: جو دھوکہ دے وہ ہم میں سے نہیں)۔ اور تول جھکتا تولیں۔', 'Honest trade: tell the fault of what you sell (the Prophet ﷺ told a man hiding wet grain underneath: whoever cheats is not of us). And weigh generously.', 'التجارة الصادقة: بيّن عيب السلعة (قال النبي ﷺ لمن أخفى الطعام المبلول: من غشّ فليس منا)، وزِن وأرجِح.'),
        ref: 'صحیح مسلم، حدیث 295 — سنن ترمذی، حدیث 1305', img: 'sell_honest',
      },
      {
        text: l('حضور ﷺ نے فرمایا: طاقتور مومن اللہ کے نزدیک کمزور مومن سے بہتر اور زیادہ محبوب ہے۔ اسلام کی خدمت کی نیت سے صحت مند رہنا اور ورزش کرنا ثواب کا باعث بن سکتا ہے۔', 'The Prophet ﷺ said: the strong believer is better and more beloved to Allah than the weak believer. Staying healthy and exercising with the intention of serving Islam can bring reward.', 'قال النبي ﷺ: المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف؛ والرياضة بنية خدمة الإسلام مأجورة.'),
        ref: 'صحیح مسلم، جلد 3، حدیث 6716', img: 'exercise',
      },
      {
        text: l('سوچ اور الفاظ بدلیں: «کیمرہ دیکھ رہا ہے» کی جگہ «اللہ دیکھ رہا ہے»؛ «پیسے سے سب کچھ» کی جگہ «اللہ کے چاہنے سے سب کچھ»۔', 'Change your thinking and words: instead of “the camera is watching”, say “Allah is watching”; instead of “money does everything”, say “everything happens by Allah’s will”.', 'غيّر فكرك وكلامك: بدل «الكاميرا تراني» قل «الله يراني»، وبدل «المال يفعل كل شيء» قل «كل شيء بمشيئة الله».'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، متفرق سنتیں اور آداب', img: 'mindset',
      },
      {
        text: l('حضرت جابرؓ نے فرمایا: جب ہم اونچی جگہ پر چڑھتے تو «اللہ اکبر» کہتے اور جب نیچے اُترتے تو «سبحان اللہ» کہتے۔', 'Jabir (may Allah be pleased with him) said: when we went up we said “Allahu akbar”, and when we came down we said “SubhanAllah”.', 'قال جابر رضي الله عنه: كنا إذا صعدنا كبّرنا، وإذا نزلنا سبّحنا.'),
        ref: 'صحیح بخاری، جلد 4، حدیث 2993، 2994', img: 'stairs',
      },
      {
        text: l('سواری پر بیٹھنے کی دعا:', 'The dua for riding a vehicle:', 'دعاء الركوب:'),
        dua: 'سُبْحٰنَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهٗ مُقْرِنِيْنَ وَاِنَّآ اِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ',
        meaning: l('پاک ہے وہ ذات جس نے اسے ہمارے تابع کر دیا، ورنہ ہم اسے قابو میں کرنے والے نہیں تھے، اور بے شک ہم اپنے رب کی طرف لوٹنے والے ہیں۔', 'Glory be to the One who made this subservient to us, for we could not have done it ourselves, and to our Lord we will surely return.', ''),
        ref: 'سنن ابوداؤد، جلد 2، حدیث 830', img: 'ride_dua',
      },
      {
        text: l('جنت کے خزانوں میں سے ایک خزانہ:', 'A treasure from the treasures of Paradise:', 'كنز من كنوز الجنة:'),
        dua: 'لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ',
        meaning: l('اللہ کی توفیق کے بغیر نہ گناہ سے بچنے کی طاقت ہے نہ نیکی کرنے کی قوت۔', 'There is no power to avoid sin nor strength to do good except with Allah.', ''),
        ref: 'صحیح بخاری، جلد 7، حدیث 6409', img: 'lahawla',
      },
      {
        text: l('زبان پر ہلکے، میزان پر بھاری، اور اللہ کو بہت محبوب کلمے:', 'Two phrases light on the tongue, heavy on the Scale, and beloved to Allah:', 'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن:'),
        dua: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهٖ، سُبْحَانَ اللّٰهِ الْعَظِيْمِ',
        meaning: l('پاک ہے اللہ اپنی تعریفوں کے ساتھ، پاک ہے اللہ بہت عظمت والا۔', 'Glory be to Allah and praise Him; glory be to Allah, the Most Great.', ''),
        ref: 'صحیح بخاری، جلد 8، حدیث 6682', img: 'scale',
      },
      {
        text: l('حضور ﷺ نے لکیروں کے ذریعے سمجھایا: بیچ کا آدمی ہے، چاروں طرف کا چوکور اس کی موت ہے جو اسے گھیرے ہوئے ہے، باہر نکلی لکیر اس کی امید ہے، اور چھوٹی لکیریں دنیا کی مشکلات ہیں۔ امید پوری ہونے سے پہلے موت آ جاتی ہے، اس لیے نیکی میں دیر نہ کریں۔', 'The Prophet ﷺ explained with lines: the man is in the middle, the square around him is his death, the line going out is his hope, and the small lines are life’s troubles. Death comes before hopes are complete, so don’t delay good deeds.', 'خطّ النبي ﷺ خطًّا مربعًا: الإنسان في الوسط، والمربع أجله المحيط به، والخط الخارج أمله، والخطوط الصغار الأعراض؛ فلا تؤخّر العمل الصالح.'),
        ref: 'صحیح بخاری، جلد 6، حدیث 6417، 6418', img: 'lines',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('اچھے اخلاق والا جواب چنیں', 'Choose the good-character answer', 'اختر جواب حسن الخلق'),
      questions: [
        { q: l('غصہ آ گیا اور آپ کھڑے ہیں؟', 'You’re angry and standing?', 'غضبتَ وأنت قائم؟'), options: [{ label: l('بیٹھ جائیں، وضو کریں', 'Sit down, make wudu', 'أجلس وأتوضأ'), emoji: '🧘', correct: true }, { label: l('چیخیں', 'Shout', 'أصرخ'), emoji: '📢' }], why: l('غصے میں بیٹھ جائیں اور وضو کریں۔', 'When angry, sit down and make wudu.', 'إذا غضبت فاجلس وتوضأ.') },
        { q: l('سیڑھی چڑھتے وقت کیا کہیں؟', 'What do you say going up stairs?', 'ماذا تقول عند الصعود؟'), options: [{ label: l('اللہ اکبر', 'Allahu akbar', 'الله أكبر'), emoji: '⬆️', correct: true }, { label: l('سبحان اللہ', 'SubhanAllah', 'سبحان الله'), emoji: '⬇️' }], why: l('چڑھتے وقت اللہ اکبر، اُترتے وقت سبحان اللہ۔', 'Going up: Allahu akbar; coming down: SubhanAllah.', 'عند الصعود: الله أكبر، وعند النزول: سبحان الله.') },
        { q: l('دوست سے کھیلنے کا وعدہ کیا تھا؟', 'You promised to play with a friend?', 'وعدتَ صديقك باللعب؟'), options: [{ label: l('وعدہ پورا کریں', 'Keep the promise', 'أفي بالوعد'), emoji: '🤝', correct: true }, { label: l('بھول جائیں', 'Forget it', 'أنساه'), emoji: '🙈' }], why: l('وعدہ پورا کرنا سنت ہے۔', 'Keeping promises is Sunnah.', 'الوفاء بالوعد سنة.') },
        { q: l('جنت کا خزانہ کون سا کلمہ ہے؟', 'Which phrase is a treasure of Paradise?', 'أي كلمة كنز من كنوز الجنة؟'), options: [{ label: l('لا حول ولا قوۃ الا باللہ', 'La hawla wa la quwwata illa billah', 'لا حول ولا قوة إلا بالله'), emoji: '💎', correct: true }, { label: l('کوئی نہیں', 'None', 'لا شيء'), emoji: '❔' }], why: l('یہ جنت کے خزانوں میں سے ایک خزانہ ہے۔', 'It is one of the treasures of Paradise.', 'إنها كنز من كنوز الجنة.') },
      ],
    },
  },
  {
    id: 'quran',
    title: l('قرآن کے احکامات', 'Commands of the Qur’an', 'أوامر القرآن'),
    time: l('ہمیشہ', 'Always', 'دائمًا'),
    emoji: '📖',
    sky: ['#a1c4fd', '#c2e9fb'],
    habit: l('قرآن کا ایک حکم یاد کر کے اس پر عمل کیا', 'remembered one Qur’an command and acted on it', 'حفظتُ أمرًا من القرآن وعملتُ به'),
    cards: [
      {
        text: l('صدقہ کر کے احسان جتانا اسے ضائع کر دیتا ہے: «اے ایمان والو! اپنے صدقات کو احسان جتا کر اور اذیت دے کر ضائع نہ کرو»۔', 'Reminding people of your charity ruins it: “O you who believe, do not ruin your charity by reminders and hurt.”', 'المنّ يُبطل الصدقة: «يا أيها الذين آمنوا لا تبطلوا صدقاتكم بالمنّ والأذى».'),
        dua: YA + ' لَا تُبْطِلُوْا صَدَقٰتِكُمْ بِالْمَنِّ وَالْاَذٰى',
        ref: 'سورۃ البقرہ، آیت 264', img: 'q_charity',
      },
      {
        text: l('جب کوئی مجلس میں آئے تو اس کے لیے جگہ بنائیں: «اے ایمان والو! جب تم سے کہا جائے کہ مجلسوں میں کھل کر بیٹھو تو جگہ کھلی کر دو»۔', 'When someone comes to a gathering, make room: “O you who believe, when you are told to make room in gatherings, make room.”', 'إذا جاء أحد إلى المجلس فافسح له: «يا أيها الذين آمنوا إذا قيل لكم تفسّحوا في المجالس فافسحوا».'),
        dua: YA + 'ٓا اِذَا قِيْلَ لَكُمْ تَفَسَّحُوْا فِي الْمَجٰلِسِ فَافْسَحُوْا',
        ref: 'سورۃ المجادلہ، آیت 11', img: 'q_room',
      },
      {
        text: l('شیطان کی پیروی سے بچیں: «اے ایمان والو! شیطان کے قدموں کے پیچھے مت چلو»۔', 'Don’t follow Shaytan: “O you who believe, do not follow the footsteps of Shaytan.”', 'لا تتبع الشيطان: «يا أيها الذين آمنوا لا تتبعوا خطوات الشيطان».'),
        dua: YA + ' لَا تَتَّبِعُوْا خُطُوٰتِ الشَّيْطٰنِ',
        ref: 'سورۃ النور، آیت 21', img: 'q_shaitan',
      },
      {
        text: l('ہر وقت اللہ کے ذکر سے اپنی زبان کو تر رکھیں: «اے ایمان والو! اللہ کو بہت زیادہ یاد کیا کرو»۔', 'Keep your tongue moist with Allah’s remembrance: “O you who believe, remember Allah with much remembrance.”', 'اجعل لسانك رطبًا بذكر الله: «يا أيها الذين آمنوا اذكروا الله ذكرًا كثيرًا».'),
        dua: YA + ' اذْكُرُوا اللّٰهَ ذِكْرًا كَثِيْرًا',
        ref: 'سورۃ الاحزاب، آیت 41', img: 'q_dhikr',
      },
      {
        text: l('کسی بھی سنی سنائی خبر پر تصدیق کیے بغیر یقین نہ کریں: «اے ایمان والو! اگر تمہارے پاس کوئی فاسق خبر لے کر آئے تو اچھی طرح تحقیق کر لو»۔', 'Don’t believe news you hear without checking it: “O you who believe, if a wrongdoer brings you news, verify it.”', 'لا تصدّق الخبر قبل التثبت: «يا أيها الذين آمنوا إن جاءكم فاسق بنبأ فتبيّنوا».'),
        dua: YA + 'ٓا اِنْ جَآءَكُمْ فَاسِقٌۢ بِنَبَاٍ فَتَبَيَّنُوْٓا',
        ref: 'سورۃ الحجرات، آیت 6', img: 'q_news',
      },
      {
        text: l('کسی کے بارے میں بدگمانی سے بچیں: «اے ایمان والو! بہت بدگمانیوں سے بچو، یقیناً بعض بدگمانیاں گناہ ہیں»۔', 'Avoid suspicion about others: “O you who believe, avoid much suspicion; indeed some suspicion is sin.”', 'اجتنب سوء الظن: «يا أيها الذين آمنوا اجتنبوا كثيرًا من الظن إن بعض الظن إثم».'),
        dua: YA + ' اجْتَنِبُوْا كَثِيْرًا مِّنَ الظَّنِّ اِنَّ بَعْضَ الظَّنِّ اِثْمٌ',
        ref: 'سورۃ الحجرات، آیت 12', img: 'q_suspicion',
      },
      {
        text: l('اپنی اور اپنے گھر والوں کی فکر کرنا لازم ہے: «اے ایمان والو! اپنے آپ کو اور اپنے گھر والوں کو آگ سے بچاؤ»۔', 'We must care for ourselves and our families: “O you who believe, protect yourselves and your families from the Fire.”', 'احرص على نفسك وأهلك: «يا أيها الذين آمنوا قوا أنفسكم وأهليكم نارًا».'),
        dua: YA + ' قُوْٓا اَنْفُسَكُمْ وَاَهْلِيْكُمْ نَارًا',
        ref: 'سورۃ التحریم، آیت 6', img: 'q_family',
      },
      {
        text: l('«اے ایمان والو! تم پر اپنی فکر کرنا لازم ہے»؛ بُرے کام سے انکار کریں چاہے دوسرے کر رہے ہوں۔', '“O you who believe, you are responsible for yourselves”; say no to wrong even if others do it.', '«يا أيها الذين آمنوا عليكم أنفسكم»؛ ارفض المنكر وإن فعله غيرك.'),
        dua: YA + ' عَلَيْكُمْ اَنْفُسَكُمْ',
        ref: 'سورۃ المائدہ، آیت 105', img: 'q_self',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('قرآن کا حکم کیا ہے؟', 'What does the Qur’an command?', 'ماذا يأمر القرآن؟'),
      questions: [
        { q: l('کسی کے بارے میں بُری بات سنی؟', 'You heard something bad about someone?', 'سمعتَ كلامًا سيئًا عن أحد؟'), options: [{ label: l('پہلے تحقیق کریں', 'Check first', 'أتثبّت أولًا'), emoji: '🔍', correct: true }, { label: l('فوراً آگے بتا دیں', 'Spread it at once', 'أنشره فورًا'), emoji: '📣' }], why: l('سورۃ الحجرات: خبر کی تحقیق کر لو۔', 'Al-Hujurat: verify the news.', 'الحجرات: فتبيّنوا.') },
        { q: l('مجلس میں کوئی نیا آیا؟', 'Someone new joins the gathering?', 'جاء أحد إلى المجلس؟'), options: [{ label: l('جگہ بنائیں', 'Make room', 'أفسح له'), emoji: '↔️', correct: true }, { label: l('پھیل کر بیٹھے رہیں', 'Keep spreading out', 'أبقى متمددًا'), emoji: '🛋️' }], why: l('سورۃ المجادلہ: جگہ کھلی کر دو۔', 'Al-Mujadilah: make room.', 'المجادلة: فافسحوا.') },
        { q: l('کسی کو تحفہ دیا؟', 'You gave someone a gift?', 'أهديتَ أحدًا؟'), options: [{ label: l('احسان نہ جتائیں', 'Don’t remind them', 'لا أمنّ عليه'), emoji: '🎁', correct: true }, { label: l('بار بار یاد دلائیں', 'Keep reminding them', 'أذكّره دائمًا'), emoji: '🔁' }], why: l('احسان جتانا صدقہ ضائع کر دیتا ہے۔', 'Reminders ruin charity.', 'المنّ يبطل الصدقة.') },
      ],
    },
  },
];
