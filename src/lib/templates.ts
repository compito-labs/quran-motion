export type TemplateKind =
  | 'gradient' | 'stars' | 'rain' | 'waves' | 'aurora'
  | 'particles' | 'geometric' | 'rays' | 'bubbles' | 'video' | 'image';

export interface Template {
  id: string; nameAr: string; nameEn: string; kind: TemplateKind;
  bg: [string, string]; text: string; accent: string; sub: string;
  videoUrl?: string;
  videoUrls?: string[];
  imageUrl?: string;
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
    videoUrl: 'https://assets.mixkit.co/videos/11922/11922-720.mp4',
    videoUrls: ['https://assets.mixkit.co/videos/11922/11922-720.mp4',
      'https://assets.mixkit.co/videos/11926/11926-720.mp4',
      'https://assets.mixkit.co/videos/15694/15694-720.mp4',
      'https://assets.mixkit.co/videos/17255/17255-720.mp4',
      'https://assets.mixkit.co/videos/20830/20830-720.mp4'] },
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
  { id: 'mosque-video-2', nameAr: 'فيديو مسجد 2', nameEn: 'Mosque Video 2', kind: 'video',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#d4af37', sub: '#cbd5e1',
    videoUrl: 'https://assets.mixkit.co/videos/11926/11926-720.mp4' },
  { id: 'mosque-video-3', nameAr: 'فيديو مسجد 3', nameEn: 'Mosque Video 3', kind: 'video',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#5eead4', sub: '#cbd5e1',
    videoUrl: 'https://assets.mixkit.co/videos/15694/15694-720.mp4' },
  { id: 'mosque-video-4', nameAr: 'فيديو مسجد 4', nameEn: 'Mosque Video 4', kind: 'video',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#facc15', sub: '#cbd5e1',
    videoUrl: 'https://assets.mixkit.co/videos/17255/17255-720.mp4' },
  { id: 'mosque-video-5', nameAr: 'فيديو مسجد 5', nameEn: 'Mosque Video 5', kind: 'video',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#d4af37', sub: '#cbd5e1',
    videoUrl: 'https://assets.mixkit.co/videos/20830/20830-720.mp4' },
  { id: 'img-mosque', nameAr: 'صورة مسجد', nameEn: 'Mosque Photo', kind: 'image',
    bg: ['#0a0f1e', '#132038'], text: '#ffffff', accent: '#d4af37', sub: '#e2e8f0',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=720&q=80' },
  { id: 'img-mountains', nameAr: 'صورة جبال', nameEn: 'Mountains Photo', kind: 'image',
    bg: ['#0f172a', '#1e3a5f'], text: '#ffffff', accent: '#7dd3fc', sub: '#e0f2fe',
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=720&q=80' },
  { id: 'img-forest', nameAr: 'صورة غابة', nameEn: 'Forest Photo', kind: 'image',
    bg: ['#052e16', '#14532d'], text: '#ffffff', accent: '#86efac', sub: '#dcfce7',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=720&q=80' },
  { id: 'img-beach', nameAr: 'صورة بحر', nameEn: 'Sea Photo', kind: 'image',
    bg: ['#082f49', '#0e7490'], text: '#ffffff', accent: '#67e8f9', sub: '#cffafe',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=720&q=80' },
  { id: 'img-stars', nameAr: 'صورة سماء نجوم', nameEn: 'Starry Sky Photo', kind: 'image',
    bg: ['#020617', '#1e1b4b'], text: '#ffffff', accent: '#facc15', sub: '#e0e7ff',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=720&q=80' },
  { id: 'img-sunset', nameAr: 'صورة غروب', nameEn: 'Sunset Photo', kind: 'image',
    bg: ['#451a03', '#7c2d12'], text: '#fffbeb', accent: '#fbbf24', sub: '#fef3c7',
    imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=720&q=80' },
  { id: 'img-lake', nameAr: 'صورة بحيرة', nameEn: 'Lake Photo', kind: 'image',
    bg: ['#0c2d3e', '#164e63'], text: '#ffffff', accent: '#a5f3fc', sub: '#e0f2fe',
    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=720&q=80' },
  { id: 'img-fog', nameAr: 'صورة ضباب', nameEn: 'Fog Photo', kind: 'image',
    bg: ['#1f2937', '#374151'], text: '#ffffff', accent: '#d4af37', sub: '#e5e7eb',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=720&q=80' },
];
export const DEFAULT_TEMPLATE = TEMPLATES[0].id;
export function getTemplate(id: string): Template {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
