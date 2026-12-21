export interface Template {
  id: string; nameAr: string; nameEn: string;
  bg: [string, string]; text: string; accent: string; sub: string;
}
export const TEMPLATES: Template[] = [
  { id: 'emerald', nameAr: 'زمردي ذهبي', nameEn: 'Emerald Gold',
    bg: ['#022c22', '#064e3b'], text: '#fffff0', accent: '#d4af37', sub: '#a7f3d0' },
  { id: 'night', nameAr: 'ليلي', nameEn: 'Night',
    bg: ['#050508', '#1c1c2e'], text: '#ffffff', accent: '#d4af37', sub: '#9ca3af' },
  { id: 'ivory', nameAr: 'عاجي', nameEn: 'Ivory',
    bg: ['#faf6ec', '#efe3c8'], text: '#1c1917', accent: '#047857', sub: '#78716c' },
];
export const DEFAULT_TEMPLATE = TEMPLATES[0].id;
export function getTemplate(id: string): Template {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
