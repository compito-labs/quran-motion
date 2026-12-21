import { describe, expect, it } from 'vitest';
import { TEMPLATES, getTemplate } from './templates';

describe('templates', () => {
  it('offers many unique templates including a background video', () => {
    expect(TEMPLATES.length).toBeGreaterThanOrEqual(12);
    expect(new Set(TEMPLATES.map((t) => t.id)).size).toBe(TEMPLATES.length);
    const video = TEMPLATES.filter((t) => t.kind === 'video');
    expect(video.length).toBeGreaterThanOrEqual(1);
    expect(video[0].videoUrl).toMatch(/^https:\/\//);
  });
  it('falls back for unknown ids and keeps legacy ids', () => {
    expect(getTemplate('nope').id).toBe('emerald');
    for (const id of ['emerald', 'night', 'ivory']) {
      expect(getTemplate(id).id).toBe(id);
    }
  });
});
