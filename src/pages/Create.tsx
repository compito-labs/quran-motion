import { useEffect, useRef, useState } from 'react';
import { Lang, t } from '../i18n';
import { Ayah, Selection, fetchSurah, loadSelection } from '../lib/quran';
import { SURAHS } from '../lib/surahs';
import { RECITERS, exportAudioUrl, loadReciter, saveReciter } from '../lib/audio';
import { TEMPLATES, getTemplate } from '../lib/templates';
import { drawBackground } from '../lib/background';
import { fetchChapterTiming, hasWordTimings, wordAtTime } from '../lib/timings';
import { getSetting, setSetting } from '../lib/db';
import { saveProject } from '../lib/projects';
import { encodeMp4, mp4Supported } from '../lib/mp4';

const W = 720, H = 1280;

// Real-time recording keeps background-video motion smooth. Prefer MP4
// (phones/social apps play it); fall back to WebM only if unsupported.
function pickRecorderMime(): { mime: string; ext: 'mp4' | 'webm' } {
  const candidates: Array<{ mime: string; ext: 'mp4' | 'webm' }> = [
    { mime: 'video/mp4;codecs=avc1.640028,mp4a.40.2', ext: 'mp4' },
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  return candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) ?? candidates[3];
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export default function Create({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sel, setSel] = useState<Selection | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [reciterId, setReciterId] = useState('');
  const [templateId, setTemplateId] = useState('emerald');
  const [current, setCurrent] = useState(0);
  const [busy, setBusy] = useState<'preview' | 'export' | null>(null);
  const [error, setError] = useState('');
  const [download, setDownload] = useState<string>('');
  const [downloadExt, setDownloadExt] = useState<'mp4' | 'webm'>('mp4');
  const [projectSaved, setProjectSaved] = useState(false);
  const stopRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const karaokeRef = useRef<{ verseNumber: number; words: string[]; active: number } | null>(null);
  const startRef = useRef(performance.now());
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  const overlayKeyRef = useRef('');

  const surah = sel ? SURAHS.find((s) => s.number === sel.surah) : undefined;
  const reciter = RECITERS.find((r) => r.id === reciterId);
  const passage = sel ? ayahs.filter((a) => a.numberInSurah >= sel.from && a.numberInSurah <= sel.to) : [];

  useEffect(() => {
    (async () => {
      const [s, r, tpl] = await Promise.all([
        loadSelection(), loadReciter(),
        getSetting<string>('template').catch(() => undefined),
      ]);
      setReciterId(r);
      if (tpl) setTemplateId(tpl);
      if (s) { setSel(s); try { setAyahs(await fetchSurah(s.surah)); } catch { setError(t(lang, 'library.error')); } }
    })();
    return () => { stopRef.current = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draw = (index: number, progress: number, fade = 1, time = (performance.now() - startRef.current) / 1000) => {
    const canvas = canvasRef.current;
    if (!canvas || !surah || passage.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const tpl = getTemplate(templateId);
    drawBackground(ctx, tpl, time, videoRef.current, imageRef.current);
    // Text overlay is cached on an offscreen canvas and only re-rendered
    // when the ayah / active word / template changes. Redrawing Arabic
    // text every frame was the main source of export lag on phones.
    const karaoke = karaokeRef.current;
    const key = [templateId, index, karaoke?.verseNumber ?? '', karaoke?.active ?? '',
      Math.round(fade * 10), reciterId, sel?.from, sel?.to].join('|');
    if (!overlayRef.current) {
      overlayRef.current = document.createElement('canvas');
      overlayRef.current.width = W; overlayRef.current.height = H;
    }
    if (overlayKeyRef.current !== key) {
      overlayKeyRef.current = key;
      const octx = overlayRef.current.getContext('2d')!;
      octx.clearRect(0, 0, W, H);
      drawOverlay(octx, tpl, index, fade);
    }
    ctx.drawImage(overlayRef.current, 0, 0);
    ctx.fillStyle = tpl.accent; ctx.globalAlpha = 0.85;
    ctx.fillRect(0, H - 10, W * progress, 10);
    ctx.globalAlpha = 1;
  };

  const drawOverlay = (ctx: CanvasRenderingContext2D, tpl: ReturnType<typeof getTemplate>, index: number, fade: number) => {
    if (!surah || passage.length === 0) return;
    ctx.strokeStyle = tpl.accent; ctx.globalAlpha = 0.25; ctx.lineWidth = 2;
    for (const r of [150, 210, 270]) {
      ctx.beginPath(); ctx.arc(W / 2, 300, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = tpl.accent;
    ctx.font = '64px Amiri, serif';
    ctx.fillText(surah.name, W / 2, 180);
    ctx.fillStyle = tpl.sub; ctx.font = '30px Tajawal, sans-serif';
    ctx.fillText(`${sel!.from} – ${sel!.to}`, W / 2, 235);
    const ayah = passage[Math.min(index, passage.length - 1)];
    const karaoke = karaokeRef.current;
    if (karaoke && karaoke.words.length > 0) {
      ctx.font = '58px Amiri, serif';
      const maxW = W - 110;
      const spaceW = ctx.measureText(' ').width;
      const rows: Array<Array<{ word: string; idx: number; w: number }>> = [[]];
      let rowW = 0;
      karaoke.words.forEach((word, idx) => {
        const w = ctx.measureText(word).width;
        if (rowW + w > maxW && rows[rows.length - 1].length > 0) { rows.push([]); rowW = 0; }
        rows[rows.length - 1].push({ word, idx, w });
        rowW += w + spaceW;
      });
      const lh = 104;
      rows.forEach((row, r) => {
        const totalW = row.reduce((n, c) => n + c.w, 0) + spaceW * (row.length - 1);
        let x = W / 2 + totalW / 2;
        const y = H / 2 - (rows.length * lh) / 2 + r * lh + lh / 2;
        for (const cell of row) {
          const active = cell.idx === karaoke.active;
          ctx.globalAlpha = active ? 1 : cell.idx < karaoke.active ? 0.55 : 0.3;
          ctx.fillStyle = active ? tpl.accent : tpl.text;
          ctx.font = active ? 'bold 66px Amiri, serif' : '58px Amiri, serif';
          ctx.textAlign = 'right';
          ctx.fillText(cell.word, x, y);
          x -= cell.w + spaceW;
        }
      });
      ctx.textAlign = 'center';
      ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = fade;
      ctx.fillStyle = tpl.text;
      ctx.font = '54px Amiri, serif';
      const lines = wrap(ctx, ayah.text, W - 120);
      const lh = 96;
      lines.forEach((line, i) => {
        ctx.fillText(line, W / 2, H / 2 - (lines.length * lh) / 2 + i * lh + lh / 2);
      });
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = tpl.accent; ctx.font = '36px Amiri, serif';
    ctx.fillText(`﴿${karaokeRef.current?.verseNumber ?? ayah.numberInSurah}﴾`, W / 2, H - 210);
    ctx.fillStyle = tpl.sub; ctx.font = '32px Tajawal, sans-serif';
    if (reciter) ctx.fillText(reciter.nameAr, W / 2, H - 140);
  };

  useEffect(() => {
    const tpl = getTemplate(templateId);
    if (tpl.kind === 'video' && tpl.videoUrl) {
      // Double-buffered playlist: next clip preloads while current plays,
      // so switching clips never shows a black frame.
      const playlist = tpl.videoUrls?.length ? tpl.videoUrls : [tpl.videoUrl];
      let clip = 0;
      const make = (src: string) => {
        const v = document.createElement('video');
        v.src = src; v.crossOrigin = 'anonymous';
        v.muted = true; v.playsInline = true; v.preload = 'auto';
        return v;
      };
      let currentVideo = make(playlist[0]);
      let nextVideo = make(playlist[1 % playlist.length]);
      videoRef.current = currentVideo;
      const advance = () => {
        clip = (clip + 1) % playlist.length;
        const incoming = nextVideo;
        const outgoing = currentVideo;
        incoming.currentTime = 0;
        void incoming.play().catch(() => undefined);
        // Switch only once the incoming clip can actually draw a frame.
        const check = () => {
          if (incoming.readyState >= 2) {
            videoRef.current = incoming;
            currentVideo = incoming;
            outgoing.pause();
            nextVideo = make(playlist[(clip + 1) % playlist.length]);
            currentVideo.onended = advance;
          } else {
            requestAnimationFrame(check);
          }
        };
        check();
      };
      currentVideo.onended = advance;
      void currentVideo.play().catch(() => undefined);
    } else {
      videoRef.current = null;
    }
    if (tpl.kind === 'image' && tpl.imageUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = tpl.imageUrl;
      imageRef.current = img;
    } else {
      imageRef.current = null;
    }
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      if (!busy && now - last > 33) {
        last = now;
        draw(current, passage.length ? current / passage.length : 0);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId, current, busy, ayahs, sel]);

  const loadBuffers = async (ctx: AudioContext): Promise<AudioBuffer[]> => {
    if (!sel) throw new Error('no selection');
    const buffers: AudioBuffer[] = [];
    for (const ayah of passage) {
      const url = exportAudioUrl(reciterId, sel.surah, ayah.numberInSurah);
      if (!url) throw new Error('reciter-not-exportable');
      const res = await fetch(url);
      if (!res.ok) throw new Error(`audio ${res.status}`);
      buffers.push(await ctx.decodeAudioData(await res.arrayBuffer()));
    }
    return buffers;
  };


  // During MP4 export frames are encoded faster than real time, so the
  // background video must be seeked to each frame's time; otherwise it
  // freezes and jumps (the lag seen in exported videos).
  const seekBackground = async (elapsed: number) => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration) || v.duration === 0) return;
    v.pause();
    const target = elapsed % v.duration;
    if (Math.abs(v.currentTime - target) < 0.01) return;
    await new Promise<void>((resolve) => {
      const done = () => { v.removeEventListener('seeked', done); resolve(); };
      v.addEventListener('seeked', done);
      v.currentTime = target;
      setTimeout(done, 500);
    });
  };

  const runTimed = async (mode: 'preview' | 'export') => {
    if (!sel) return;
    const timing = await fetchChapterTiming(reciterId, sel.surah);
    const first = timing.verses.find((v) => v.verseNumber === sel.from);
    const last = timing.verses.find((v) => v.verseNumber === sel.to);
    if (!first || !last) throw new Error('timing range missing');
    const ctx = new AudioContext();
    const res = await fetch(timing.audioUrl);
    if (!res.ok) throw new Error(`audio ${res.status}`);
    const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
    const offset = first.from / 1000;
    const duration = (last.to - first.from) / 1000;
    if (mode === 'export' && mp4Supported() && getTemplate(templateId).kind !== 'video') {
      const sliceCtx = new OfflineAudioContext(2, Math.ceil(duration * 44100), 44100);
      const sliceSrc = sliceCtx.createBufferSource();
      sliceSrc.buffer = buffer;
      sliceSrc.connect(sliceCtx.destination);
      sliceSrc.start(0, offset, duration);
      const sliced = await sliceCtx.startRendering();
      const blob = await encodeMp4({
        canvas: canvasRef.current!,
        duration,
        audio: sliced,
        drawFrame: async (elapsed) => {
          await seekBackground(elapsed);
          const chapterMs = first.from + elapsed * 1000;
          const at = wordAtTime(timing, chapterMs);
          if (at) {
            karaokeRef.current = {
              verseNumber: at.verseNumber,
              words: timing.verseWords[at.verseNumber] ?? [],
              active: at.wordIndex,
            };
          }
          draw(Math.max(0, (at?.verseNumber ?? sel.from) - sel.from),
               Math.min(1, elapsed / duration), 1, elapsed);
        },
      });
      karaokeRef.current = null;
      setDownloadExt('mp4');
      setDownload(URL.createObjectURL(blob));
      await ctx.close();
      return;
    }
    const destination = ctx.createMediaStreamDestination();
    let recorder: MediaRecorder | null = null;
    const chunks: Blob[] = [];
    if (mode === 'export') {
      const stream = new MediaStream([
        ...canvasRef.current!.captureStream(30).getVideoTracks(),
        ...destination.stream.getAudioTracks(),
      ]);
      const picked = pickRecorderMime();
      recorder = new MediaRecorder(stream, { mimeType: picked.mime, videoBitsPerSecond: 10_000_000 });
      setDownloadExt(picked.ext);
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      recorder.start(250);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    if (mode === 'export') src.connect(destination);
    const t0 = ctx.currentTime + 0.15;
    src.start(t0, offset, duration + 0.3);
    await new Promise<void>((resolve) => {
      const tick = () => {
        const elapsed = ctx.currentTime - t0;
        if (stopRef.current || elapsed >= duration + 0.25) { resolve(); return; }
        const chapterMs = first.from + Math.max(0, elapsed) * 1000;
        const at = wordAtTime(timing, chapterMs);
        if (at) {
          karaokeRef.current = {
            verseNumber: at.verseNumber,
            words: timing.verseWords[at.verseNumber] ?? [],
            active: at.wordIndex,
          };
          setCurrent(Math.max(0, at.verseNumber - sel.from));
        }
        draw(Math.max(0, (at?.verseNumber ?? sel.from) - sel.from),
             Math.min(1, Math.max(0, elapsed) / duration), 1);
        requestAnimationFrame(tick);
      };
      tick();
    });
    try { src.stop(); } catch { /* already stopped */ }
    karaokeRef.current = null;
    if (recorder) {
      await new Promise<void>((resolve) => {
        recorder!.onstop = () => resolve();
        recorder!.stop();
      });
      setDownload(URL.createObjectURL(new Blob(chunks, { type: recorder!.mimeType || 'video/mp4' })));
    }
    await ctx.close();
  };

  const run = async (mode: 'preview' | 'export') => {
    if (!sel || passage.length === 0 || busy) return;
    setBusy(mode); setError(''); setDownload(''); stopRef.current = false;
    try {
      if (hasWordTimings(reciterId)) {
        await runTimed(mode);
        return;
      }
      const ctx = new AudioContext();
      const buffers = await loadBuffers(ctx);
      const total = buffers.reduce((n, b) => n + b.duration, 0);
      if (mode === 'export' && mp4Supported() && getTemplate(templateId).kind !== 'video') {
        const concatCtx = new OfflineAudioContext(2, Math.ceil(total * 44100), 44100);
        let cursor = 0;
        const starts: number[] = [];
        for (const b of buffers) {
          const srcNode = concatCtx.createBufferSource();
          srcNode.buffer = b;
          srcNode.connect(concatCtx.destination);
          srcNode.start(cursor);
          starts.push(cursor);
          cursor += b.duration;
        }
        const joined = await concatCtx.startRendering();
        const blob = await encodeMp4({
          canvas: canvasRef.current!,
          duration: total,
          audio: joined,
          drawFrame: async (elapsed) => {
            await seekBackground(elapsed);
            let idx = starts.findIndex((st, i) => elapsed >= st && (i === starts.length - 1 || elapsed < starts[i + 1]));
            if (idx < 0) idx = 0;
            const fade = Math.min(1, Math.max(0, (elapsed - starts[idx]) / 0.5));
            draw(idx, Math.min(1, elapsed / total), fade, elapsed);
          },
        });
        setDownloadExt('mp4');
        setDownload(URL.createObjectURL(blob));
        await ctx.close();
        return;
      }
      const destination = ctx.createMediaStreamDestination();
      let recorder: MediaRecorder | null = null;
      const chunks: Blob[] = [];
      if (mode === 'export') {
        const stream = new MediaStream([
          ...canvasRef.current!.captureStream(30).getVideoTracks(),
          ...destination.stream.getAudioTracks(),
        ]);
        const picked = pickRecorderMime();
      recorder = new MediaRecorder(stream, { mimeType: picked.mime, videoBitsPerSecond: 10_000_000 });
      setDownloadExt(picked.ext);
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        recorder.start(250);
      }
      let at = ctx.currentTime + 0.15;
      const starts: number[] = [];
      for (const buffer of buffers) {
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(ctx.destination);
        if (mode === 'export') src.connect(destination);
        src.start(at);
        starts.push(at);
        at += buffer.duration;
      }
      const t0 = starts[0];
      await new Promise<void>((resolve) => {
        const tick = () => {
          const now = ctx.currentTime;
          const elapsed = now - t0;
          if (stopRef.current || elapsed >= total + 0.2) { resolve(); return; }
          let idx = starts.findIndex((s, i) => now >= s && (i === starts.length - 1 || now < starts[i + 1]));
          if (idx < 0) idx = 0;
          setCurrent(idx);
          const fade = Math.min(1, Math.max(0, (now - starts[idx]) / 0.5));
          draw(idx, Math.min(1, elapsed / total), fade);
          requestAnimationFrame(tick);
        };
        tick();
      });
      if (recorder) {
        await new Promise<void>((resolve) => {
          recorder!.onstop = () => resolve();
          recorder!.stop();
        });
        const blob = new Blob(chunks, { type: recorder!.mimeType || 'video/mp4' });
        setDownload(URL.createObjectURL(blob));
      }
      await ctx.close();
    } catch (e) {
      setError(e instanceof Error && e.message === 'reciter-not-exportable'
        ? t(lang, 'create.reciterNotExportable') : t(lang, 'create.error'));
    } finally {
      setBusy(null); setCurrent(0);
    }
  };

  if (!sel) {
    return (
      <section className="pt-10">
        <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.create')}</h1>
        <p className="mt-3 text-ivory/70">{t(lang, 'create.noSelection')}</p>
        <a href="#/library" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-medium text-night">
          {t(lang, 'nav.library')}
        </a>
      </section>
    );
  }

  return (
    <section className="pt-6">
      <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.create')}</h1>
      <p className="mt-1 text-sm text-ivory/60">
        {surah?.name} · {sel.from}–{sel.to} ({sel.to - sel.from + 1} {t(lang, 'library.ayahs')})
        {' · '}<a href="#/library" className="text-gold underline">{t(lang, 'create.changePassage')}</a>
      </p>
      <label className="mt-3 block text-sm text-ivory/70">
        {t(lang, 'create.stepReciter')}
        <select
          value={reciterId}
          onChange={(e) => { setReciterId(e.target.value); void saveReciter(e.target.value).catch(() => undefined); }}
          className="mt-1 w-full rounded-2xl border border-gold/30 bg-night px-4 py-3 text-ivory"
        >
          {RECITERS.map((r) => (
            <option key={r.id} value={r.id}>{r.nameAr}</option>
          ))}
        </select>
      </label>
      <p className="mt-4 text-sm font-medium text-gold">{t(lang, 'create.stepTemplate')}</p>
      <div className="sticky top-0 z-10 -mx-5 bg-night/95 px-5 pb-2 pt-2 backdrop-blur">
        <canvas
          ref={canvasRef} width={W} height={H}
          className="mx-auto aspect-[9/16] max-h-[46vh] w-auto max-w-full rounded-3xl border border-gold/20"
        />
      </div>
      <div
        className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]"
        role="radiogroup" aria-label={t(lang, 'nav.templates')}
      >
        {TEMPLATES.map((tpl) => (
          <button
            key={tpl.id} role="radio" aria-checked={templateId === tpl.id}
            onClick={() => { setTemplateId(tpl.id); setProjectSaved(false); void setSetting('template', tpl.id).catch(() => undefined); }}
            className={`w-20 shrink-0 snap-start overflow-hidden rounded-2xl border text-start ${
              templateId === tpl.id ? 'border-gold ring-2 ring-gold/60' : 'border-gold/20'
            }`}
          >
            {tpl.kind === 'image' && tpl.imageUrl ? (
              <img src={tpl.imageUrl} alt="" loading="lazy" className="aspect-[9/16] w-full object-cover" />
            ) : tpl.kind === 'video' && tpl.videoUrl ? (
              <span className="relative block aspect-[9/16] w-full"
                style={{ background: `linear-gradient(180deg, ${tpl.bg[0]}, ${tpl.bg[1]})` }}>
                <span className="absolute inset-0 flex items-center justify-center text-2xl text-gold">▶</span>
              </span>
            ) : (
              <span
                className="flex aspect-[9/16] w-full items-center justify-center font-arabic text-2xl"
                style={{ background: `linear-gradient(180deg, ${tpl.bg[0]}, ${tpl.bg[1]})`, color: tpl.accent }}
              >
                ﴿ ﴾
              </span>
            )}
            <span className="block truncate bg-night px-2 py-1.5 text-[11px] text-ivory">
              {lang === 'ar' ? tpl.nameAr : tpl.nameEn}
            </span>
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mt-3 text-red-300">{error}</p>}
      <div className="sticky bottom-0 z-10 -mx-5 mt-4 flex flex-wrap gap-2 bg-night/95 px-5 py-3 backdrop-blur">
        <button
          onClick={() => void run('preview')} disabled={!!busy || passage.length === 0}
          className="rounded-full border border-gold px-5 py-2 text-gold disabled:opacity-40"
        >
          ▶ {t(lang, 'create.preview')}
        </button>
        <button
          onClick={() => void run('export')} disabled={!!busy || passage.length === 0}
          className="rounded-full bg-gold px-5 py-2 font-medium text-night disabled:opacity-40"
        >
          {busy === 'export' ? t(lang, 'create.exporting') : t(lang, 'create.export')}
        </button>
        <button
          onClick={async () => {
            if (!sel || !surah) return;
            try {
              await saveProject({
                name: `${surah.name} ${sel.from}-${sel.to}`,
                selection: sel, reciterId, templateId,
              });
              setProjectSaved(true);
            } catch { setError(t(lang, 'projects.error')); }
          }}
          disabled={!!busy}
          className="rounded-full border border-gold px-5 py-2 text-gold disabled:opacity-40"
        >
          {projectSaved ? t(lang, 'library.saved') : t(lang, 'create.saveProject')}
        </button>
        {busy && (
          <button onClick={() => { stopRef.current = true; }} className="rounded-full border border-red-300 px-5 py-2 text-red-300">
            ■ {t(lang, 'library.stop')}
          </button>
        )}
      </div>
      {download && (
        <a href={download} download={`quran-motion-${sel.surah}-${sel.from}-${sel.to}.${downloadExt}`}
           className="mt-4 inline-block rounded-full bg-emerald-600 px-6 py-3 font-medium text-white">
          ⬇ {t(lang, 'create.download')}
        </a>
      )}
    </section>
  );
}
