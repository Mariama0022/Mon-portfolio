import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useScrollProgressVar } from '../hooks/useScrollMotion';
import { profile } from '../data/profile';
import Reveal from './Reveal';

/**
 * Section « À propos / Mon parcours » ultra-épurée, inspirée du rythme éditorial
 * aéré de la référence : beaucoup de souffle, zéro surcharge.
 */
export default function About() {
  const timelineRef = useRef(null);
  const { t, pick } = useLanguage();
  useScrollProgressVar(timelineRef, '--progress');

  return (
    <section id="a-propos" className="py-24 sm:py-32">
      <div className="container-editorial">
        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Colonne gauche — signature éditoriale minimaliste */}
          <div className="lg:col-span-5">
            <Reveal variant="up">
              <div className="mb-4 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                <span className="font-mono text-burgundy">{t.about.index}</span>
                <span className="h-px w-8 bg-rule-strong" aria-hidden="true" />
                <span>{t.about.eyebrow}</span>
              </div>
            </Reveal>

            <Reveal variant="wipe" delay={80}>
              <h2 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-[64px]">
                {t.about.title}
              </h2>
            </Reveal>

            <Reveal variant="up" delay={160}>
              <p className="mt-7 max-w-lg text-lg leading-[1.75] text-ink-secondary">
                {pick(profile.about.lead)}
              </p>
            </Reveal>

            {/* Langues sur une seule ligne épurée */}
            <Reveal variant="up" delay={240}>
              <div className="mt-10 border-t border-rule pt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  {t.about.languagesHeading}
                </p>
                <div className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
                  {profile.languages.map((lang) => (
                    <span key={pick(lang.name)} className="text-ink">
                      <span className="font-medium">{pick(lang.name)}</span>{' '}
                      <span className="italic text-ink-muted">
                        ({pick(lang.level)})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Colonne droite — frise chronologique ultra-aérée animée au scroll */}
          <div ref={timelineRef} className="relative lg:col-span-7 lg:pl-8">
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {t.about.educationHeading}
            </p>

            <div className="relative pl-8 sm:pl-12">
              {/* Ligne grise de fond */}
              <div
                className="pointer-events-none absolute bottom-2 left-0 top-2 w-px bg-rule"
                aria-hidden="true"
              />
              {/* Ligne bordeaux animée au scroll */}
              <div
                className="timeline-progress-fill pointer-events-none absolute bottom-2 left-0 top-2 w-[2px] -translate-x-[0.5px] bg-burgundy"
                aria-hidden="true"
              />

              <ol className="space-y-12">
                {profile.education.map((edu, idx) => (
                  <Reveal key={idx} variant="right" delay={idx * 110}>
                    <li className="group relative">
                      {/* Point bordeaux discret sur la frise */}
                      <span
                        className="absolute -left-8 top-2.5 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full border-2 border-burgundy bg-paper transition-colors duration-300 group-hover:bg-burgundy sm:-left-12"
                        aria-hidden="true"
                      />

                      <span className="font-mono text-[13px] font-medium uppercase tracking-[0.14em] text-burgundy">
                        {pick(edu.period)}
                      </span>

                      <h3 className="mt-1.5 font-serif text-3xl font-medium leading-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[34px]">
                        {pick(edu.title)}
                      </h3>

                      <p className="mt-1.5 text-base text-ink-muted">
                        {pick(edu.institution)}{' '}
                        <span className="text-rule-strong" aria-hidden="true">
                          ·
                        </span>{' '}
                        {pick(edu.status)}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
