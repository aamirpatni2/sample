// Batch 5: book chapter 32 (3D Deluxe edition ch. 29) "حضور ﷺ کی زندگی کا ایک دن" — a picture story
// of one day in the Prophet's ﷺ life in Madinah, tied to the prayer times. No depiction of the
// Prophet ﷺ: only the model of his house (as in the book) and symbols.

import { l } from '../i18n';
import type { Stop } from './stops';

const REF = 'کتاب «ایک دن حضور ﷺ کے ساتھ»، حضور ﷺ کی زندگی کا ایک دن';

export const STORY: Stop = {
  id: 'story',
  title: l('حضور ﷺ کی زندگی کا ایک دن', 'A day in the life of the Prophet ﷺ', 'يوم في حياة النبي ﷺ'),
  time: l('کہانی', 'Story', 'قصة'),
  emoji: '🌴',
  sky: ['#f6d365', '#fda085'],
  mapArt: 'p110-055',
  habit: l('حضور ﷺ کی زندگی کا ایک دن پڑھا', 'read a day in the life of the Prophet ﷺ', 'قرأتُ يومًا في حياة النبي ﷺ'),
  cards: [
    {
      text: l(
        'آئیں، آنکھیں بند کر کے تصور کریں کہ ہم مدینہ منورہ میں ہیں۔ کھجور کے درختوں کے بیچ حضور ﷺ کا سادہ سا گھر ہے: کچی اینٹوں کی دیواریں اور کھجور کے پتوں کی چھت۔ اس کہانی میں حضور ﷺ کا ایک دن ہے، جس کا ہر لمحہ نماز کے اوقات سے جڑا ہوا تھا۔',
        'Close your eyes and imagine we are in Madinah. Among the date palms is the Prophet’s ﷺ simple home: walls of mud brick and a roof of palm leaves. This story shows one day of his ﷺ life, every moment linked to the times of prayer.',
        'أغمض عينيك وتخيّل أننا في المدينة المنورة. بين النخيل بيت النبي ﷺ البسيط: جدران من اللبن وسقف من جريد النخل. هذه قصة يوم من حياته ﷺ، كل لحظة فيه مرتبطة بأوقات الصلاة.',
      ),
      ref: REF, art3d: 'p110-055',
    },
    {
      text: l(
        'حضور ﷺ کا چہرۂ انور چاند سے زیادہ روشن تھا، جسم مبارک کی خوشبو عنبر اور کستوری سے زیادہ پاکیزہ۔ صحابی شاعر حضرت حسان بن ثابتؓ نے کہا:',
        'The Prophet’s ﷺ blessed face was brighter than the moon, and his fragrance purer than amber and musk. The Companion poet Hassan ibn Thabit (may Allah be pleased with him) said:',
        'كان وجه النبي ﷺ أنور من القمر، وريحه أطيب من العنبر والمسك. وقال حسان بن ثابت رضي الله عنه:',
      ),
      dua: 'وَاَحْسَنُ مِنْكَ لَمْ تَرَ قَطُّ عَيْنِيْ • وَاَجْمَلُ مِنْكَ لَمْ تَلِدِ النِّسَآءُ • خُلِقْتَ مُبَرَّاً مِّنْ كُلِّ عَيْبٍ • كَاَنَّكَ قَدْ خُلِقْتَ كَمَا تَشَآءُ',
      meaning: l(
        'آپ ﷺ سے زیادہ حسین میری آنکھ نے کبھی نہیں دیکھا، اور آپ ﷺ سے زیادہ خوبصورت کسی ماں نے پیدا نہیں کیا۔ آپ ﷺ ہر عیب سے پاک پیدا کیے گئے، گویا آپ ﷺ کو آپ کی مرضی کے مطابق پیدا کیا گیا۔',
        'My eye has never seen anyone more handsome than you, and no mother has borne anyone more beautiful. You were created free of every flaw, as if created just as you wished.',
        '',
      ),
      ref: REF, icon: '🌕',
    },
    {
      text: l(
        'فجر: حضرت بلالؓ کی اذان کی آواز سے حضور ﷺ بیدار ہوتے، دونوں ہاتھوں سے آنکھیں اور چہرہ مبارک ملتے اور یہ دعا پڑھتے۔ پھر اذان کا جواب دیتے، مسواک اور وضو فرماتے، اور گھر میں فجر کی دو مختصر سنتیں پڑھتے۔',
        'Fajr: at the sound of Bilal’s adhan the Prophet ﷺ woke, rubbed his eyes and face with both hands and said this dua. Then he replied to the adhan, used the miswak, made wudu, and prayed the two short Fajr sunnahs at home.',
        'الفجر: يستيقظ النبي ﷺ على أذان بلال رضي الله عنه، فيمسح عينيه ووجهه بيديه ويقول هذا الدعاء، ثم يجيب المؤذن ويستاك ويتوضأ ويصلي ركعتي الفجر الخفيفتين في البيت.',
      ),
      dua: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَحْيَانَا بَعْدَ مَآ اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ',
      ref: REF, icon: '🌅',
    },
    {
      text: l(
        'گھر سے نکلتے ہوئے یہ دعا پڑھتے، مسجد نبوی میں دایاں پاؤں رکھ کر «اَللّٰہُمَّ افْتَحْ لِیْ اَبْوَابَ رَحْمَتِکَ» پڑھتے، صفیں سیدھی کرواتے اور فجر کی امامت فرماتے۔',
        'Leaving home he said this dua; he entered the Prophet’s Masjid with his right foot saying “Allahumma iftah li abwaba rahmatik”, straightened the rows and led the Fajr prayer.',
        'يخرج من بيته بهذا الدعاء، ويدخل المسجد النبوي باليمنى قائلًا «اللهم افتح لي أبواب رحمتك»، ويسوّي الصفوف ويؤمّ الناس في الفجر.',
      ),
      dua: 'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ، لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ',
      ref: REF, icon: '🕌',
    },
    {
      text: l(
        'نماز کے بعد صحابہ کی طرف منہ کر کے تین بار استغفار اور «اَللّٰہُمَّ اَنْتَ السَّلَامُ…» پڑھتے، تسبیحات اور یہ دعا پڑھتے۔ پھر سورج نکلنے تک صحابہؓ کا تربیتی حلقہ رہتا: آپ ﷺ نصیحت فرماتے، خواب سن کر تعبیر بتاتے اور بیمار صحابہ کا حال پوچھتے۔',
        'After the prayer he turned to the Companions, sought forgiveness three times, said “Allahumma anta as-salam…”, the tasbih and this dua. Until sunrise he sat with the Companions: giving advice, interpreting dreams and asking after the sick.',
        'بعد الصلاة يلتفت إلى الصحابة ويستغفر ثلاثًا ويقول «اللهم أنت السلام…» ويسبّح ويدعو بهذا الدعاء، ثم يجلس معهم حتى تطلع الشمس: يعظهم ويعبّر الرؤى ويسأل عن المرضى.',
      ),
      dua: 'اَللّٰهُمَّ اِنِّيْٓ اَسْاَلُكَ عِلْمًا نَّافِعًا وَّرِزْقًا طَيِّبًا وَّعَمَلًا مُّتَقَبَّلًا',
      meaning: l('اے اللہ! میں تجھ سے نفع دینے والا علم، پاکیزہ رزق اور قبول ہونے والا عمل مانگتا ہوں۔', 'O Allah, I ask You for beneficial knowledge, pure provision and accepted deeds.', ''),
      ref: REF, icon: '🌄',
    },
    {
      text: l(
        'سورج نکلنے کے بعد بایاں پاؤں نکال کر «اَللّٰہُمَّ اِنِّیْ اَسْاَلُکَ مِنْ فَضْلِکَ» پڑھتے ہوئے مسجد سے نکلتے۔ گھر میں دایاں پاؤں رکھ کر دعا اور سلام کے ساتھ داخل ہوتے، سب سے پہلے مسواک کرتے اور کھانے کا پوچھتے: کچھ موجود ہوتا تو کھا لیتے، ورنہ نفلی روزے کی نیت فرما لیتے۔',
        'After sunrise he left the masjid with his left foot, saying “Allahumma inni as’aluka min fadlik”. He entered home with his right foot, the dua and a salam, first used the miswak and asked if there was food: if there was, he ate; if not, he made the intention of a voluntary fast.',
        'بعد طلوع الشمس يخرج باليسرى قائلًا «اللهم إني أسألك من فضلك»، ويدخل بيته باليمنى بالدعاء والسلام، فيبدأ بالسواك ويسأل عن الطعام: فإن وُجد أكل، وإلا نوى صيام نافلة.',
      ),
      ref: REF, icon: '🏡',
    },
    {
      text: l(
        'پھر مسجد نبوی میں آ کر دو رکعت تحیۃ المسجد پڑھتے اور صحابہؓ کے درمیان ایسے سادہ انداز میں بیٹھتے کہ نئے آنے والے کو پوچھنا پڑتا: «آپ میں سے اللہ کے رسول کون ہیں؟» آپ ﷺ ٹھہر ٹھہر کر بات فرماتے، وفود سے ملتے، نومولود بچوں کے لیے برکت کی دعا کرتے اور ہر سوال کرنے والے کی بات پوری توجہ سے سنتے۔',
        'Back in the masjid he prayed two rak‘ahs of tahiyyat al-masjid and sat among the Companions so simply that a newcomer had to ask: “Which of you is the Messenger of Allah?” He ﷺ spoke slowly and clearly, met delegations, prayed for blessings on newborn babies and listened carefully to everyone who asked.',
        'ثم يعود إلى المسجد فيصلي تحية المسجد ويجلس بين أصحابه ببساطة حتى يسأل القادم: «أيكم رسول الله؟» وكان ﷺ يتكلم متمهّلًا، ويستقبل الوفود، ويدعو للمواليد بالبركة، ويستمع لكل سائل باهتمام.',
      ),
      ref: REF, icon: '👥',
    },
    {
      text: l(
        'مدینہ کی گلیوں اور بازار میں جاتے تو ہر ملنے والے سے مسکرا کر ملتے، راہ چلتے بچوں کو خود سلام کرتے، بیماروں کی عیادت فرماتے۔ گھر آ کر چاشت کے نوافل پڑھتے، اپنے جوتے اور کپڑے کی مرمت کرتے، گھر کے کام میں ہاتھ بٹاتے، اور ظہر سے پہلے قیلولہ (آرام) فرماتے۔',
        'In the streets and market of Madinah he greeted everyone with a smile, said salam to children himself and visited the sick. At home he prayed the duha (chasht) prayer, mended his own shoes and clothes, helped with the housework and took a short rest (qaylulah) before Zuhr.',
        'في طرق المدينة وسوقها يلقى الناس مبتسمًا، ويسلّم على الصبيان، ويعود المرضى. وفي البيت يصلي الضحى، ويخصف نعله ويرقع ثوبه، ويساعد أهله، ويقيل قبل الظهر.',
      ),
      ref: REF, icon: '🚶',
    },
    {
      text: l(
        'ظہر اور عصر: اذان ظہر پر وضو کر کے گھر میں چار سنتیں پڑھتے، مسجد میں باجماعت ظہر پڑھا کر گھر میں دو سنتیں ادا فرماتے، اور عصر تک لوگوں کی ضروریات اور مسائل حل فرماتے۔ عصر کے بعد ازواج مطہراتؓ کے حجروں میں تشریف لے جاتے جہاں خوشگوار ماحول میں تعلیم و تربیت ہوتی، اور صحابہ کی دعوت بھی محبت سے قبول فرماتے۔',
        'Zuhr and ‘Asr: at the Zuhr adhan he made wudu and prayed four sunnahs at home, led Zuhr in the masjid, prayed two sunnahs at home, and until ‘Asr solved people’s needs and problems. After ‘Asr he visited his wives’ rooms, where there was happy teaching, and he lovingly accepted the Companions’ invitations.',
        'الظهر والعصر: عند أذان الظهر يتوضأ ويصلي أربعًا في البيت، ثم يؤمّ الناس، ثم يصلي ركعتين في البيت، ويقضي حوائج الناس حتى العصر. وبعد العصر يدور على حجرات أزواجه في جوّ طيب من التعليم، ويجيب دعوة أصحابه بمحبة.',
      ),
      ref: REF, icon: '☀️',
    },
    {
      text: l(
        'مغرب: نماز مغرب کے بعد زمین پر سادہ دسترخوان بچھتا (عموماً کھجوریں، دودھ یا جو میسر ہوتا)۔ آپ ﷺ بسم اللہ پڑھ کر دائیں ہاتھ کی تین اُنگلیوں سے اپنے سامنے سے کھاتے، ٹیک لگا کر نہ کھاتے، کھانے میں کبھی عیب نہ نکالتے، برتن اور اُنگلیاں صاف کر کے یہ دعا پڑھتے، اور دودھ پی کر کُلّی فرماتے۔',
        'Maghrib: after the Maghrib prayer a simple dastarkhwan was spread on the floor (usually dates, milk, or whatever was available). He ﷺ said Bismillah and ate with three fingers of his right hand from in front of him, never leaning, never finding fault with food; he cleaned the dish and his fingers, said this dua, and rinsed his mouth after milk.',
        'المغرب: بعد صلاة المغرب تُبسط سفرة بسيطة على الأرض (غالبًا تمر ولبن أو ما تيسّر)، فيسمّي ويأكل بثلاث أصابع من يمينه مما يليه، غير متكئ، ولا يعيب طعامًا، ويلعق الإناء والأصابع، ويقول هذا الدعاء، ويتمضمض بعد اللبن.',
      ),
      dua: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ',
      ref: REF, icon: '🍽️',
    },
    {
      text: l(
        'عشاء: نماز عشاء کے بعد صحابہ کے آرام کے خیال سے زیادہ دیر گفتگو نہ فرماتے؛ گھر آ کر عشاء کی سنتیں پڑھتے۔ حجرہ مبارک میں چمڑے کا تکیہ اور بستر تھا جس میں کھجور کی چھال بھری ہوتی تھی۔ سونے سے پہلے بستر جھاڑتے، وضو اور مسواک کرتے، مسواک سرہانے رکھتے، آیت الکرسی اور معوذات پڑھتے، یہ دعا پڑھ کر دائیں کروٹ پر آرام فرماتے۔',
        '‘Isha: after ‘Isha he did not talk long, thinking of the Companions’ rest, and prayed the ‘Isha sunnahs at home. His room had a leather pillow and a bed stuffed with palm fibre. Before sleeping he dusted the bed, made wudu, used the miswak and kept it by his head, recited Ayat al-Kursi and the Mu‘awwidhat, said this dua and lay on his right side.',
        'العشاء: لا يطيل الحديث بعد العشاء رفقًا بأصحابه، ويصلي سنتها في البيت. وفي حجرته وسادة وفراش من أدم حشوه ليف. وقبل النوم ينفض فراشه، ويتوضأ ويستاك ويضع السواك عند رأسه، ويقرأ آية الكرسي والمعوذات، ويقول هذا الدعاء وينام على شقّه الأيمن.',
      ),
      dua: 'اَللّٰهُمَّ بِاسْمِكَ اَمُوْتُ وَاَحْيٰى',
      ref: REF, icon: '🌙',
    },
    {
      text: l(
        'تہجد: آدھی رات کو آہستگی سے بیدار ہوتے، مسواک اور وضو کر کے دو ہلکی رکعتوں سے تہجد شروع فرماتے، پھر بڑے خشوع سے لمبی تلاوت، لمبے رکوع اور لمبے سجدوں میں رو رو کر اپنی امت کے لیے دعائیں مانگتے۔ آخر میں گھر والوں کو جگا کر وتر ادا فرماتے اور فجر تک کچھ دیر آرام فرماتے، یہاں تک کہ حضرت بلالؓ کی اذان مدینہ کی فضاؤں میں گونجتی:',
        'Tahajjud: in the middle of the night he woke quietly, used the miswak and made wudu, began with two light rak‘ahs, then with deep humility recited at length, with long ruku and long sajdahs, weeping and praying for his Ummah. Finally he woke his family, prayed witr and rested a little until Bilal’s adhan rang out over Madinah:',
        'التهجد: يقوم في جوف الليل بهدوء، فيستاك ويتوضأ ويفتتح بركعتين خفيفتين، ثم يطيل القراءة والركوع والسجود بخشوع، يبكي ويدعو لأمته. ثم يوقظ أهله ويوتر ويستريح قليلًا حتى يرتفع أذان بلال في سماء المدينة:',
      ),
      dua: 'اَشْهَدُ اَنْ لَّآ اِلٰهَ اِلَّا اللّٰهُ • اَشْهَدُ اَنَّ مُحَمَّدًا رَّسُوْلُ اللّٰهِ',
      meaning: l('اللہ تعالیٰ ہم سب کو اور ہمارے بچوں کو دنیا، قبر اور آخرت میں اسی گواہی اور حضور ﷺ کی پیاری سنتوں پر قائم رکھے۔ آمین', 'May Allah keep us and our children firm on this testimony and on the beloved Sunnahs of the Prophet ﷺ, in this world, the grave and the Hereafter. Ameen', ''),
      ref: REF, icon: '✨',
    },
  ],
  game: {
    type: 'sequence',
    prompt: l('حضور ﷺ کا دن ترتیب سے لگائیں', 'Put the Prophet’s ﷺ day in order', 'رتّب يوم النبي ﷺ'),
    steps: [
      { label: l('فجر اور صحابہ کا حلقہ', 'Fajr and sitting with the Companions', 'الفجر ومجلس الصحابة'), icon: '🌅' },
      { label: l('گھر آنا، مسواک', 'Home, miswak', 'البيت والسواك'), icon: '🏡' },
      { label: l('گلیوں میں بچوں کو سلام', 'Salam to children in the streets', 'السلام على الصبيان'), icon: '🚶' },
      { label: l('ظہر اور عصر', 'Zuhr and ‘Asr', 'الظهر والعصر'), icon: '☀️' },
      { label: l('مغرب کا سادہ کھانا', 'Simple Maghrib meal', 'طعام المغرب البسيط'), icon: '🍽️' },
      { label: l('عشاء اور سونا', '‘Isha and sleep', 'العشاء والنوم'), icon: '🌙' },
      { label: l('تہجد', 'Tahajjud', 'التهجد'), icon: '✨' },
    ],
  },
};
