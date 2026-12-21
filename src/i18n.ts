export type Lang = 'ar' | 'en';

export const dict = {
  ar: {
    'app.name': 'قرآن موشن',
    'nav.home': 'الرئيسية',
    'nav.create': 'إنشاء فيديو',
    'nav.library': 'المصحف',
    'nav.reciters': 'القرّاء',
    'nav.templates': 'القوالب',
    'nav.projects': 'مشاريعي',
    'nav.settings': 'الإعدادات',
    'home.title': 'حوّل التلاوة إلى مشهد',
    'home.sub': 'فيديوهات عمودية للتلاوات القرآنية، جاهزة للنشر.',
    'soon.title': 'قيد الإنجاز',
    'soon.body': 'هذه الصفحة ستُفعَّل في المرحلة',
    'library.search': 'ابحث عن سورة بالاسم أو الرقم…',
    'library.ayahs': 'آية',
    'library.noResults': 'لا توجد سورة مطابقة.',
    'library.back': 'كل السور',
    'library.pickHint': 'اضغط آية البداية ثم آية النهاية لتحديد المقطع.',
    'library.loading': 'جارٍ تحميل نص السورة…',
    'library.error': 'تعذّر تحميل النص. تحقق من الاتصال وحاول مجدداً.',
    'library.selected': 'المقطع المحدد',
    'library.confirm': 'حفظ المقطع',
    'library.saved': 'تم الحفظ ✓',
    'library.play': 'استمع',
    'library.stop': 'إيقاف',
    'reciters.hint': 'اختر القارئ، وسيُستخدم في تشغيل المقطع المحدد.',
    'reciters.error': 'تعذّر حفظ اختيار القارئ على هذا الجهاز.',
    'settings.language': 'اللغة',
    'settings.saved': 'تُحفظ الإعدادات على هذا الجهاز فقط.',
    'settings.storageError': 'تعذّر الحفظ على هذا الجهاز. ستعود اللغة إلى الافتراضية عند إعادة التشغيل.'
  },
  en: {
    'app.name': 'QURAN MOTION',
    'nav.home': 'Home',
    'nav.create': 'Create Video',
    'nav.library': 'Quran Library',
    'nav.reciters': 'Reciters',
    'nav.templates': 'Templates',
    'nav.projects': 'My Projects',
    'nav.settings': 'Settings',
    'home.title': 'Turn recitation into a scene',
    'home.sub': 'Vertical Quran recitation videos, ready to post.',
    'soon.title': 'In progress',
    'soon.body': 'This page will be enabled in phase',
    'library.search': 'Search surah by name or number…',
    'library.ayahs': 'ayahs',
    'library.noResults': 'No matching surah.',
    'library.back': 'All surahs',
    'library.pickHint': 'Tap the first ayah, then the last, to select a passage.',
    'library.loading': 'Loading surah text…',
    'library.error': 'Could not load the text. Check your connection and retry.',
    'library.selected': 'Selected passage',
    'library.confirm': 'Save passage',
    'library.saved': 'Saved ✓',
    'library.play': 'Listen',
    'library.stop': 'Stop',
    'reciters.hint': 'Choose a reciter; it will be used to play your selected passage.',
    'reciters.error': 'Could not save the reciter choice on this device.',
    'settings.language': 'Language',
    'settings.saved': 'Settings are stored on this device only.',
    'settings.storageError': 'Could not save on this device. Language will reset on restart.'
  }
} as const;

export type Key = keyof typeof dict.en;

export function t(lang: Lang, key: Key): string {
  return dict[lang][key];
}
