# Brand guide — سنّت ساتھی (Sunnat Saathi)

## Name
- **App name:** سنّت ساتھی (*Sunnat Saathi*, "your Sunnah companion")
- **Tagline / subtitle:** ایک دن حضور ﷺ کے ساتھ (the book's title, which keeps the link to the source)
- **Store listing title:** `سنّت ساتھی — ایک دن حضور ﷺ کے ساتھ`

| Language | App name | Tagline |
|---|---|---|
| اردو | سنّت ساتھی | ایک دن حضور ﷺ کے ساتھ |
| English | Sunnat Saathi | A Day with the Prophet ﷺ |
| العربية | رفيق السنة | يوم مع النبي ﷺ |

Why: short (two words), easy for a 4-year-old to say, warm ("saathi" = a friend who walks with you),
and it describes the whole app, not only one chapter. The names live in `src/i18n.tsx` (`brandName`, `tagline`).

Other names considered:
| Name | Feeling |
|---|---|
| ننھے قدم سنت کے ساتھ | gentle, best for the younger ones |
| سنت کا سفر | "journey"; fits the day map |
| میرا پیارا دن | very childlike |
| روشن دن | short, poetic |

## Logo — "one day"
File: `public/brand/logo.svg` (PNG icons in `public/brand/`: 512, 192, 180).
- A **dotted path** runs over a masjid dome from the **sun (right)** to the **crescent moon (left)**: one full day,
  right to left, the same way Urdu reads.
- Dome in cream, door in brand green, golden base and path = the "stars" the child collects.
- No text inside the icon, so it stays clear at small sizes.

## Colours
| Token | Hex | Use |
|---|---|---|
| Green | `#0f7a4f` | brand, headers, the masjid |
| Deep green | `#0a5a3a` | headings, Arabic duas |
| Gold | `#ffcf33` | stars, main buttons, rewards |
| Cream | `#fff4d6` | logo, soft panels |
| Success | `#2ecc71` | "go / correct" buttons |
| Soft red | `#ff6b6b` | "try again" (never harsh) |

Each stop has its own **sky gradient** for its time of day (sunrise orange, morning mint, water blue,
afternoon gold, night indigo), so a child who can't read yet can still tell where they are in the day.

## Type
- Urdu: **Noto Nastaliq Urdu** (bundled for offline use). Line height is 2.1 or more, because Nastaliq needs the room.
- English: **Nunito** (rounded and friendly for children). Arabic interface text: **Noto Naskh Arabic**.
- Arabic (duas, Quranic words): **Amiri**, with full harakat.

## Illustration
- **Main art: 3D** (Pixar-like, soft light, the same boy in every scene). See `IMAGE_PROMPTS.md`.
- **Book art, small:** the book's own 2D illustration sits small in a white "photo" frame beside the 3D scene, labelled «کتاب سے».
- Never depict the Prophet ﷺ or the Sahaba.

## Voice and tone
Short sentences, «آپ» form, encouraging. A wrong answer gets a gentle shake and «ایک بار پھر سوچیں 🙂»; no points are taken away.
