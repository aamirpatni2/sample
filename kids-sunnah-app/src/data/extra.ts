// Bonus games (premium). Every statement is taken from the book's own cards and checklist.
import { l } from '../i18n';
import type { Game } from './stops';

export const EXTRA: Record<string, Game[]> = {
  wake: [{
    type: 'truefalse',
    prompt: l('صحیح یا غلط؟', 'True or false?', 'صواب أم خطأ؟'),
    items: [
      { s: l('نیند سے اُٹھ کر دونوں ہاتھوں سے آنکھیں ملتے اور چہرے پر ہاتھ پھیرتے ہیں۔', 'When we wake up, we rub our eyes and wipe our face with both hands.', 'عند الاستيقاظ نمسح أعيننا ووجوهنا بأيدينا.'), ok: true,
        why: l('یہ سو کر اُٹھنے کی سنت ہے۔', 'This is a sunnah of waking up.', 'هذه من سنن الاستيقاظ.') },
      { s: l('اُٹھ کر «اَلْحَمْدُ لِلّٰہِ الَّذِیْ اَحْیَانَا» پڑھتے ہیں۔', 'We say “Alhamdu lillahil-ladhi ahyana” when we wake up.', 'نقول «الحمد لله الذي أحيانا» عند الاستيقاظ.'), ok: true,
        why: l('یہ جاگنے کی دعا ہے۔', 'This is the dua for waking up.', 'هذا دعاء الاستيقاظ.') },
      { s: l('مسواک صرف رمضان میں کی جاتی ہے۔', 'Miswak is only for Ramadan.', 'السواك في رمضان فقط.'), ok: false,
        why: l('مسواک سو کر اُٹھنے کے بعد اور ہر وضو کے وقت سنت ہے۔', 'Miswak is a sunnah after waking up and at every wudu.', 'السواك سنة بعد الاستيقاظ وعند كل وضوء.') },
      { s: l('بیت الخلاء میں پہلے دایاں پاؤں رکھتے ہیں۔', 'We step into the washroom right foot first.', 'ندخل الخلاء بالقدم اليمنى أولًا.'), ok: false,
        why: l('بیت الخلاء میں پہلے بایاں پاؤں رکھتے ہیں اور نکلتے وقت پہلے دایاں۔', 'We go in left foot first and come out right foot first.', 'ندخل باليسرى ونخرج باليمنى.') },
    ],
  }],
  eat: [{
    type: 'truefalse',
    prompt: l('صحیح یا غلط؟', 'True or false?', 'صواب أم خطأ؟'),
    items: [
      { s: l('کھانے سے پہلے ہاتھ دھو کر «بِسْمِ اللّٰہِ» پڑھتے ہیں۔', 'Before eating we wash our hands and say “Bismillah”.', 'قبل الطعام نغسل أيدينا ونقول «بسم الله».'), ok: true,
        why: l('یہ کھانے سے پہلے کی سنت ہے۔', 'This is the sunnah before eating.', 'هذه سنة ما قبل الطعام.') },
      { s: l('کھانا بائیں ہاتھ سے کھانا چاہیے۔', 'We should eat with the left hand.', 'نأكل باليد اليسرى.'), ok: false,
        why: l('سیدھے (دائیں) ہاتھ سے اور اپنے سامنے سے کھاتے ہیں۔', 'We eat with the right hand, from in front of us.', 'نأكل باليمين ومما يلينا.') },
      { s: l('کھانا پسند نہ آئے تو اس میں عیب نکالتے ہیں۔', 'If we don’t like the food, we complain about it.', 'إذا لم يعجبنا الطعام نعيبه.'), ok: false,
        why: l('کھانے میں عیب نہیں نکالتے۔', 'We never complain about food.', 'لا نعيب الطعام.') },
      { s: l('پانی بیٹھ کر، تین سانس میں پیتے ہیں۔', 'We drink water sitting down, in three breaths.', 'نشرب الماء جالسين على ثلاثة أنفاس.'), ok: true,
        why: l('اور پینے کے بعد «اَلْحَمْدُ لِلّٰہِ» کہتے ہیں۔', 'And we say “Alhamdulillah” afterwards.', 'ونقول «الحمد لله» بعده.') },
    ],
  }],
  sneeze: [{
    type: 'match',
    prompt: l('ہر موقع کو اس کے صحیح الفاظ سے ملائیں', 'Match each moment with its words', 'صِل كل موقف بكلماته'),
    pairs: [
      { icon: '🤧', a: l('چھینک آئے', 'When I sneeze', 'إذا عطستُ'), b: l('اَلْحَمْدُ لِلّٰہِ', 'Alhamdulillah', 'الحمد لله') },
      { icon: '👂', a: l('کسی کی چھینک پر الحمد للہ سنوں', 'When I hear someone say Alhamdulillah after sneezing', 'إذا سمعتُ العاطس يحمد الله'), b: l('یَرْحَمُکَ اللّٰہُ', 'Yarhamukallah', 'يرحمك الله') },
      { icon: '🍽️', a: l('کھانا شروع کروں', 'When I start eating', 'إذا بدأتُ الطعام'), b: l('بِسْمِ اللّٰہِ', 'Bismillah', 'بسم الله') },
      { icon: '🚪', a: l('بیت الخلاء سے نکلوں', 'When I come out of the washroom', 'إذا خرجتُ من الخلاء'), b: l('غُفْرَانَکَ', 'Ghufranak', 'غفرانك') },
      { icon: '👋', a: l('کسی سے ملوں', 'When I meet someone', 'إذا لقيتُ أحدًا'), b: l('اَلسَّلَامُ عَلَیْکُمْ', 'Assalamu alaikum', 'السلام عليكم') },
    ],
  }],
  salah: [{
    type: 'picture',
    prompt: l('صحیح تصویر چُنیں', 'Pick the right picture', 'اختر الصورة الصحيحة'),
    questions: [
      { q: l('تکبیر تحریمہ میں ہاتھ کیسے اُٹھاتے ہیں؟', 'How do we raise our hands for the opening takbir?', 'كيف نرفع اليدين لتكبيرة الإحرام؟'),
        options: [{ img: 'pr_takbir', correct: true }, { img: 'pr_takbir_wrong' }],
        why: l('انگوٹھے کانوں کی لو کے برابر، ہتھیلیاں قبلہ رُخ۔', 'Thumbs level with the earlobes, palms facing the qiblah.', 'الإبهامان عند شحمتي الأذنين والكفان نحو القبلة.') },
      { q: l('دو سجدوں کے درمیان کیسے بیٹھتے ہیں؟', 'How do we sit between the two sajdahs?', 'كيف نجلس بين السجدتين؟'),
        options: [{ img: 'pr_sit_back', correct: true }, { img: 'pr_sit_wrong' }],
        why: l('اطمینان سے سیدھے بیٹھیں، اُنگلیاں گھٹنوں سے نیچے نہ لٹکیں۔', 'Sit calmly and straight; fingers don’t hang past the knees.', 'نجلس مطمئنين ولا تتدلى الأصابع عن الركبتين.') },
      { q: l('کرسی پر سجدہ کیسے کرتے ہیں؟', 'How do we do sajdah on a chair?', 'كيف نسجد على الكرسي؟'),
        options: [{ img: 'chair_sajda', correct: true }, { img: 'chair_sajda_wrong' }],
        why: l('جسم آگے جھکائیں اور دونوں ہاتھ رانوں پر رکھیں۔', 'Lean forward and keep both hands on the thighs.', 'نميل إلى الأمام ونضع اليدين على الفخذين.') },
    ],
  }],
};
