import { getSetting, setSetting } from './db';

export interface Reciter { id: string; nameAr: string; nameEn: string; everyAyah?: string }

/** Per-ayah audio editions from AlQuran Cloud (verified 2026-12-21). */
export const RECITERS: Reciter[] = [
  { id: 'ar.alafasy', everyAyah: 'Alafasy_128kbps', nameAr: 'مشاري راشد العفاسي', nameEn: 'Mishary Alafasy' },
  { id: 'ar.abdulbasitmurattal', everyAyah: 'Abdul_Basit_Murattal_192kbps', nameAr: 'عبد الباسط عبد الصمد (مرتل)', nameEn: 'Abdul Basit (Murattal)' },
  { id: 'ar.husary', everyAyah: 'Husary_128kbps', nameAr: 'محمود خليل الحصري', nameEn: 'Mahmoud Khalil Al-Husary' },
  { id: 'ar.minshawi', everyAyah: 'Minshawy_Murattal_128kbps', nameAr: 'محمد صديق المنشاوي', nameEn: 'Mohamed Siddiq El-Minshawi' },
  { id: 'ar.abdurrahmaansudais', everyAyah: 'Abdurrahmaan_As-Sudais_192kbps', nameAr: 'عبد الرحمن السديس', nameEn: 'Abdurrahman As-Sudais' },
  { id: 'ar.saoodshuraym', everyAyah: 'Saood_ash-Shuraym_128kbps', nameAr: 'سعود الشريم', nameEn: 'Saood Ash-Shuraym' },
  { id: 'ar.mahermuaiqly', everyAyah: 'MaherAlMuaiqly128kbps', nameAr: 'ماهر المعيقلي', nameEn: 'Maher Al-Muaiqly' },
  { id: 'ar.ahmedajamy', nameAr: 'أحمد بن علي العجمي', nameEn: 'Ahmed ibn Ali al-Ajamy' },
  { id: 'ar.shaatree', everyAyah: 'Abu_Bakr_Ash-Shaatree_128kbps', nameAr: 'أبو بكر الشاطري', nameEn: 'Abu Bakr Ash-Shaatree' },
  { id: 'ar.hudhaify', everyAyah: 'Hudhaify_128kbps', nameAr: 'علي الحذيفي', nameEn: 'Ali Al-Hudhaify' },
  { id: 'ar.hanirifai', everyAyah: 'Hani_Rifai_192kbps', nameAr: 'هاني الرفاعي', nameEn: 'Hani Ar-Rifai' },
  { id: 'ar.ibrahimakhbar', everyAyah: 'Ibrahim_Akhdar_32kbps', nameAr: 'إبراهيم الأخضر', nameEn: 'Ibrahim Al-Akhdar' },
  { id: 'ar.abdullahbasfar', nameAr: 'عبد الله بصفر', nameEn: 'Abdullah Basfar' },
  { id: 'ar.muhammadayyoub', nameAr: 'محمد أيوب', nameEn: 'Muhammad Ayyoub' },
  { id: 'ar.muhammadjibreel', nameAr: 'محمد جبريل', nameEn: 'Muhammad Jibreel' },
  { id: 'ar.husarymujawwad', nameAr: 'الحصري (مجوّد)', nameEn: 'Husary (Mujawwad)' },
  { id: 'ar.minshawimujawwad', nameAr: 'المنشاوي (مجوّد)', nameEn: 'Minshawi (Mujawwad)' },
  { id: 'ar.abdulbasitmujawwad', nameAr: 'عبد الباسط (مجوّد)', nameEn: 'Abdul Basit (Mujawwad)' },
  { id: 'ar.nasseralqatami', nameAr: 'ناصر القطامي', nameEn: 'Nasser Al-Qatami' },
  { id: 'ar.yasseraldossari', nameAr: 'ياسر الدوسري', nameEn: 'Yasser Ad-Dossari' },
  { id: 'ar.faresabbad', nameAr: 'فارس عباد', nameEn: 'Fares Abbad' },
  { id: 'ar.salahalbudair', nameAr: 'صلاح البدير', nameEn: 'Salah Al-Budair' },
  { id: 'ar.adilkalbani', nameAr: 'عادل الكلباني', nameEn: 'Adil Al-Kalbani' },
  { id: 'ar.muhammadalluhaidan', nameAr: 'محمد اللحيدان', nameEn: 'Muhammad Al-Luhaidan' },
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

/**
 * CORS-enabled per-ayah MP3 (EveryAyah) used for in-browser video export.
 * Returns null for reciters without a verified EveryAyah folder.
 */
export function exportAudioUrl(reciterId: string, surah: number, ayahInSurah: number): string | null {
  const reciter = RECITERS.find((r) => r.id === reciterId);
  if (!reciter?.everyAyah) return null;
  const pad = (n: number) => String(n).padStart(3, '0');
  return `https://everyayah.com/data/${reciter.everyAyah}/${pad(surah)}${pad(ayahInSurah)}.mp3`;
}
