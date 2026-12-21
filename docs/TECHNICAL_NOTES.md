# TECHNICAL_NOTES
- Hash routing (no router dependency) so GitHub Pages and Capacitor work without server rewrites.
- vite `base: './'` for sub-path hosting.
- Placeholder pages say which phase enables them; they contain no dead buttons.
- Quran text must come from a verified dataset only (Phase 2); never AI-generated.
- Phase 2 data source: AlQuran Cloud API, quran-uthmani edition. Text is fetched and cached, never generated; responses are validated against bundled surah metadata before display.
- Phase 3 audio: per-ayah MP3s from cdn.islamic.network/quran/audio/128/{edition}/{globalAyah}.mp3; global ayah numbers come from the validated Phase 2 dataset.
- Phase 4 export: Islamic Network CDN has no CORS headers, so export audio uses EveryAyah per-ayah MP3s (Access-Control-Allow-Origin: *), decoded with WebAudio and mixed into the MediaRecorder stream. Export is real-time (takes as long as the recitation).
