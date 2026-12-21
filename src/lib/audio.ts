import { getSetting, setSetting } from './db';

export interface Reciter { id: string; nameAr: string; nameEn: string }

/** Per-ayah audio editions from AlQuran Cloud (verified 2026-12-21). */
export const RECITERS: Reciter[] = [
  { id: 'ar.alafasy', nameAr: 'مشاري راشد العفاسي', nameEn: 'Mishary Alafasy' },
  { id: 'ar.abdulbasitmurattal', nameAr: 'عبد الباسط عبد الصمد (مرتل)', nameEn: 'Abdul Basit (Murattal)' },
  { id: 'ar.husary', nameAr: 'محمود خليل الحصري', nameEn: 'Mahmoud Khalil Al-Husary' },
  { id: 'ar.minshawi', nameAr: 'محمد صديق المنشاوي', nameEn: 'Mohamed Siddiq El-Minshawi' },
  { id: 'ar.abdurrahmaansudais', nameAr: 'عبد الرحمن السديس', nameEn: 'Abdurrahman As-Sudais' },
  { id: 'ar.saoodshuraym', nameAr: 'سعود الشريم', nameEn: 'Saood Ash-Shuraym' },
  { id: 'ar.mahermuaiqly', nameAr: 'ماهر المعيقلي', nameEn: 'Maher Al-Muaiqly' },
  { id: 'ar.ahmedajamy', nameAr: 'أحمد بن علي العجمي', nameEn: 'Ahmed ibn Ali al-Ajamy' },
  { id: 'ar.shaatree', nameAr: 'أبو بكر الشاطري', nameEn: 'Abu Bakr Ash-Shaatree' },
  { id: 'ar.hudhaify', nameAr: 'علي الحذيفي', nameEn: 'Ali Al-Hudhaify' },
  { id: 'ar.hanirifai', nameAr: 'هاني الرفاعي', nameEn: 'Hani Ar-Rifai' },
  { id: 'ar.ibrahimakhbar', nameAr: 'إبراهيم الأخضر', nameEn: 'Ibrahim Al-Akhdar' },
];

export const DEFAULT_RECITER = RECITERS[0].id;

/** Global ayah number (1..6236) → per-ayah MP3 on the Islamic Network CDN. */
export function ayahAudioUrl(reciterId: string, globalAyah: number, bitrate = 128): string {
  if (!RECITERS.some((r) => r.id === reciterId)) throw new Error('Unknown reciter');
  if (globalAyah < 1 || globalAyah > 6236) throw new Error('Ayah out of range');
  return `https://cdn.islamic.network/quran/audio/${bitrate}/${reciterId}/${globalAyah}.mp3`;
}

export async function loadReciter(): Promise<string> {
  const id = await getSetting<string>('reciter').catch(() => undefined);
  return id && RECITERS.some((r) => r.id === id) ? id : DEFAULT_RECITER;
}

export async function saveReciter(id: string): Promise<void> {
  if (!RECITERS.some((r) => r.id === id)) throw new Error('Unknown reciter');
  await setSetting('reciter', id);
}
