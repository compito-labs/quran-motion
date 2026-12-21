import { Lang, t } from '../i18n';

export default function Soon({ lang, title, phase }: { lang: Lang; title: string; phase: number }) {
  return (
    <section className="pt-10">
      <h1 className="font-arabic text-3xl text-gold">{title}</h1>
      <p className="mt-3 text-ivory/70">
        {t(lang, 'soon.title')} — {t(lang, 'soon.body')} {phase}.
      </p>
    </section>
  );
}
