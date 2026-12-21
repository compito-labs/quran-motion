import { describe, expect, it } from 'vitest';
import { isValidProject } from './projects';

const base = {
  id: '1', name: 'test', selection: { surah: 112, from: 1, to: 4 },
  reciterId: 'ar.alafasy', templateId: 'emerald', createdAt: 0, updatedAt: 0,
};
describe('isValidProject', () => {
  it('accepts a valid project', () => expect(isValidProject(base)).toBe(true));
  it('rejects bad selection, reciter or template', () => {
    expect(isValidProject({ ...base, selection: { surah: 112, from: 1, to: 9 } })).toBe(false);
    expect(isValidProject({ ...base, reciterId: 'ar.nope' })).toBe(false);
    expect(isValidProject({ ...base, templateId: 'nope' })).toBe(false);
  });
});
