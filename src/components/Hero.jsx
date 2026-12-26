import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';

export default function Hero() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="accueil"
      className="flex min-h-screen flex-col justify-between pb-10 pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="container-editorial my-auto">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Colonne éditoriale */}
          <div className="animate-editorial-in lg:col-span-7">
            {/* Localisation & disponibilité */}
            <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-burgundy" aria-hidden="true" />
                {pick(profile.location)}
              </span>
              <span className="h-3 w-px bg-rule-strong" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-olive"
                  aria-hidden="true"
                />
                {pick(profile.availability)}
              </span>
            </div>

            {/* Nom */}
            <h1 className="font-serif text-[clamp(3.25rem,7vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.02em] text-ink">
              {profile.fullName}
            </h1>

            {/* Titre professionnel */}
            <p className="mt-5 font-serif text-2xl font-normal italic text-burgundy sm:text-3xl">
              {pick(profile.role)}
            </p>

            {/* Filet séparateur discret */}
            <div className="my-8 h-px w-20 bg-burgundy/50" aria-hidden="true" />

            {/* Courte présentation */}
            <p className="max-w-xl text-[17px] leading-[1.75] text-ink-secondary sm:text-lg">
              {pick(profile.heroSummary)}
            </p>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#projets" className="btn-editorial-primary">
                <span>{t.hero.ctaProjects}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              </a>

              <a
                href={profile.cv.url}
                download={profile.cv.fileName}
                className="link-underline"
              >
                <Download className="h-4 w-4 text-burgundy stroke-[1.75]" aria-hidden="true" />
                <span>{t.hero.ctaCv}</span>
              </a>
            </div>
          </div>

          {/* Cadre photographie professionnelle */}
          <div className="animate-editorial-in lg:col-span-5 lg:justify-self-end" style={{ animationDelay: '120ms' }}>
            <figure className="w-full max-w-sm lg:w-[360px]">
              <div className="border border-rule bg-paper-elevated p-2.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-subtle">
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt={pick(profile.photoAlt)}
                      className="h-full w-full object-cover object-top"
                      loading="eager"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between border border-dashed border-rule-strong/80 p-7">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
                        {t.hero.photoCaption}
                      </span>

                      <div className="my-auto text-center">
                        <span className="font-serif text-6xl font-normal italic tracking-wide text-burgundy/40">
                          {profile.initials}
                        </span>
                      </div>

                      <div className="border-t border-rule pt-4 text-sm leading-relaxed text-ink-muted">
                        <p>{t.hero.photoHint}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <figcaption className="mt-3 flex items-center justify-between text-[13px] text-ink-muted">
                <span className="font-serif text-base italic text-ink-secondary">
                  {profile.fullName}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
                  {pick(profile.location)}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Indication discrète de défilement */}
      <div className="container-editorial mt-14 flex items-center justify-between border-t border-rule pt-5 text-[13px] text-ink-faint">
        <span className="font-mono uppercase tracking-[0.18em]">
          Portfolio
        </span>
        <a
          href="#a-propos"
          className="inline-flex items-center gap-2 uppercase tracking-[0.16em] transition-colors hover:text-burgundy"
        >
          <span>{t.hero.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
