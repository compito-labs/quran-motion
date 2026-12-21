import { useEffect, useState } from 'react';
import { Lang, t } from '../i18n';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function Home({ lang }: { lang: Lang }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as InstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const steps: Array<[string, string]> = lang === 'ar'
    ? [['١', 'اختر السورة وعدد الآيات'], ['٢', 'اختر القارئ والقالب'], ['٣', 'عاين وصدّر الفيديو']]
    : [['1', 'Choose surah and ayah count'], ['2', 'Choose reciter and template'], ['3', 'Preview and export']];

  return (
    <section className="pt-8">
      <div className="rounded-3xl border border-gold/25 bg-gradient-to-b from-emerald-950 to-night px-6 py-8 text-center">
        <img src="./icons/icon-192.png" alt="" className="mx-auto h-20 w-20 rounded-3xl" />
        <p className="mt-4 font-arabic text-4xl leading-tight text-gold">{t(lang, 'home.title')}</p>
        <p className="mx-auto mt-3 max-w-sm text-ivory/70">{t(lang, 'home.sub')}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <a href="#/library" className="rounded-full bg-gold px-6 py-3 font-medium text-night">
            {t(lang, 'home.start')}
          </a>
          {installPrompt && (
            <button
              onClick={async () => { await installPrompt.prompt(); setInstallPrompt(null); }}
              className="rounded-full border border-gold px-6 py-3 text-gold"
            >
              ⬇ {t(lang, 'home.install')}
            </button>
          )}
        </div>
        {!installPrompt && (
          <p className="mt-3 text-xs text-ivory/40">{t(lang, 'home.installHint')}</p>
        )}
      </div>
      <ol className="mt-6 space-y-3">
        {steps.map(([n, label]) => (
          <li key={n} className="flex items-center gap-3 rounded-2xl border border-gold/15 px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-night">{n}</span>
            <span className="text-ivory">{label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
