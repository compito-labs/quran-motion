import { useEffect, useState } from 'react';
import { Lang, t } from '../i18n';
import { Project, deleteProject, listProjects } from '../lib/projects';
import { SURAHS } from '../lib/surahs';
import { RECITERS } from '../lib/audio';
import { getTemplate } from '../lib/templates';
import { saveSelection } from '../lib/quran';
import { saveReciter } from '../lib/audio';
import { setSetting } from '../lib/db';

export default function Projects({ lang }: { lang: Lang }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState(false);

  const refresh = () => listProjects().then(setProjects).catch(() => setError(true));
  useEffect(() => { void refresh(); }, []);

  const openProject = async (p: Project) => {
    try {
      await saveSelection(p.selection);
      await saveReciter(p.reciterId);
      await setSetting('template', p.templateId);
      window.location.hash = '#/create';
    } catch { setError(true); }
  };

  const remove = async (id: string) => {
    try { await deleteProject(id); await refresh(); } catch { setError(true); }
  };

  return (
    <section className="pt-6">
      <h1 className="font-arabic text-3xl text-gold">{t(lang, 'nav.projects')}</h1>
      {error && <p role="alert" className="mt-3 text-red-300">{t(lang, 'projects.error')}</p>}
      {projects.length === 0 && !error && (
        <p className="mt-4 text-ivory/60">{t(lang, 'projects.empty')}</p>
      )}
      <ul className="mt-4 space-y-3">
        {projects.map((p) => {
          const surah = SURAHS.find((s) => s.number === p.selection.surah);
          const reciter = RECITERS.find((r) => r.id === p.reciterId);
          const tpl = getTemplate(p.templateId);
          return (
            <li key={p.id} className="rounded-2xl border border-gold/15 px-4 py-3">
              <p className="font-arabic text-xl text-ivory">{p.name}</p>
              <p className="mt-1 text-xs text-ivory/50">
                {surah?.name} · {p.selection.from}–{p.selection.to} · {reciter?.nameAr} ·{' '}
                {lang === 'ar' ? tpl.nameAr : tpl.nameEn} ·{' '}
                {new Date(p.updatedAt).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'en')}
              </p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => void openProject(p)}
                        className="rounded-full bg-gold px-4 py-1.5 text-sm font-medium text-night">
                  {t(lang, 'projects.open')}
                </button>
                <button onClick={() => void remove(p.id)}
                        className="rounded-full border border-red-300/60 px-4 py-1.5 text-sm text-red-300">
                  {t(lang, 'projects.delete')}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
