import { describe, expect, it } from 'vitest';
import { dict, t } from './i18n';

describe('i18n', () => {
  it('has identical keys in ar and en', () => {
    expect(Object.keys(dict.ar).sort()).toEqual(Object.keys(dict.en).sort());
  });
  it('returns the requested language', () => {
    expect(t('en', 'nav.home')).toBe('Home');
    expect(t('ar', 'nav.home')).toBe('الرئيسية');
  });
  it('has no empty values', () => {
    for (const l of ['ar', 'en'] as const)
      for (const v of Object.values(dict[l])) expect(v.trim().length).toBeGreaterThan(0);
  });
});
