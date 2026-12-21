import { describe, expect, it } from 'vitest';
import { RECITERS, ayahAudioUrl } from './audio';

describe('reciters', () => {
  it('has unique curated editions', () => {
    expect(new Set(RECITERS.map((r) => r.id)).size).toBe(RECITERS.length);
    expect(RECITERS.length).toBeGreaterThanOrEqual(10);
  });
  it('builds CDN urls and rejects invalid input', () => {
    expect(ayahAudioUrl('ar.alafasy', 6222)).toBe(
      'https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3'
    );
    expect(() => ayahAudioUrl('ar.unknown', 1)).toThrow();
    expect(() => ayahAudioUrl('ar.alafasy', 6237)).toThrow();
  });
});
import { exportAudioUrl } from './audio';
describe('exportAudioUrl', () => {
  it('builds EveryAyah urls with padded numbers', () => {
    expect(exportAudioUrl('ar.alafasy', 112, 1)).toBe(
      'https://everyayah.com/data/Alafasy_128kbps/112001.mp3'
    );
    expect(exportAudioUrl('ar.husary', 2, 255)).toBe(
      'https://everyayah.com/data/Husary_128kbps/002255.mp3'
    );
  });
  it('returns null without a verified folder', () => {
    expect(exportAudioUrl('ar.unknown', 112, 1)).toBeNull();
  });
});
describe('all reciters exportable', () => {
  it('every reciter has an export audio url', () => {
    for (const r of RECITERS) {
      expect(exportAudioUrl(r.id, 112, 1), r.id).toMatch(/^https:\/\/everyayah\.com\//);
    }
  });
});
