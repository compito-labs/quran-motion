import { useEffect, useState } from 'react';
import { Lang, Key, t } from './i18n';
import { getSetting, setSetting } from './lib/db';
import { ROUTES, Route, useHashRoute } from './lib/useHashRoute';
import Home from './pages/Home';
import Library from './pages/Library';
import Reciters from './pages/Reciters';
import Create from './pages/Create';
import Projects from './pages/Projects';
import Soon from './pages/Soon';
import Settings from './pages/Settings';

const PHASE: Partial<Record<Route, number>> = {};

export default function App() {
  const route = useHashRoute();
  const [lang, setLangState] = useState<Lang>('ar');
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    getSetting<Lang>('lang').then((l) => l && setLangState(l)).catch(() => setStorageError(true));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = async (l: Lang) => {
    setLangState(l);
    try { await setSetting('lang', l); setStorageError(false); } catch { setStorageError(true); }
  };

  const label = (r: Route) => t(lang, `nav.${r}` as Key);

  return (
    <div className="mx-auto flex h-full max-w-xl flex-col">
      <header className="px-5 pb-2 pt-[max(1rem,env(safe-area-inset-top))]">
        <span className="flex items-center gap-2">
          <img src="./icons/icon-192.png" alt="" className="h-9 w-9 rounded-xl" />
          <span className="font-arabic text-2xl text-gold">{t(lang, 'app.name')}</span>
        </span>
      </header>
      <main className="flex-1 overflow-y-auto px-5 pb-6">
        {route === 'home' && <Home lang={lang} />}
        {route === 'library' && <Library lang={lang} />}
        {route === 'reciters' && <Reciters lang={lang} />}
        {(route === 'create' || route === 'templates') && <Create lang={lang} />}
        {route === 'projects' && <Projects lang={lang} />}
        {route === 'settings' && <Settings lang={lang} setLang={setLang} storageError={storageError} />}
        {PHASE[route] && <Soon lang={lang} title={label(route)} phase={PHASE[route]!} />}
      </main>
      <nav aria-label="main" className="border-t border-gold/20 bg-night/90 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <ul className="flex overflow-x-auto">
          {ROUTES.map((r) => (
            <li key={r} className="shrink-0">
              <a
                href={`#/${r}`}
                aria-current={route === r ? 'page' : undefined}
                className={`block whitespace-nowrap px-4 py-3 text-sm ${
                  route === r ? 'border-t-2 border-gold text-gold' : 'border-t-2 border-transparent text-ivory/60'
                }`}
              >
                {label(r)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
