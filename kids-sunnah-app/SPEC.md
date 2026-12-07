# Sunnat Saathi (سنّت ساتھی): product spec, v0.1

**Source:** «ایک دن حضور ﷺ کے ساتھ — حضور ﷺ کے طریقے پر», Muhammad Ihsan Malik (permission confirmed by the owner).
**Audience:** children aged 4–12. **Languages:** Urdu, English and Arabic (picked on the title screen, changeable with 🌐; remembered on the device). **Model:** free, as sadaqah jariyah: no ads, no in-app purchases, no tracking.
**Platforms:** one React + TypeScript codebase. Web now; Android and iOS through Capacitor.

## Languages
- All interface text lives in `src/i18n.tsx`; all content in `src/data/stops.ts` holds every line in three languages.
- Duas always stay in Arabic with harakat. Their meaning is shown in Urdu and English, and hidden in Arabic.
- Hadith references are written once, in Urdu exactly as in the book, and translated automatically
  (صحیح بخاری → Sahih al-Bukhari → صحيح البخاري).
- Urdu and Arabic are right to left; English is left to right. Fonts: Noto Nastaliq Urdu, Nunito, Noto Naskh Arabic; duas in Amiri.
- The English and Arabic translations need the same scholar check as the Urdu.

## Core loop
1. **Day map:** stops from sunrise to night. Every stop is always open.
2. **Lesson cards:** one sunnah per card: a simple Urdu line, the Arabic dua with its meaning, the reference from the book,
   a 🔊 listen button, a big 3D picture, and the book's illustration small beside it.
3. **Mini-game:** wins 1–3 stars. Mistakes only lower the stars and never block the child.
4. **My Sunnah Diary (daily record):** 23 real sunnahs from the 5 stops, grouped by time of day. The child taps
   "I did it ✋"; at night a parent opens it through the parent gate, reviews the list (can untick, or add one the
   child forgot) and confirms once. Confirmed sunnahs earn stars; the **sunnah of the day** earns double.
   - **Calendar:** one sticker per day: 🌟 every sunnah, ⭐ over half, 🌱 started. Monthly totals.
   - **Badges (15):** reward consistency (e.g. 7 days of the waking dua, 7 days of miswak, 50/150/500 sunnahs,
     30 days). New badges get a celebration popup.
   - **Weekly certificate:** an image of the last 7 days with the child's name, stickers and top sunnahs,
     shareable on WhatsApp (or saved). A banner offers it every Friday.
   - **Reminders:** morning and night times set by the parent. In the Android/iOS app these are daily phone
     notifications (Capacitor LocalNotifications); on the web, an in-app banner plus a notification while open.
5. **Parent corner (gated):** progress, child's name, reminder times, certificate, every reference, source and privacy notes.

## MVP stops (built)
| Stop | Book chapter | Game |
|---|---|---|
| سو کر اُٹھنا | سو کر اٹھنے کی سنتیں | order the morning steps |
| مسواک | مسواک کی سنتیں | tap the 4 teeth zones in sunnah order, 3 rounds |
| وضو | وضو کی سنتیں | order the 7 wudu steps using the book's pictures |
| کھانا کھانا | کھانا کھانے کی سنتیں | 5-question choice quiz |
| سونا | سوتے وقت کی سنتیں | Tasbeeh-e-Fatima counter, 33/33/34 |

## Content pipeline (repeat for each new chapter)
1. **Extract:** read the chapter from the book (the PDF text is in outlines, so it is typed by hand or taken from the original Corel/InPage files).
2. **Draft:** AI drafts the kid-friendly lines and game questions into `src/data/stops.ts`, keeping every reference exactly as in the book.
3. **⛔ Scholar approval (required):** a scholar checks every line, dua, harakat and reference. Nothing ships without this step.
4. **Art:** generate the 3D scene from `IMAGE_PROMPTS.md` and crop the book's illustration from the PDF.
5. **Audio:** record Urdu narration for each card (an AI voice is fine for the Urdu lines, reviewed by a person). **Duas are recorded by a qari, never by AI.**
6. **Review in the app**, then release.

A new chapter is new **data only**; no new code is needed unless it brings a new kind of game.

## Places it can go wrong
| Risk | Guard |
|---|---|
| Wrong harakat or reference | scholar sign-off column in a content sheet; the parent corner shows every reference |
| 3D art showing something unsuitable | image rules in IMAGE_PROMPTS.md, plus a person reviews every image |
| Device has no Urdu voice | the 🔊 button is a placeholder; recorded audio replaces it before release |
| Store rejection (kids category) | no ads, analytics or accounts; parent gate in front of the tracker and the parent corner; privacy policy page |
| Losing progress | stored on the device; an optional export/backup can come later |

## Next milestones
1. Scholar review of the 5 stops, plus the 2 missing 3D scenes (eat, sleep).
2. Recorded narration and duas.
3. Capacitor wrap: Android APK for testing, then the Play Store ($25 one-time account).
4. iOS build: needs a Mac with Xcode and an Apple Developer account ($99/year).
5. Remaining book chapters: clothes, shoes, washroom, ghusl, tayammum, masjid, adhan, Jummah, water, people, guests, hair, salah…
