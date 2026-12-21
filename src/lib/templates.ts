export type TemplateKind =
  | 'gradient' | 'stars' | 'rain' | 'waves' | 'aurora'
  | 'particles' | 'geometric' | 'rays' | 'bubbles' | 'video';

export interface Template {
  id: string; nameAr: string; nameEn: string; kind: TemplateKind;
  bg: [string, string]; text: string; accent: string; sub: string;
  videoUrl?: string;
}

export const TEMPLATES: Template[] = [
  { id: 'emerald', nameAr: 'زمردي ذهبي', nameEn: 'Emerald Gold', kind: 'gradient',
    bg: ['#022c22', '#064e3b'], text: '#fffff0', accent: '#d4af37', sub: '#a7f3d0' },
  { id: 'night', nameAr: 'ليلي', nameEn: 'Night', kind: 'gradient',
    bg: ['#050508', '#1c1c2e'], text: '#ffffff', accent: '#d4af37', sub: '#9ca3af' },
  { id: 'ivory', nameAr: 'عاجي', nameEn: 'Ivory', kind: 'gradient',
    bg: ['#faf6ec', '#efe3c8'], text: '#1c1917', accent: '#047857', sub: '#78716c' },
  { id: 'mosque-video', nameAr: 'فيديو مسجد', nameEn: 'Mosque Video', kind: 'video',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#d4af37', sub: '#cbd5e1',
    videoUrl: 'https://assets.mixkit.co/videos/11922/11922-720.mp4' },
  { id: 'stars', nameAr: 'نجوم', nameEn: 'Stars', kind: 'stars',
    bg: ['#020617', '#0f172a'], text: '#ffffff', accent: '#facc15', sub: '#94a3b8' },
  { id: 'rain', nameAr: 'مطر', nameEn: 'Rain', kind: 'rain',
    bg: ['#0c1a2e', '#164e63'], text: '#ffffff', accent: '#7dd3fc', sub: '#bae6fd' },
  { id: 'waves', nameAr: 'أمواج البحر', nameEn: 'Ocean Waves', kind: 'waves',
    bg: ['#082f49', '#0e7490'], text: '#ffffff', accent: '#67e8f9', sub: '#a5f3fc' },
  { id: 'aurora', nameAr: 'شفق', nameEn: 'Aurora', kind: 'aurora',
    bg: ['#031712', '#134e4a'], text: '#ffffff', accent: '#5eead4', sub: '#99f6e4' },
  { id: 'gold-particles', nameAr: 'جسيمات ذهبية', nameEn: 'Gold Particles', kind: 'particles',
    bg: ['#120a02', '#292006'], text: '#fffbeb', accent: '#f59e0b', sub: '#fcd34d' },
  { id: 'geometric', nameAr: 'زخرفة إسلامية', nameEn: 'Islamic Geometric', kind: 'geometric',
    bg: ['#052e16', '#14532d'], text: '#ffffff', accent: '#d4af37', sub: '#bbf7d0' },
  { id: 'rays', nameAr: 'أشعة نور', nameEn: 'Light Rays', kind: 'rays',
    bg: ['#1c1005', '#451a03'], text: '#fffbeb', accent: '#fbbf24', sub: '#fde68a' },
  { id: 'bubbles', nameAr: 'فقاعات', nameEn: 'Bubbles', kind: 'bubbles',
    bg: ['#082f49', '#155e75'], text: '#ffffff', accent: '#a5f3fc', sub: '#cffafe' },
];
export const DEFAULT_TEMPLATE = TEMPLATES[0].id;
export function getTemplate(id: string): Template {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
