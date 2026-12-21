# PROJECT_STATE
## Done
### Karaoke + more templates (2026-12-21)
- Quran.com word segments drive karaoke highlighting; chapter audio sliced to selection
- Library ayah-count controls; 24 templates (video, photo, animated, gradient)
- 18 unit tests + build pass
### Template gallery (2026-12-21)
- 12 templates: 3 gradients, 8 animated canvas backgrounds, 1 background-video (Mixkit, CORS) drawn cover-fit under a dark overlay
- Gallery picker with previews in Create; choice persisted and saved in projects
### Phase 5 – Projects (built & tested 2026-12-21)
- IndexedDB upgraded to v2 with a projects store (settings preserved)
- Save from Create; Projects page lists, opens (restores selection/reciter/template) and deletes
- 14 unit tests + production build pass
### Phase 4 – Create video (built & tested 2026-12-21)
- Canvas 720x1280 scene with 3 templates; ayah-by-ayah fade synced to decoded audio durations
- Preview + WebM export (MediaRecorder, canvas stream + WebAudio destination); download link
- Export audio from EveryAyah (CORS-enabled); Ajamy has no verified folder and shows a clear message
- 12 unit tests + production build pass; export itself needs a real-browser check
### Phase 3 – Reciters & audio (built & tested 2026-12-21)
- 12 curated per-ayah reciters; choice persisted in IndexedDB
- Library plays the selected ayah range sequentially (CDN MP3 per ayah), highlights the playing ayah, stop control, error state
- 10 unit tests + production build pass
### Phase 2 – Quran library (built & tested 2026-12-21)
- 114-surah metadata bundled (AlQuran Cloud /v1/meta); search by Arabic name (diacritic-insensitive), English name, or number
- Surah text fetched at runtime from AlQuran Cloud quran-uthmani edition, validated (ayah count/order), cached in IndexedDB
- Tap first/last ayah to select a passage; selection persisted in IndexedDB
- npm install, vitest (8 tests) and production build all pass
### Phase 1
- Vite + React + TS + Tailwind scaffold, emerald/black/gold theme, Amiri + Tajawal fonts
- Hash-routed shell with 7 sections, RTL/LTR switch (ar default, en), bottom nav
- IndexedDB settings store (language persisted)
- Vitest: src/i18n.test.ts
## Structure
src/{App.tsx,i18n.ts,lib/{db,useHashRoute}.ts,pages/{Home,Soon,Settings}.tsx}
## Commands
npm install · npm run dev · npm test · npm run build
## Known / unverified
- Fonts load from Google Fonts (needs self-hosting for offline PWA, Phase 7)
## Remaining
Phases 6–9 per master prompt
## Next
Phase 6: polish — settings, about/attribution, error and empty states review
