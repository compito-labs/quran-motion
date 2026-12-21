# CHANGELOG
## 0.1.0
- Phase 1 foundation: shell, theme, i18n (ar/en), IndexedDB settings, first test

## 0.2.0
- Phase 2 Quran library: 114-surah list with Arabic/English/number search, Uthmani text fetched from AlQuran Cloud (quran-uthmani) with IndexedDB cache and response validation, tap-to-select ayah range persisted on device, unit tests

## 0.3.0
- Phase 3 reciters & audio: 12 curated per-ayah reciter editions (AlQuran Cloud / Islamic Network CDN), reciter selection persisted, sequential playback of the selected passage with current-ayah highlighting and stop control

## 0.4.0
- Phase 4 create video: 720x1280 canvas scene (surah title, ayah text with fade, reciter, progress bar), 3 templates (emerald/night/ivory), synced preview, real-time WebM export with recitation audio via MediaRecorder + WebAudio (EveryAyah CORS audio)

## 0.5.0
- Phase 5 projects: IndexedDB v2 projects store, save current setup as a project from Create, list/open/delete projects (open restores selection, reciter and template)

## 0.6.0
- Template gallery: 12 templates with animated canvas backgrounds (stars, rain, waves, aurora, gold particles, Islamic geometric, light rays, bubbles) plus a mosque background-video template; gallery picker with live previews
