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

## 0.7.0
- Word-by-word karaoke: real word timings from Quran.com for 8 reciters; only the current ayah shows, current word highlighted as it is recited, in preview and export (chapter audio sliced to the selected range)
- Ayah count controls: quick counts (1/3/5/10), whole surah, from/to inputs with live count
- More templates: 5 mosque background videos and 8 background-photo templates (24 total)

## 0.8.0
- Professional mobile Create layout: sticky preview on top, horizontal snap template strip, sticky bottom controls
- Performance: gallery videos no longer autoplay (main lag source), idle redraw throttled to 30fps, background video template plays a 5-clip playlist instead of looping one clip
- 12 more reciters (24 total)

## 0.9.0
- Fix reciter audio in export: every listed reciter now has verified EveryAyah audio (20 reciters); removed 4 reciters whose audio could not be exported
- Organized Create page into numbered steps with inline reciter picker and change-passage link

## 1.0.0
- Fix black frame between background clips: double-buffered playlist, switch only when next clip can draw
- Professional branding: logo/icons, redesigned home with steps, header logo
- Installable PWA: manifest, service worker (app-shell cache), install button

## 1.1.0
- MP4 export (H.264 + AAC via WebCodecs + mp4-muxer): playable on phones and shareable on social apps; frame-stepped encoding, faster than real time; WebM fallback when unsupported

## 1.1.1
- Fix exported video lag/jumps: background video is seeked frame-by-frame during MP4 encode; bitrate raised to 10 Mbps

## 1.1.2
- Video-background templates export in real time as MP4 (MediaRecorder H.264) for smooth motion; seeking remote video per frame caused lag. Image/animated templates keep fast WebCodecs MP4.

## 1.2.0
- Performance: cached text overlay (Arabic text re-rendered only when ayah/word changes) — fixes export lag
- UI: modern 5-item bottom navigation with icons, polished surfaces
