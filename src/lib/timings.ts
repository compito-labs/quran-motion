import { getSetting, setSetting } from './db';

/** Our reciter ids → Quran.com recitation ids with word-level segments. */
export const QURAN_COM_RECITERS: Record<string, number> = {
  'ar.alafasy': 7,
  'ar.abdulbasitmurattal': 2,
  'ar.abdurrahmaansudais': 3,
  'ar.shaatree': 4,
  'ar.hanirifai': 5,
  'ar.husary': 6,
  'ar.minshawi': 9,
  'ar.saoodshuraym': 10,
};

export interface WordTiming { position: number; from: number; to: number }
export interface VerseTiming {
  verseNumber: number; from: number; to: number; words: WordTiming[];
}
export interface ChapterTiming {
  audioUrl: string;
  verses: VerseTiming[];
  /** Uthmani words per verse number, matching segment positions. */
  verseWords: Record<number, string[]>;
}

const API = 'https://api.quran.com/api/v4';

export function hasWordTimings(reciterId: string): boolean {
  return reciterId in QURAN_COM_RECITERS;
}

/** Fetch real word-by-word timings + chapter audio from Quran.com (cached). */
export async function fetchChapterTiming(reciterId: string, surah: number): Promise<ChapterTiming> {
  const quranComId = QURAN_COM_RECITERS[reciterId];
  if (!quranComId) throw new Error('No word timings for reciter');
  const key = `timing:${quranComId}:${surah}`;
  const cached = await getSetting<ChapterTiming>(key).catch(() => undefined);
  if (cached?.verses?.length) return cached;

  const [recRes, wordsRes] = await Promise.all([
    fetch(`${API}/chapter_recitations/${quranComId}/${surah}?segments=true`),
    fetch(`${API}/verses/by_chapter/${surah}?words=true&word_fields=text_uthmani&per_page=300`),
  ]);
  if (!recRes.ok || !wordsRes.ok) throw new Error('Quran.com API error');
  const rec = await recRes.json();
  const wordsJson = await wordsRes.json();

  const verses: VerseTiming[] = (rec.audio_file.timestamps as Array<{
    verse_key: string; timestamp_from: number; timestamp_to: number;
    segments: Array<[number, number, number]>;
  }>).map((ts) => ({
    verseNumber: Number(ts.verse_key.split(':')[1]),
    from: ts.timestamp_from,
    to: ts.timestamp_to,
    words: ts.segments.map(([position, from, to]) => ({ position, from, to })),
  }));

  const verseWords: Record<number, string[]> = {};
  for (const verse of wordsJson.verses as Array<{
    verse_number: number;
    words: Array<{ position: number; char_type_name: string; text_uthmani: string }>;
  }>) {
    verseWords[verse.verse_number] = verse.words
      .filter((w) => w.char_type_name === 'word')
      .sort((a, b) => a.position - b.position)
      .map((w) => w.text_uthmani);
  }

  const timing: ChapterTiming = { audioUrl: rec.audio_file.audio_url, verses, verseWords };
  if (!timing.audioUrl || verses.length === 0) throw new Error('Unexpected timing data');
  await setSetting(key, timing).catch(() => undefined);
  return timing;
}

/** Which word is being recited at chapter-audio time `ms` (null between verses). */
export function wordAtTime(
  timing: ChapterTiming, ms: number,
): { verseNumber: number; wordIndex: number } | null {
  const verse = timing.verses.find((v) => ms >= v.from && ms < v.to);
  if (!verse) return null;
  let wordIndex = verse.words.findIndex((w) => ms >= w.from && ms < w.to);
  if (wordIndex < 0) {
    wordIndex = verse.words.reduce((acc, w, i) => (ms >= w.from ? i : acc), 0);
  }
  return { verseNumber: verse.verseNumber, wordIndex };
}
