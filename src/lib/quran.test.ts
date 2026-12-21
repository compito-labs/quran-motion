import { describe, expect, it } from 'vitest';
import { normalizeArabic, searchSurahs, validRange } from './quran';
import { SURAHS } from './surahs';

describe('surah metadata', () => {
  it('has 114 surahs and 6236 ayahs', () => {
    expect(SURAHS).toHaveLength(114);
    expect(SURAHS.reduce((n, s) => n + s.numberOfAyahs, 0)).toBe(6236);
  });
});
describe('search', () => {
  it('finds by Arabic name without diacritics', () => {
    expect(searchSurahs('الفاتحه')[0]?.number).toBe(1);
    expect(searchSurahs('الاخلاص')[0]?.number).toBe(112);
  });
  it('finds by number and English name', () => {
    expect(searchSurahs('36')[0]?.englishName).toBe('Yaseen');
    expect(searchSurahs('baqara')[0]?.number).toBe(2);
  });
});
describe('validRange', () => {
  it('accepts in-bounds and rejects out-of-bounds', () => {
    expect(validRange(112, 1, 4)).toBe(true);
    expect(validRange(112, 1, 5)).toBe(false);
    expect(validRange(2, 10, 5)).toBe(false);
    expect(validRange(999, 1, 1)).toBe(false);
  });
});
describe('normalizeArabic', () => {
  it('strips diacritics and unifies letters', () => {
    expect(normalizeArabic('ٱلْفَاتِحَةِ')).toBe('الفاتحه');
  });
});
