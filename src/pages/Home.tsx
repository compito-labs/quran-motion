import { Lang, t } from '../i18n';

export default function Home({ lang }: { lang: Lang }) {
  return (
    <section className="pt-10">
      <p className="font-arabic text-5xl leading-tight text-gold">{t(lang, 'home.title')}</p>
      <p className="mt-4 max-w-sm text-ivory/70">{t(lang, 'home.sub')}</p>
      <a href="#/create" className="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-medium text-night">
        {t(lang, 'nav.create')}
      </a>
    </section>
  );
}
