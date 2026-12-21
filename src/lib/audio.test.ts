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
