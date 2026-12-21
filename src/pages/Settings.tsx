import { Lang, t } from '../i18n';

type Props = { lang: Lang; setLang: (l: Lang) => void; storageError: boolean };

export default function Settings({ lang, setLang, storageError }: Props) {
  const opts: [Lang, string][] = [['ar', 'العربية'], ['en', 'English']];
  return (
    <section className="pt-10">
      <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.settings')}</h1>
      <p className="mt-6 text-sm text-ivory/70">{t(lang, 'settings.language')}</p>
      <div role="radiogroup" className="mt-2 flex gap-2">
        {opts.map(([l, name]) => (
          <button
            key={l}
            role="radio"
            aria-checked={lang === l}
            onClick={() => setLang(l)}
            className={`rounded-full border px-5 py-2 ${lang === l ? 'border-gold bg-gold text-night' : 'border-gold/40 text-ivory'}`}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ivory/50">{t(lang, 'settings.saved')}</p>
      {storageError && <p role="alert" className="mt-3 text-sm text-red-300">{t(lang, 'settings.storageError')}</p>}
    </section>
  );
}
