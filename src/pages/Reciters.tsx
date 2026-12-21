import { useEffect, useState } from 'react';
import { Lang, t } from '../i18n';
import { RECITERS, loadReciter, saveReciter } from '../lib/audio';

export default function Reciters({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState<string>('');
  const [error, setError] = useState(false);

  useEffect(() => { loadReciter().then(setCurrent); }, []);

  const choose = async (id: string) => {
    setCurrent(id); setError(false);
    try { await saveReciter(id); } catch { setError(true); }
  };

  return (
    <section className="pt-6">
      <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.reciters')}</h1>
      <p className="mt-2 text-sm text-ivory/60">{t(lang, 'reciters.hint')}</p>
      {error && <p role="alert" className="mt-3 text-red-300">{t(lang, 'reciters.error')}</p>}
      <ul className="mt-4 space-y-2">
        {RECITERS.map((r) => (
          <li key={r.id}>
            <button
              onClick={() => choose(r.id)}
              aria-pressed={current === r.id}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-start ${
                current === r.id ? 'border-gold bg-gold/15' : 'border-gold/15'
              }`}
            >
              <span>
                <span className="font-arabic text-xl text-ivory">{r.nameAr}</span>
                <span className="block text-xs text-ivory/50">{r.nameEn}</span>
              </span>
              {current === r.id && <span className="text-gold">✓</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
