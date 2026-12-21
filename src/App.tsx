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
const NAV: Array<{ route: Route; icon: string }> = [
  { route: 'home', icon: '⌂' },
  { route: 'library', icon: '☰' },
  { route: 'create', icon: '▶' },
  { route: 'projects', icon: '▦' },
  { route: 'settings', icon: '⚙' },
];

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
      <nav aria-label="main" className="border-t border-gold/20 bg-black/60 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
        <ul className="grid grid-cols-5">
          {NAV.map(({ route: r, icon }) => {
            const active = route === r || (r === 'create' && route === 'templates') || (r === 'library' && route === 'reciters');
            return (
              <li key={r}>
                <a
                  href={`#/${r}`}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-0.5 py-2 text-[11px] transition ${
                    active ? 'text-gold' : 'text-ivory/50'
                  }`}
                >
                  <span className={`flex h-8 w-14 items-center justify-center rounded-full text-lg leading-none ${
                    active ? 'bg-gold/15' : ''
                  }`}>{icon}</span>
                  {label(r)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
