import { getSetting, setSetting } from './db';
import { SURAHS, SurahMeta } from './surahs';

export interface Ayah { number: number; numberInSurah: number; text: string }
export interface Selection { surah: number; from: number; to: number }

const API = 'https://api.alquran.cloud/v1';
export const EDITION = 'quran-uthmani';

/** Strip Arabic diacritics/tatweel and normalize letter variants for search. */
export function normalizeArabic(s: string): string {
  return s
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()
    .toLowerCase();
}

export function searchSurahs(query: string): SurahMeta[] {
  const q = normalizeArabic(query);
  if (!q) return SURAHS;
  return SURAHS.filter((s) =>
    normalizeArabic(s.name).includes(q) ||
    s.englishName.toLowerCase().includes(q) ||
    s.englishNameTranslation.toLowerCase().includes(q) ||
    String(s.number) === q
  );
}

export function validRange(surah: number, from: number, to: number): boolean {
  const meta = SURAHS.find((s) => s.number === surah);
  return !!meta && from >= 1 && to >= from && to <= meta.numberOfAyahs;
}

function validateAyahs(data: unknown, surah: number): Ayah[] {
  const meta = SURAHS.find((s) => s.number === surah);
  const ayahs = (data as { ayahs?: unknown })?.ayahs;
  if (!meta || !Array.isArray(ayahs) || ayahs.length !== meta.numberOfAyahs) {
    throw new Error('Unexpected Quran data');
  }
  return ayahs.map((a, i) => {
    const ayah = a as Partial<Ayah>;
    if (typeof ayah.text !== 'string' || ayah.numberInSurah !== i + 1) {
      throw new Error('Unexpected Quran data');
    }
    return { number: ayah.number ?? 0, numberInSurah: ayah.numberInSurah, text: ayah.text };
  });
}

/** Fetch a surah's Uthmani text, cached in IndexedDB after first load. */
export async function fetchSurah(surah: number): Promise<Ayah[]> {
  const key = `surah:${EDITION}:${surah}`;
  const cached = await getSetting<Ayah[]>(key).catch(() => undefined);
  if (cached) return validateAyahs({ ayahs: cached }, surah);
  const res = await fetch(`${API}/surah/${surah}/${EDITION}`);
  if (!res.ok) throw new Error(`Quran API ${res.status}`);
  const json = await res.json();
  const ayahs = validateAyahs(json.data, surah);
  await setSetting(key, ayahs).catch(() => undefined);
  return ayahs;
}

export async function saveSelection(sel: Selection): Promise<void> {
  if (!validRange(sel.surah, sel.from, sel.to)) throw new Error('Invalid selection');
  await setSetting('selection', sel);
}

export async function loadSelection(): Promise<Selection | undefined> {
  const sel = await getSetting<Selection>('selection').catch(() => undefined);
  return sel && validRange(sel.surah, sel.from, sel.to) ? sel : undefined;
}
