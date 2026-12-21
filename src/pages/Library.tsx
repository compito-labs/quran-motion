import { useEffect, useMemo, useRef, useState } from 'react';
import { Lang, t } from '../i18n';
import { Ayah, Selection, fetchSurah, loadSelection, saveSelection, searchSurahs } from '../lib/quran';
import { SurahMeta } from '../lib/surahs';
import { ayahAudioUrl, loadReciter } from '../lib/audio';

export default function Library({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<SurahMeta | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [sel, setSel] = useState<Selection | null>(null);
  const [saved, setSaved] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const queueRef = useRef<number[]>([]);

  const stop = () => {
    queueRef.current = [];
    audioRef.current?.pause();
    setPlaying(null);
  };
  useEffect(() => stop, []);

  const playNext = async () => {
    const next = queueRef.current.shift();
    if (next === undefined) { setPlaying(null); return; }
    const reciter = await loadReciter();
    const audio = audioRef.current ?? new Audio();
    audioRef.current = audio;
    audio.src = ayahAudioUrl(reciter, next);
    audio.onended = () => { void playNext(); };
    audio.onerror = () => { setError(true); stop(); };
    setPlaying(next);
    try { await audio.play(); } catch { setError(true); stop(); }
  };

  const playSelection = () => {
    if (!sel || !open) return;
    queueRef.current = ayahs
      .filter((a) => a.numberInSurah >= sel.from && a.numberInSurah <= sel.to)
      .map((a) => a.number);
    void playNext();
  };

  const results = useMemo(() => searchSurahs(query), [query]);

  useEffect(() => { loadSelection().then((s) => s && setSel(s)); }, []);

  const openSurah = async (meta: SurahMeta) => { stop();
    setOpen(meta); setAyahs([]); setError(false); setLoading(true); setSaved(false);
    try { setAyahs(await fetchSurah(meta.number)); }
    catch { setError(true); }
    finally { setLoading(false); }
  };

  const pick = (n: number) => {
    if (!open) return;
    setSaved(false);
    setSel((prev) => {
      if (!prev || prev.surah !== open.number || prev.from !== prev.to) {
        return { surah: open.number, from: n, to: n };
      }
      return { surah: open.number, from: Math.min(prev.from, n), to: Math.max(prev.from, n) };
    });
  };

  const confirm = async () => {
    if (!sel) return;
    try { await saveSelection(sel); setSaved(true); } catch { setError(true); }
  };

  if (!open) {
    return (
      <section className="pt-6">
        <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.library')}</h1>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(lang, 'library.search')}
          aria-label={t(lang, 'library.search')}
          className="mt-4 w-full rounded-full border border-gold/30 bg-night px-5 py-3 text-ivory outline-none placeholder:text-ivory/40 focus:border-gold"
        />
        {sel && (
          <p className="mt-3 text-sm text-gold">
            {t(lang, 'library.selected')}: {sel.surah} · {sel.from}–{sel.to}
          </p>
        )}
        <ul className="mt-4 divide-y divide-gold/10">
          {results.map((s) => (
            <li key={s.number}>
              <button onClick={() => openSurah(s)} className="flex w-full items-center justify-between py-3 text-start">
                <span>
                  <span className="font-arabic text-xl text-ivory">{s.name}</span>
                  <span className="block text-xs text-ivory/50">
                    {s.englishName} · {s.numberOfAyahs} {t(lang, 'library.ayahs')}
                  </span>
                </span>
                <span className="text-gold/70">{s.number}</span>
              </button>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="mt-6 text-ivory/60">{t(lang, 'library.noResults')}</p>}
      </section>
    );
  }

  const inRange = (n: number) => !!sel && sel.surah === open.number && n >= sel.from && n <= sel.to;

  return (
    <section className="pt-6">
      <button onClick={() => setOpen(null)} className="text-sm text-gold">← {t(lang, 'library.back')}</button>
      <h1 className="mt-2 font-arabic text-3xl text-gold">{open.name}</h1>
      <p className="mt-1 text-sm text-ivory/60">{t(lang, 'library.pickHint')}</p>
      {loading && <p className="mt-6 text-ivory/70">{t(lang, 'library.loading')}</p>}
      {error && <p role="alert" className="mt-6 text-red-300">{t(lang, 'library.error')}</p>}
      <div dir="rtl" className="mt-4 space-y-2">
        {ayahs.map((a) => (
          <button
            key={a.numberInSurah}
            onClick={() => pick(a.numberInSurah)}
            aria-pressed={inRange(a.numberInSurah)}
            className={`block w-full rounded-2xl border px-4 py-3 text-right ${
              playing === a.number ? 'border-gold bg-gold/30' : inRange(a.numberInSurah) ? 'border-gold bg-gold/15' : 'border-gold/15'
            }`}
          >
            <span className="font-arabic text-2xl leading-loose text-ivory">{a.text}</span>
            <span className="ms-2 text-sm text-gold">﴿{a.numberInSurah}﴾</span>
          </button>
        ))}
      </div>
      {sel && sel.surah === open.number && (
        <div className="sticky bottom-0 mt-4 flex items-center justify-between gap-3 bg-night/95 py-3 backdrop-blur">
          <span className="text-sm text-gold">
            {t(lang, 'library.selected')}: {sel.from}–{sel.to}
          </span>
          {playing === null ? (
            <button onClick={playSelection} className="rounded-full border border-gold px-5 py-2 text-gold">
              ▶ {t(lang, 'library.play')}
            </button>
          ) : (
            <button onClick={stop} className="rounded-full border border-gold px-5 py-2 text-gold">
              ■ {t(lang, 'library.stop')}
            </button>
          )}
          <button onClick={confirm} className="rounded-full bg-gold px-5 py-2 font-medium text-night">
            {saved ? t(lang, 'library.saved') : t(lang, 'library.confirm')}
          </button>
        </div>
      )}
    </section>
  );
}
