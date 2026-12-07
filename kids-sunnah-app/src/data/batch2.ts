// Batch 2: purity. Book chapters 11 (ghusl) and 12 (tayammum).
// Ghusl is taught as a method (e.g. for Friday and Eid). The reasons it becomes obligatory are
// adult rulings and are left out for children (see SPEC.md, "Left out for children").

import { l } from '../i18n';
import type { Stop } from './stops';

export const BATCH2: Stop[] = [
  {
    id: 'ghusl',
    title: l('غسل', 'Ghusl (bath)', 'الغسل'),
    time: l('جمعہ اور عید', 'Friday and Eid', 'الجمعة والعيد'),
    emoji: '🚿',
    sky: ['#a8edea', '#fed6e3'],
    habit: l('سنت کے مطابق غسل کیا', 'took a bath the Sunnah way', 'اغتسلتُ على السنة'),
    cards: [
      {
        text: l('حضور ﷺ غسل میں ایک صاع (تقریباً ساڑھے تین لیٹر) سے پانچ مُد تک پانی استعمال فرماتے تھے۔ غسل اور وضو میں پانی ضائع نہ کریں۔', 'The Prophet ﷺ used one sa‘ (about 3.5 litres) to five mudd of water for ghusl. Don’t waste water in ghusl or wudu.', 'كان النبي ﷺ يغتسل بالصاع (نحو 3.5 لتر) إلى خمسة أمداد. لا تُسرف في الماء في الغسل والوضوء.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 201', img: 'ghusl_water',
      },
      {
        text: l('پانی بچانے کے لیے بہتر ہے کہ بیٹھ کر غسل کریں، اور پانی کا برتن یا ٹب اپنی دائیں جانب رکھیں۔', 'To save water, it is better to sit while bathing, and keep the water container on your right.', 'لتوفير الماء يحسن الاغتسال جالسًا، واجعل إناء الماء عن يمينك.'),
        ref: 'احیاء العلوم، کتاب الطہارۃ', img: 'ghusl_pour',
      },
      {
        text: l('غسل کے تین فرض: 1۔ کُلّی کرنا، 2۔ ناک میں پانی ڈالنا، 3۔ پورے جسم پر پانی بہانا کہ کوئی حصہ خشک نہ رہے۔', 'Three obligatory acts of ghusl: 1. rinse the mouth, 2. put water in the nose, 3. pour water over the whole body so no part stays dry.', 'فرائض الغسل ثلاثة: 1. المضمضة، 2. الاستنشاق، 3. إفاضة الماء على البدن كله حتى لا يبقى جزء جافًّا.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، غسل کی سنتیں', icon: '3️⃣',
      },
      {
        text: l('بسم اللہ پڑھ کر پاکی کی نیت کریں، اور برتن میں ہاتھ ڈالنے سے پہلے تین بار دونوں ہاتھ کلائی تک دھو لیں۔', 'Say Bismillah and make the intention of purity, and wash both hands up to the wrists three times before putting them in the water container.', 'سمِّ الله وانوِ الطهارة، واغسل يديك إلى الرسغين ثلاثًا قبل إدخالهما في الإناء.'),
        ref: 'سنن نسائی، جلد 1، حدیث 245 — صحیح بخاری، جلد 1، حدیث 259 — صحیح مسلم، جلد 1، حدیث 720', img: 'hands_wash',
      },
      {
        text: l('پھر جسم پر لگی کوئی گندگی دھو لیں، اور نماز کی طرح پورا وضو کریں۔', 'Then wash away any dirt on the body, and make a complete wudu as for prayer.', 'ثم اغسل ما على البدن من أذى، وتوضأ وضوءك للصلاة.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 272 — صحیح مسلم، جلد 1، حدیث 720', icon: '💧',
      },
      {
        text: l('پھر سر پر دائیں طرف سے پانی ڈالیں اور اُنگلیوں سے بالوں کی جڑوں تک پانی پہنچائیں۔ پھر سر پر تین بار پانی بہائیں۔', 'Then pour water on the head starting from the right, and work it to the roots of the hair with your fingers. Then pour water over the head three times.', 'ثم صُبّ الماء على رأسك من اليمين، وأوصله إلى أصول الشعر بأصابعك، ثم أفض على رأسك ثلاثًا.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 277 — صحیح مسلم، جلد 1، حدیث 716', img: 'ghusl_head',
      },
      {
        text: l('پھر تین بار دائیں کندھے پر، پھر تین بار بائیں کندھے پر، پھر پورے بدن پر پانی بہائیں کہ کوئی حصہ خشک نہ رہے۔', 'Then three times on the right shoulder, three times on the left, then over the whole body so no part stays dry.', 'ثم على الكتف الأيمن ثلاثًا، ثم الأيسر ثلاثًا، ثم على سائر البدن حتى لا يبقى جزء جافًّا.'),
        ref: 'احیاء العلوم، کتاب الطہارۃ', icon: '🫗',
      },
      {
        text: l('آخر میں غسل کی جگہ سے ہٹ کر دونوں پاؤں دھو لیں (جب استعمال شدہ پانی پاؤں میں جمع ہو رہا ہو)۔', 'Finally, step away from where you bathed and wash both feet (when used water has collected around them).', 'وفي الختام تنحَّ عن مكانك واغسل قدميك (إذا اجتمع الماء المستعمل عندهما).'),
        ref: 'صحیح بخاری، جلد 1، حدیث 281 — صحیح مسلم، جلد 1، حدیث 720', img: 'ghusl_feet',
      },
      {
        text: l('غسل کے بعد پانی کو ہاتھ سے جسم سے جھاڑ لینا بھی سنت ہے۔', 'Wiping the water off the body with your hand after ghusl is also Sunnah.', 'ومن السنة نفض الماء عن البدن باليد بعد الغسل.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 274 — صحیح مسلم، جلد 1، حدیث 722', icon: '🤚',
      },
      {
        text: l('ان موقعوں پر غسل کرنا سنت ہے: جمعہ، عید الفطر اور عید الاضحیٰ، احرام کے وقت، اور یومِ عرفہ، مزدلفہ اور مکہ مکرمہ میں داخل ہوتے وقت۔', 'Ghusl is Sunnah on these occasions: Friday, Eid al-Fitr and Eid al-Adha, when putting on ihram, and on the day of ‘Arafah, at Muzdalifah and on entering Makkah.', 'يُسنّ الغسل: يوم الجمعة، والعيدين، وعند الإحرام، ويوم عرفة، وفي مزدلفة، وعند دخول مكة.'),
        ref: 'احیاء العلوم، کتاب الطہارۃ', icon: '🕌',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('غسل کی سنت ترتیب بنائیں', 'Put the Sunnah steps of ghusl in order', 'رتّب خطوات الغسل'),
      steps: [
        { label: l('بسم اللہ اور نیت', 'Bismillah and intention', 'البسملة والنية'), icon: '🤲' },
        { label: l('تین بار ہاتھ دھونا', 'Wash hands 3 times', 'غسل اليدين ثلاثًا'), img: 'hands_wash' },
        { label: l('پورا وضو', 'Full wudu', 'الوضوء'), icon: '💧' },
        { label: l('سر پر دائیں سے پانی', 'Water on head, from the right', 'الماء على الرأس من اليمين'), img: 'ghusl_head' },
        { label: l('دایاں، پھر بایاں کندھا', 'Right, then left shoulder', 'الكتف الأيمن ثم الأيسر'), icon: '🫗' },
        { label: l('ہٹ کر پاؤں دھونا', 'Step aside, wash feet', 'التنحّي وغسل القدمين'), img: 'ghusl_feet' },
      ],
    },
  },
  {
    id: 'tayammum',
    title: l('تیمم', 'Tayammum', 'التيمم'),
    time: l('جب پانی نہ ملے', 'When there is no water', 'عند فقد الماء'),
    emoji: '🏜️',
    sky: ['#f3e7c9', '#e2c08d'],
    habit: l('تیمم کا طریقہ سیکھا اور مشق کی', 'learned and practised tayammum', 'تعلّمتُ التيمم وتدرّبتُ عليه'),
    cards: [
      {
        text: l('جسے وضو یا غسل کی ضرورت ہو اور پانی نہ ملے، تو وضو اور غسل کی جگہ تیمم کیا جا سکتا ہے۔', 'If someone needs wudu or ghusl and cannot find water, tayammum can be done in their place.', 'من احتاج إلى الوضوء أو الغسل ولم يجد الماء تيمّم بدلًا منهما.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 334', icon: '🚱',
      },
      {
        text: l('قرآن پاک کے حکم کے مطابق تیمم پاک مٹی سے کرنا چاہیے:', 'As the Qur’an commands, tayammum is done with clean earth:', 'بأمر القرآن يكون التيمم بالصعيد الطيب:'),
        dua: 'فَتَيَمَّمُوْا صَعِيْدًا طَيِّبًا',
        meaning: l('پاک مٹی سے تیمم کرو۔ (النساء: 43)', 'Do tayammum with clean earth. (An-Nisa 4:43)', ''),
        ref: 'قرآن پاک، سورۃ النساء، آیت 43', icon: '📖',
      },
      {
        text: l('تیمم کی نیت کریں، پھر دونوں ہاتھ (ہتھیلیاں اُنگلیوں سمیت) پاک مٹی پر ماریں۔', 'Make the intention for tayammum, then strike both hands (palms and fingers) on clean earth.', 'انوِ التيمم، ثم اضرب بكفّيك (مع الأصابع) على الصعيد الطيب.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 347 — سنن ابوداؤد، جلد 1، حدیث 327', img: 'tay_1',
      },
      {
        text: l('ہاتھوں کو ایک دوسرے سے ٹکرا کر جھاڑ لیں۔', 'Tap your hands together to shake off the dust.', 'انفض يديك بضرب إحداهما بالأخرى.'),
        ref: 'صحیح بخاری، جلد 1، حدیث 347', img: 'tay_2',
      },
      {
        text: l('پھر ہاتھ چہرے پر مَل لیں: ماتھے سے ٹھوڑی تک، جتنا حصہ وضو میں دھویا جاتا ہے۔', 'Then wipe your face with your hands: from the forehead to the chin, the part washed in wudu.', 'ثم امسح وجهك من الجبهة إلى الذقن، أي ما يُغسل في الوضوء.'),
        ref: 'سنن ابن ماجہ، جلد 1، حدیث 611', img: 'tay_3',
      },
      {
        text: l('بائیں ہتھیلی سے دائیں ہاتھ کی پُشت کا، ہاتھ سے کہنی تک مسح کریں۔', 'With your left palm, wipe the back of your right hand, from the hand up to the elbow.', 'امسح بكفك اليسرى ظاهر يدك اليمنى من الكف إلى المرفق.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، تیمم کی سنتیں', img: 'tay_4',
      },
      {
        text: l('پھر بائیں ہتھیلی گھما کر کہنی سے ہاتھ کی طرف واپس لائیں۔ اسی طرح دائیں ہتھیلی سے بائیں ہاتھ کا مسح کریں۔', 'Then turn your left palm and bring it back from the elbow to the hand. Do the same for the left arm with your right palm.', 'ثم أدِر كفك اليسرى وارجع بها من المرفق إلى الكف، وافعل مثل ذلك باليسرى بكفك اليمنى.'),
        ref: 'کتاب «ایک دن حضور ﷺ کے ساتھ»، تیمم کی سنتیں', img: 'tay_5',
      },
      {
        text: l('مٹی پر ایک بار ہاتھ مارنا بھی کافی ہے؛ دو بار (پہلی بار چہرے کے لیے، دوسری بار ہاتھوں کے لیے) کی حدیثیں بھی ہیں۔ وضو اور غسل کا تیمم ایک جیسا ہے۔', 'Striking the earth once is enough; there are also hadiths of twice (once for the face, once for the hands). Tayammum for wudu and for ghusl is the same.', 'تكفي ضربة واحدة، وورد في الحديث ضربتان (للوجه ثم لليدين). والتيمم للوضوء والغسل واحد.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 330 — سنن ابن ماجہ، جلد 1، حدیث 613', icon: '✋',
      },
      {
        text: l('اگر پانی نہ ہونے کی وجہ سے تیمم سے نماز پڑھی اور بعد میں پانی مل گیا، تو نماز دوبارہ پڑھنا ضروری نہیں؛ لیکن پڑھ لی جائے تو دُگنا ثواب ہے۔', 'If you prayed with tayammum because there was no water and later found water, you don’t have to repeat the prayer; but if you do, there is double reward.', 'من صلّى بالتيمم لفقد الماء ثم وجده فلا تجب عليه الإعادة، وإن أعاد فله الأجر مرتين.'),
        ref: 'سنن ابوداؤد، جلد 1، حدیث 338', icon: '🕰️',
      },
    ],
    game: {
      type: 'sequence',
      prompt: l('تیمم کی ترتیب بنائیں', 'Put tayammum in order', 'رتّب خطوات التيمم'),
      steps: [
        { label: l('مٹی پر ہاتھ مارنا', 'Strike the earth', 'ضرب الصعيد'), img: 'tay_1' },
        { label: l('ہاتھ جھاڑنا', 'Shake off the dust', 'نفض اليدين'), img: 'tay_2' },
        { label: l('چہرے کا مسح', 'Wipe the face', 'مسح الوجه'), img: 'tay_3' },
        { label: l('دائیں ہاتھ کا مسح', 'Wipe the right arm', 'مسح اليد اليمنى'), img: 'tay_4' },
        { label: l('واپس ہاتھ کی طرف', 'Back towards the hand', 'الرجوع إلى الكف'), img: 'tay_5' },
      ],
    },
  },
];
