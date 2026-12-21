<div align="center">

<img src="public/icons/icon-512.png" width="120" alt="Quran Motion logo" />

# Quran Motion — قرآن موشن

**حوّل التلاوة إلى فيديو عمودي، كلمةً بكلمة مع صوت القارئ**

Turn Quran recitation into vertical videos with word-by-word karaoke highlighting.

### ▶️ [افتح التطبيق — Open the app](https://compito-labs.github.io/quran-motion/)

[![Live App](https://img.shields.io/badge/Live%20App-compito--labs.github.io-047857?style=for-the-badge)](https://compito-labs.github.io/quran-motion/)
[![Version](https://img.shields.io/badge/version-1.0.0-d4af37?style=for-the-badge)](docs/CHANGELOG.md)
[![PWA](https://img.shields.io/badge/PWA-installable-022c22?style=for-the-badge)](https://compito-labs.github.io/quran-motion/)

</div>

---

## ✨ المميزات — Features

- 📖 **المصحف كاملاً** — 114 سورة، بحث بالاسم العربي (بدون تشكيل) أو الإنجليزية أو الرقم، ونص بالرسم العثماني من مصدر موثوق.
- 🔢 **عدد آيات باختيارك** — آية واحدة، 3، 5، 10، السورة كاملة، أو مجال من/إلى.
- 🎙️ **20 قارئاً** — العفاسي، عبد الباسط، الحصري، المنشاوي، السديس، الشريم، المعيقلي وغيرهم، وكلهم يعمل صوتهم في المعاينة والتصدير.
- 🎤 **كلمات تمشي مع القارئ تماماً** — توقيتات حقيقية لكل كلمة، الكلمة الجارية تتظلّل في لحظتها، ولا تظهر إلا الآية الجارية.
- 🎨 **24 قالباً** — فيديوهات مسجد خلفية، صور خلفية، خلفيات متحركة (نجوم، مطر، أمواج، زخرفة إسلامية…) وتدرّجات.
- 🎬 **تصدير فيديو عمودي 720×1280** بالصوت، جاهز للنشر.
- 💾 **مشاريعي** — احفظ إعداداتك وارجع لها في أي وقت.
- 📱 **قابل للتثبيت** — PWA يعمل على الهاتف كتطبيق، بواجهة عربية RTL وإنجليزية.

## 🚀 الاستعمال — How to use

1. افتح [التطبيق](https://compito-labs.github.io/quran-motion/) واختر السورة وعدد الآيات من **المصحف**.
2. اختر القارئ من **القرّاء** (أو من نفس صفحة الإنشاء).
3. في **إنشاء فيديو**: اختر القالب، عاين الكلمات وهي تمشي مع الصوت، ثم **صدّر الفيديو**.
4. لتثبيته على هاتفك: زر «ثبّت التطبيق» في الصفحة الرئيسية، أو «إضافة إلى الشاشة الرئيسية» من قائمة المتصفح.

## 📦 APK — تطبيق أندرويد

يبنى ملف APK عبر GitHub Actions (Capacitor). بعد تفعيل الـ workflow في تبويب **Actions** وتشغيل **Build Android APK**، يظهر الملف `quran-motion-apk` في Artifacts جاهزاً للتحميل والتثبيت.

## 🛠️ التقنيات — Tech stack

| | |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| Quran text | [AlQuran Cloud](https://alquran.cloud) — `quran-uthmani` edition, validated + cached |
| Word timings | [Quran.com API](https://api.quran.com) — real per-word segments |
| Recitation audio | Islamic Network CDN + EveryAyah (export) |
| Video export | Canvas 720×1280 + WebAudio + MediaRecorder (WebM) |
| Storage | IndexedDB (settings, cache, projects) |
| Hosting | GitHub Pages · PWA (manifest + service worker) |

## 💻 التطوير محلياً — Local development

```bash
npm install
npm run dev     # development server
npm test        # unit tests (Vitest)
npm run build   # production build
```

## 📁 بنية المشروع — Project structure

```
src/
  pages/      Home · Library · Reciters · Create · Projects · Settings
  lib/        quran.ts (text+search) · timings.ts (word karaoke)
              audio.ts (reciters) · templates.ts · background.ts
              projects.ts · db.ts (IndexedDB)
docs/         PROJECT_STATE · CHANGELOG · TECHNICAL_NOTES
public/       manifest.webmanifest · sw.js · icons/
```

## 🙏 المصادر — Credits

- نص القرآن بالرسم العثماني: AlQuran Cloud
- توقيتات الكلمات: Quran.com
- التلاوات: Islamic Network / EveryAyah
- فيديوهات الخلفية: Mixkit · الصور: Unsplash

> نص القرآن لا يُولَّد أبداً بالذكاء الاصطناعي؛ يأتي دائماً من مصدر موثوق ويُتحقق منه قبل العرض.

---

<div align="center">

**[▶️ جرّب Quran Motion الآن](https://compito-labs.github.io/quran-motion/)**

صُنع بـ ❤️ في ندرومة، الجزائر 🇩🇿

</div>
