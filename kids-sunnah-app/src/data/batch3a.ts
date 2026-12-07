// Batch 3a: the masjid. Book chapters 13 (going to and leaving the masjid),
// 14 (adhan and iqamah) and 15 (Friday).

import { l } from '../i18n';
import type { Stop } from './stops';

const DUROOD_START = 'بِسْمِ اللّٰهِ وَالصَّلٰوةُ وَالسَّلَامُ عَلٰى رَسُوْلِ اللّٰهِ';

export const BATCH3A: Stop[] = [
  {
    id: 'masjid',
    title: l('مسجد جانا', 'Going to the masjid', 'الذهاب إلى المسجد'),
    time: l('نماز کے وقت', 'At prayer time', 'وقت الصلاة'),
    emoji: '🕌',
    sky: ['#96fbc4', '#f9f586'],
    habit: l('مسجد میں دایاں پاؤں اور دعا کے ساتھ داخل ہوا', 'entered the masjid with my right foot and the dua', 'دخلتُ المسجد باليمنى والدعاء'),
    cards: [
      {
        text: l('نماز کے لیے مسجد جانے میں جلدی کرنا سنت ہے، یعنی اذان سے پہلے یا اذان کے فوراً بعد مسجد جانا۔', 'Hurrying to the masjid for prayer is Sunnah: go before the adhan or straight after it.', 'المبادرة إلى المسجد للصلاة سنة، أي قبل الأذان أو بعده مباشرة.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 615', icon: '⏰',
      },
      {
        text: l('حضور ﷺ نے فرمایا: اگر لوگوں کو معلوم ہو جائے کہ اذان اور پہلی صف کا کتنا ثواب ہے تو قرعہ ڈالیں؛ اور عشاء اور فجر کا ثواب معلوم ہو جائے تو گھٹنوں کے بل گھسٹ کر بھی آئیں۔', 'The Prophet ﷺ said: if people knew the reward of the adhan and the first row, they would draw lots for it; and if they knew the reward of ‘Isha and Fajr, they would come even crawling.', 'قال النبي ﷺ: لو يعلم الناس ما في النداء والصف الأول لاستهموا عليه، ولو يعلمون ما في العتمة والصبح لأتوهما ولو حبوًا.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 615', icon: '🌟',
      },
      {
        text: l('مسجد کی طرف سکون اور وقار سے جائیں، دوڑ کر نہیں۔ جماعت کا جتنا حصہ ملے پڑھ لیں اور جو رہ جائے بعد میں پورا کر لیں۔', 'Walk to the masjid calmly and with dignity, not running. Pray whatever part of the congregation you catch, and complete the rest afterwards.', 'امشِ إلى المسجد بسكينة ووقار ولا تُسرع؛ فما أدركتَ فصلِّ وما فاتك فأتمّ.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 635، 636 — صحیح مسلم، جلد 1، حدیث 60، 61، 62', icon: '🚶',
      },
      {
        text: l('مسجد کے لیے پیدل جانا افضل ہے۔', 'Walking to the masjid is better.', 'المشي إلى المسجد أفضل.'),
        ref: 'صحیح مسلم، جلد 1، حدیث 1504، 1511 — سنن نسائی، جلد 1، حدیث 1387', icon: '👣',
      },
      {
        text: l('مسجد میں داخل ہوتے وقت دایاں پاؤں پہلے رکھیں، حضور ﷺ پر درود پڑھیں، پھر یہ دعا پڑھیں:', 'When entering the masjid, step in with your right foot, send blessings on the Prophet ﷺ, then say:', 'عند دخول المسجد قدّم رجلك اليمنى، وصلِّ على النبي ﷺ، ثم قل:'),
        dua: DUROOD_START + '، اَللّٰهُمَّ افْتَحْ لِيْ اَبْوَابَ رَحْمَتِكَ',
        meaning: l('اللہ کے نام سے شروع کرتا ہوں، اور درود و سلام ہو اللہ کے رسول ﷺ پر۔ اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔', 'In the name of Allah, and blessings and peace be on the Messenger of Allah ﷺ. O Allah, open for me the doors of Your mercy.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 426 — صحیح مسلم، جلد 1، حدیث 1649 — سنن ابوداؤد، جلد 1، حدیث 462', img: 'masjid_enter',
      },
      {
        text: l('مسجد میں داخل ہو کر نفلی اعتکاف کی نیت بھی کر لیں:', 'On entering the masjid, also make the intention of voluntary i‘tikaf:', 'وانوِ الاعتكاف النفل عند دخول المسجد:'),
        dua: 'نَوَيْتُ سُنَّةَ الْاِعْتِكَافِ',
        meaning: l('میں سنت اعتکاف کی نیت کرتا ہوں۔', 'I intend the Sunnah i‘tikaf.', ''),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، مسجد آنے اور جانے کی سنتیں', icon: '🤲',
      },
      {
        text: l('پہلی صف میں جگہ کی کوشش کریں، لیکن لوگوں کی گردنیں پھلانگ کر آگے جانا منع ہے؛ جہاں جگہ ملے وہاں بیٹھ جائیں۔', 'Try for a place in the first row, but stepping over people to get ahead is forbidden; sit wherever there is space.', 'احرص على الصف الأول، ولكن لا تتخطَّ رقاب الناس؛ اجلس حيث تجد مكانًا.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 615', img: 'rows_wrong',
      },
      {
        text: l('مسجد میں بیٹھنے سے پہلے دو رکعت تحیۃ المسجد پڑھنا افضل ہے (جب فرض نماز کی جماعت نہ ہو رہی ہو اور وقت ہو)۔', 'Before sitting in the masjid, it is best to pray two rak‘ahs of tahiyyat al-masjid (when the obligatory prayer isn’t starting and there is time).', 'يُستحب صلاة ركعتي تحية المسجد قبل الجلوس (إذا لم تُقم الفريضة وكان في الوقت سعة).'),
        ref: 'صحیح بخاری، جلد 1، حدیث 444 — صحیح مسلم، جلد 1، حدیث 1651', icon: '🧎',
      },
      {
        text: l('نماز میں جوتے نہ اپنی دائیں جانب رکھیں نہ بائیں جانب (کسی دوسرے کے دائیں ہو گی)؛ دونوں پاؤں کے درمیان رکھیں۔ جوتے بائیں ہاتھ سے اُٹھائیں اور جوتوں کی مخصوص جگہ پر رکھیں۔', 'During prayer, don’t put your shoes on your right or your left (it is someone else’s right); put them between your feet. Carry shoes in your left hand and keep them in the shoe racks.', 'لا تضع نعليك عن يمينك ولا عن يسارك (فهو يمين غيرك) بل بين قدميك، واحملهما باليسرى وضعهما في مكانهما.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 649', img: 'masjid_shoes',
      },
      {
        text: l('مسجد سے باہر نکلتے وقت پہلے بایاں پاؤں باہر نکالیں، درود پڑھیں، پھر یہ دعا پڑھیں:', 'When leaving the masjid, step out with your left foot, send blessings, then say:', 'عند الخروج من المسجد قدّم رجلك اليسرى، وصلِّ على النبي ﷺ، ثم قل:'),
        dua: DUROOD_START + '، اَللّٰهُمَّ اِنِّيْٓ اَسْاَلُكَ مِنْ فَضْلِكَ',
        meaning: l('اللہ کے نام سے، اور درود و سلام ہو اللہ کے رسول ﷺ پر۔ اے اللہ! میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔', 'In the name of Allah, and blessings and peace be on the Messenger of Allah ﷺ. O Allah, I ask You of Your bounty.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 426 — صحیح مسلم، جلد 1، حدیث 1649', img: 'masjid_exit',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('مسجد کی سنتیں ترتیب سے', 'Masjid Sunnahs, in order', 'سنن المسجد بالترتيب'),
      steps: [
        { label: l('سکون سے چلنا', 'Walk calmly', 'المشي بسكينة'), icon: '🚶' },
        { label: l('دایاں پاؤں اور دعا', 'Right foot and dua', 'اليمنى والدعاء'), img: 'masjid_enter' },
        { label: l('جہاں جگہ ملے بیٹھیں', 'Sit where there’s space', 'الجلوس حيث تجد مكانًا'), img: 'rows_wrong' },
        { label: l('تحیۃ المسجد', 'Tahiyyat al-masjid', 'تحية المسجد'), icon: '🧎' },
        { label: l('بایاں پاؤں اور دعا', 'Left foot out and dua', 'اليسرى والدعاء'), img: 'masjid_exit' },
      ],
    },
  },
  {
    id: 'adhan',
    title: l('اذان اور اقامت', 'Adhan and iqamah', 'الأذان والإقامة'),
    time: l('جب اذان ہو', 'When the adhan is called', 'عند الأذان'),
    emoji: '📢',
    sky: ['#d9afd9', '#97d9e1'],
    habit: l('اذان کا جواب دیا اور بعد کی دعا پڑھی', 'replied to the adhan and said the dua after it', 'أجبتُ الأذان وقرأتُ الدعاء بعده'),
    cards: [
      {
        text: l('اذان سن کر اذان کا جواب دینا سنت ہے: مؤذن جو کلمات کہے، وہی کلمات دہرائیں۔', 'Replying to the adhan is Sunnah: repeat the words the muezzin says.', 'إجابة المؤذن سنة: قل مثل ما يقول.'),
        dua: 'اَللّٰهُ اَكْبَرُ اَللّٰهُ اَكْبَرُ',
        meaning: l('اللہ سب سے بڑا ہے۔', 'Allah is the Greatest.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 611، 612، 613 — صحیح مسلم، جلد 1، حدیث 848', icon: '👂',
      },
      {
        text: l('لیکن جب مؤذن «حَیَّ عَلَی الصَّلٰوۃ» اور «حَیَّ عَلَی الْفَلَاح» کہے (آؤ نماز کی طرف، آؤ کامیابی کی طرف) تو یہ کہیں:', 'But when the muezzin says “Hayya ‘ala as-salah” and “Hayya ‘ala al-falah” (come to prayer, come to success), say:', 'فإذا قال: حيّ على الصلاة، حيّ على الفلاح، فقل:'),
        dua: 'لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ',
        meaning: l('اللہ کے سوا کسی کے پاس طاقت اور قوت نہیں۔', 'There is no power and no strength except with Allah.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 611 — صحیح مسلم، جلد 1، حدیث 848 — سنن ابوداؤد، جلد 1، حدیث 524', icon: '💪',
      },
      {
        text: l('فجر کی اذان میں «اَلصَّلٰوۃُ خَیْرٌ مِّنَ النَّوْمِ» (نماز نیند سے بہتر ہے) کا جواب یہ ہے:', 'In the Fajr adhan, the reply to “As-salatu khayrun min an-nawm” (prayer is better than sleep) is:', 'وفي أذان الفجر يُجاب «الصلاة خير من النوم» بقول:'),
        dua: 'صَدَقْتَ وَبَرَرْتَ',
        meaning: l('(تم نے) سچ کہا اور نیکی کی بات کہی۔', 'You have spoken the truth and done well.', ''),
        ref: 'مراقی مع الطحطاوی، باب الاذان، جلد 1 — احیاء العلوم، کتاب الصلوٰۃ', icon: '🌄',
      },
      {
        text: l('اقامت میں «قَدْ قَامَتِ الصَّلٰوۃ» (نماز کھڑی ہو گئی) کا جواب یہ ہے:', 'In the iqamah, the reply to “Qad qamat as-salah” (the prayer has begun) is:', 'وفي الإقامة يُجاب «قد قامت الصلاة» بقول:'),
        dua: 'اَقَامَهَا اللّٰهُ وَاَدَامَهَا',
        meaning: l('اللہ اس (نماز) کو قائم اور دائم رکھے۔', 'May Allah establish it and keep it forever.', ''),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 525', icon: '🧍',
      },
      {
        text: l('جن و انس میں سے جو بھی مؤذن کی اذان سنتے ہیں، وہ قیامت کے دن اُس کے حق میں گواہی دیں گے۔', 'Every jinn and human who hears the muezzin’s adhan will testify for him on the Day of Judgement.', 'لا يسمع مدى صوت المؤذن جنٌّ ولا إنس إلا شهد له يوم القيامة.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 609', icon: '🗣️',
      },
      {
        text: l('اذان کے بعد درود شریف پڑھیں اور وسیلہ کی دعا کریں۔ حضور ﷺ نے فرمایا: جو یہ دعا پڑھے گا وہ قیامت کے دن میری شفاعت کا مستحق ہوگا۔', 'After the adhan, send blessings on the Prophet ﷺ and ask for al-wasilah. He ﷺ said whoever says this dua will deserve his intercession on the Day of Judgement.', 'بعد الأذان صلِّ على النبي ﷺ واسأل له الوسيلة؛ قال ﷺ: من قالها حلّت له شفاعتي يوم القيامة.'),
        dua: 'اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّآمَّةِ وَالصَّلٰوةِ الْقَآئِمَةِ اٰتِ مُحَمَّدَنِ الْوَسِيْلَةَ وَالْفَضِيْلَةَ وَابْعَثْهُ مَقَامًا مَّحْمُوْدَنِ الَّذِيْ وَعَدْتَّهٗ',
        meaning: l('اے اللہ! اس کامل پکار اور قائم ہونے والی نماز کے رب! محمد ﷺ کو وسیلہ اور فضیلت عطا فرما، اور انہیں اس مقامِ محمود پر فائز فرما جس کا تو نے ان سے وعدہ کیا ہے۔', 'O Allah, Lord of this perfect call and the prayer about to begin, grant Muhammad ﷺ al-wasilah and excellence, and raise him to the praised station You promised him.', ''),
        ref: 'صحیح بخاری، جلد 1، حدیث 614 — صحیح مسلم، جلد 1، حدیث 847 — سنن ابوداؤد، جلد 1، حدیث 520، 526', icon: '🤲',
      },
      {
        text: l('وسیلہ جنت کا ایک اعلیٰ ترین مقام ہے۔ روزِ قیامت پوری کائنات میں سے صرف ہمارے پیارے نبی ﷺ وہاں جلوہ افروز ہوں گے اور ہماری شفاعت فرمائیں گے۔', 'Al-wasilah is the highest station in Paradise. On the Day of Judgement only our beloved Prophet ﷺ will be there, and he will intercede for us.', 'الوسيلة أعلى منزلة في الجنة، لا تكون إلا لنبينا ﷺ، وسيشفع لنا.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، اذان و اقامت کی سنتیں', icon: '🏞️',
      },
      {
        text: l('حضور ﷺ نے فرمایا: اذان اور اقامت کے درمیان دعا قبول ہوتی ہے، تو اس وقت دعا مانگا کرو۔', 'The Prophet ﷺ said: a dua between the adhan and the iqamah is accepted, so make dua then.', 'قال النبي ﷺ: الدعاء بين الأذان والإقامة لا يُرد، فادعوا.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 521 — صحیح ابن خزیمہ، جلد 1، حدیث 425، 426', icon: '💫',
      },
      {
        text: l('اذان کے بعد نماز پڑھے بغیر بلا ضرورت مسجد سے باہر نکلنا منع ہے۔', 'Leaving the masjid after the adhan without praying, when there is no need, is forbidden.', 'يُنهى عن الخروج من المسجد بعد الأذان قبل الصلاة بلا حاجة.'),
        ref: 'جامع ترمذی، جلد 1، حدیث 195 — سنن نسائی، جلد 1، حدیث 686', icon: '🚫',
      },
      {
        text: l('جو اذان دے، اقامت کہنے کا زیادہ حق دار وہی ہے۔ اگر امام مسجد میں نہ ہو تو اقامت کے بعد جب تک امام کو آتا نہ دیکھیں، نماز کے لیے کھڑے نہ ہوں۔', 'The one who gave the adhan has most right to give the iqamah. If the imam isn’t in the masjid, don’t stand for prayer after the iqamah until you see him coming.', 'من أذّن فهو أحق بالإقامة. وإذا لم يكن الإمام في المسجد فلا تقوموا بعد الإقامة حتى تروه.'),
        ref: 'جامع ترمذی، جلد 1، حدیث 190 — صحیح بخاری، جلد 1، حدیث 637', icon: '👳',
      },
      {
        text: l('امام کا نمازیوں کی طرف منہ کر کے تین دفعہ «صفیں سیدھی کرو» کہنا بھی سنت ہے۔', 'It is also Sunnah for the imam to face the people and say three times: “Straighten your rows.”', 'ومن السنة أن يلتفت الإمام إلى المصلين ويقول ثلاثًا: سوّوا صفوفكم.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 719 — سنن نسائی، جلد 1، حدیث 816', icon: '📏',
      },
    ],
    game: {
      type: 'quiz',
      prompt: l('مؤذن یہ کہے تو آپ کیا جواب دیں گے؟', 'When the muezzin says this, how do you reply?', 'إذا قال المؤذن هذا، فبماذا تجيب؟'),
      questions: [
        { q: l('«اللہ اکبر، اللہ اکبر»', '“Allahu akbar, Allahu akbar”', '«الله أكبر، الله أكبر»'), options: [{ label: l('اللہ اکبر، اللہ اکبر', 'Allahu akbar, Allahu akbar', 'الله أكبر، الله أكبر'), emoji: '🔁', correct: true }, { label: l('کچھ نہیں', 'Nothing', 'لا شيء'), emoji: '🤐' }], why: l('وہی کلمات دہرائیں۔', 'Repeat the same words.', 'قل مثل ما يقول.') },
        { q: l('«حَیَّ عَلَی الصَّلٰوۃ»', '“Hayya ‘ala as-salah”', '«حيّ على الصلاة»'), options: [{ label: l('حَیَّ عَلَی الصَّلٰوۃ', 'Hayya ‘ala as-salah', 'حيّ على الصلاة'), emoji: '🔁' }, { label: l('لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰہ', 'La hawla wa la quwwata illa billah', 'لا حول ولا قوة إلا بالله'), emoji: '💪', correct: true }], why: l('یہاں «لا حول ولا قوۃ الا باللہ» کہیں۔', 'Here say “La hawla wa la quwwata illa billah”.', 'هنا قل: لا حول ولا قوة إلا بالله.') },
        { q: l('فجر میں «اَلصَّلٰوۃُ خَیْرٌ مِّنَ النَّوْمِ»', 'At Fajr: “As-salatu khayrun min an-nawm”', 'في الفجر: «الصلاة خير من النوم»'), options: [{ label: l('صَدَقْتَ وَبَرَرْتَ', 'Sadaqta wa bararta', 'صدقتَ وبررتَ'), emoji: '🌄', correct: true }, { label: l('سو جاؤں', 'Go back to sleep', 'أعود إلى النوم'), emoji: '😴' }], why: l('جواب «صدقت وبررت» ہے۔', 'The reply is “Sadaqta wa bararta”.', 'الجواب: صدقتَ وبررتَ.') },
        { q: l('اقامت میں «قَدْ قَامَتِ الصَّلٰوۃ»', 'In the iqamah: “Qad qamat as-salah”', 'في الإقامة: «قد قامت الصلاة»'), options: [{ label: l('اَقَامَہَا اللّٰہُ وَاَدَامَہَا', 'Aqamaha Allahu wa adamaha', 'أقامها الله وأدامها'), emoji: '🧍', correct: true }, { label: l('آمین', 'Ameen', 'آمين'), emoji: '🙂' }], why: l('جواب «اقامہا اللہ وادامہا» ہے۔', 'The reply is “Aqamaha Allahu wa adamaha”.', 'الجواب: أقامها الله وأدامها.') },
        { q: l('اذان اور اقامت کے درمیان کیا کریں؟', 'What should we do between the adhan and iqamah?', 'ماذا نفعل بين الأذان والإقامة؟'), options: [{ label: l('دعا مانگیں', 'Make dua', 'ندعو'), emoji: '🤲', correct: true }, { label: l('باتیں کریں', 'Chat', 'نتحدث'), emoji: '💬' }], why: l('اس وقت دعا قبول ہوتی ہے۔', 'Dua at this time is accepted.', 'الدعاء في هذا الوقت لا يُرد.') },
      ],
    },
  },
  {
    id: 'jumma',
    title: l('جمعہ کا دن', 'Friday', 'يوم الجمعة'),
    time: l('جمعہ', 'Friday', 'الجمعة'),
    emoji: '🕋',
    sky: ['#fddb92', '#9be15d'],
    habit: l('جمعہ کی تیاری کی (غسل، صاف کپڑے، جلدی مسجد)', 'got ready for Jumu‘ah (ghusl, clean clothes, early to the masjid)', 'استعددتُ للجمعة (غسل، ثياب نظيفة، تبكير)'),
    cards: [
      {
        text: l('جمعہ کے دن کی سنتیں، ایک نظر میں:', 'The Sunnahs of Friday at a glance:', 'سنن يوم الجمعة في نظرة:'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، جمعہ کے دن کی سنتیں', img: 'jumma_poster',
      },
      {
        text: l('جمعہ کے دن غسل کرنا سنت ہے (بالغ کے لیے غسل کا تاکیدی حکم ہے)۔', 'Taking a bath (ghusl) on Friday is Sunnah (it is strongly commanded for adults).', 'الغسل يوم الجمعة سنة (ومؤكد على البالغ).'),
        ref: 'صحیح بخاری، جلد 2، حدیث 878، 879 — صحیح مسلم، جلد 1، حدیث 1954', img: 'ghusl_pour',
      },
      {
        text: l('جمعہ کے دن مسواک کرنا، خوشبو لگانا اور تیل لگانا سنت ہے۔', 'Using miswak, perfume and oil on Friday is Sunnah.', 'السواك والطيب والدهن يوم الجمعة سنة.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 880، 883 — صحیح مسلم، جلد 1، حدیث 1957', icon: '🌸',
      },
      {
        text: l('جمعہ کے دن اچھے اور صاف ستھرے کپڑے پہننا سنت ہے۔', 'Wearing good, clean clothes on Friday is Sunnah.', 'لبس أحسن الثياب النظيفة يوم الجمعة سنة.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 1065 — سنن ابن ماجہ، جلد 1، حدیث 1140', icon: '👕',
      },
      {
        text: l('جمعہ کے لیے جلدی مسجد جانا سنت ہے۔ غسل کر کے پہلی گھڑی میں جانے والے کو اونٹ کے صدقے کا ثواب، دوسری میں گائے، تیسری میں مینڈھے، چوتھی میں مرغی، پھر انڈے کے صدقے کا ثواب ملتا ہے۔', 'Going early to the masjid for Jumu‘ah is Sunnah. Whoever bathes and goes in the first hour gets the reward of giving a camel in charity; the second hour a cow, the third a ram, the fourth a hen, then an egg.', 'التبكير إلى الجمعة سنة: من اغتسل وراح في الساعة الأولى فكأنما قرّب بدنة، والثانية بقرة، والثالثة كبشًا، والرابعة دجاجة، ثم بيضة.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 881، 882 — صحیح مسلم، جلد 1، حدیث 1961', icon: '🐪',
      },
      {
        text: l('جمعہ کے لیے پیدل جانا اور امام کے قریب بیٹھنا افضل ہے۔ صفیں پُر ہوں تو لوگوں کی گردنیں پھلانگ کر آگے جانا منع ہے۔', 'Walking to Jumu‘ah and sitting near the imam is better. If the rows are full, stepping over people to get ahead is forbidden.', 'المشي إلى الجمعة والدنوّ من الإمام أفضل، ولا تتخطَّ رقاب الناس إذا امتلأت الصفوف.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 1095، 1105 — سنن ابن ماجہ، جلد 1، حدیث 1135، 1164', img: 'rows_wrong',
      },
      {
        text: l('جمعہ کے دن بھی مسجد میں بیٹھنے سے پہلے دو رکعت تحیۃ المسجد (چھوٹی سورتوں کے ساتھ) پڑھنا سنت ہے۔', 'On Friday too, praying two rak‘ahs of tahiyyat al-masjid (with short surahs) before sitting is Sunnah.', 'ويُسنّ يوم الجمعة أيضًا صلاة ركعتي تحية المسجد (بسور قصيرة) قبل الجلوس.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 930، 931 — صحیح مسلم، جلد 1، حدیث 2020', icon: '🧎',
      },
      {
        text: l('حضور ﷺ نے خطبہ خاموشی سے سننے کا حکم دیا ہے۔ اپنے پاس بیٹھے آدمی کو «چُپ رہو» کہنا بھی لغو بات ہے۔ نیند آئے تو اپنی جگہ سے اُٹھ کر دوسری جگہ چلے جائیں۔', 'The Prophet ﷺ commanded listening to the khutbah in silence. Even telling the person next to you “be quiet” is idle talk. If you feel sleepy, move to another place.', 'أمر النبي ﷺ بالإنصات للخطبة، وقولك لصاحبك «أنصت» لغو. وإذا نعستَ فتحوّل إلى مكان آخر.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 934 — صحیح مسلم، جلد 1، حدیث 1962 — سنن ابوداؤد، جلد 1، حدیث 1106', icon: '🤫',
      },
      {
        text: l('امام صاحب کھڑے ہو کر خطبہ دیتے ہیں اور دونوں خطبوں کے درمیان بیٹھتے ہیں؛ یہ سنت ہے۔', 'The imam gives the khutbah standing and sits between the two khutbahs; this is Sunnah.', 'يخطب الإمام قائمًا ويجلس بين الخطبتين، وهذا سنة.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 920، 928 — صحیح مسلم، جلد 1، حدیث 1991', icon: '🎙️',
      },
      {
        text: l('جمعہ کے دن فجر کی نماز میں سورۃ السجدہ (الٓمّٓ تنزیل) اور سورۃ الدہر (ہل اتٰی علی الانسان) پڑھنا سنت ہے۔', 'In Fajr on Friday, reciting Surah as-Sajdah and Surah ad-Dahr (al-Insan) is Sunnah.', 'يُسنّ في فجر الجمعة قراءة سورة السجدة وسورة الإنسان.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 891 — صحیح مسلم، جلد 1، حدیث 2028', icon: '📖',
      },
      {
        text: l('حضور ﷺ نے فرمایا: جمعہ کے دن ایک ایسی گھڑی آتی ہے کہ اگر کوئی مسلمان اس میں نماز پڑھ رہا ہو اور اللہ سے کچھ مانگے تو اللہ اسے ضرور دیتا ہے۔', 'The Prophet ﷺ said: on Friday there is an hour when, if a Muslim is praying and asks Allah for something, Allah gives it to him.', 'قال النبي ﷺ: في يوم الجمعة ساعة لا يوافقها عبد مسلم وهو قائم يصلي يسأل الله شيئًا إلا أعطاه إياه.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 935', icon: '⏳',
      },
      {
        text: l('جمعہ کے دن زیادہ سے زیادہ درود شریف پڑھیں؛ اس دن درود فرشتوں کے ذریعے حضور ﷺ پر پیش کیا جاتا ہے۔ سورۃ الکہف پڑھنے کی بھی بہت فضیلت ہے، اور ناخن کاٹنا جمعہ کے دن افضل ہے۔', 'Send as many blessings (durood) as you can on Friday; on this day they are presented to the Prophet ﷺ through the angels. Reciting Surah al-Kahf has great virtue, and cutting nails on Friday is best.', 'أكثِر من الصلاة على النبي ﷺ يوم الجمعة فإنها معروضة عليه، ولقراءة سورة الكهف فضل عظيم، وتقليم الأظافر يوم الجمعة أفضل.'),
        ref: 'سنن نسائی، جلد 1، حدیث 1377 — سنن ابن ماجہ، جلد 1، حدیث 1133', icon: '💚',
      },
      {
        text: l('جمعہ کی نماز کے بعد دوپہر کو کچھ دیر سونا (قیلولہ) صحابہ کرامؓ سے ثابت ہے، اور صحابہؓ دوپہر کا کھانا جمعہ کی نماز کے بعد کھاتے تھے۔', 'A short midday nap (qaylulah) after Jumu‘ah is reported from the Companions, and they ate lunch after the Jumu‘ah prayer.', 'ثبت عن الصحابة القيلولة بعد صلاة الجمعة، وكانوا يتغدّون بعدها.'),
        ref: 'صحیح بخاری، جلد 2، حدیث 939، 940، 941 — جامع ترمذی، جلد 1، حدیث 510', icon: '😴',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('جمعہ کی تیاری ترتیب سے', 'Getting ready for Friday, in order', 'الاستعداد للجمعة بالترتيب'),
      steps: [
        { label: l('غسل', 'Ghusl', 'الغسل'), img: 'ghusl_pour' },
        { label: l('مسواک اور خوشبو', 'Miswak and perfume', 'السواك والطيب'), icon: '🌸' },
        { label: l('صاف کپڑے', 'Clean clothes', 'ثياب نظيفة'), icon: '👕' },
        { label: l('جلدی مسجد جانا', 'Go early to the masjid', 'التبكير إلى المسجد'), icon: '🐪' },
        { label: l('تحیۃ المسجد', 'Tahiyyat al-masjid', 'تحية المسجد'), icon: '🧎' },
        { label: l('خاموشی سے خطبہ', 'Listen to the khutbah quietly', 'الإنصات للخطبة'), icon: '🤫' },
      ],
    },
  },
];
