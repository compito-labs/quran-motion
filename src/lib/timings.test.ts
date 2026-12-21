import { describe, expect, it } from 'vitest';
import { hasWordTimings, wordAtTime, ChapterTiming } from './timings';

const timing: ChapterTiming = {
  audioUrl: 'https://example.com/112.mp3',
  verses: [
    { verseNumber: 1, from: 0, to: 2980, words: [
      { position: 1, from: 0, to: 430 }, { position: 2, from: 430, to: 700 },
      { position: 3, from: 700, to: 1680 }, { position: 4, from: 1680, to: 2915 } ] },
    { verseNumber: 2, from: 2980, to: 5510, words: [
      { position: 1, from: 2915, to: 3965 }, { position: 2, from: 3965, to: 5400 } ] },
  ],
  verseWords: { 1: ['قُلْ', 'هُوَ', 'ٱللَّهُ', 'أَحَدٌ'], 2: ['ٱللَّهُ', 'ٱلصَّمَدُ'] },
};
describe('wordAtTime', () => {
  it('tracks the exact word being recited', () => {
    expect(wordAtTime(timing, 100)).toEqual({ verseNumber: 1, wordIndex: 0 });
    expect(wordAtTime(timing, 1000)).toEqual({ verseNumber: 1, wordIndex: 2 });
    expect(wordAtTime(timing, 4500)).toEqual({ verseNumber: 2, wordIndex: 1 });
    expect(wordAtTime(timing, 9000)).toBeNull();
  });
  it('knows which reciters have timings', () => {
    expect(hasWordTimings('ar.alafasy')).toBe(true);
    expect(hasWordTimings('ar.ahmedajamy')).toBe(false);
  });
});
