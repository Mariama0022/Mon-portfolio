import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useScrollProgressVar } from '../hooks/useScrollMotion';
import Reveal from './Reveal';

/**
 * Bandeau éditorial « Méthode » en 4 temps, avec filet horizontal animé au scroll.
 */
export default function Method() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  useScrollProgressVar(sectionRef, '--progress');

  return (
    <section
      id="methode"
      ref={sectionRef}
      className="studio-band border-y border-white/10 py-20 sm:py-24"
    >
      <div className="container-editorial">
        <Reveal variant="up" className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#BEB5AB]">
              <span className="font-mono text-[#CC8093]">{t.method.index}</span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              <span>{t.method.eyebrow}</span>
            </div>
            <h2 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#F7F4EE] sm:text-5xl xl:text-[54px]">
              {t.method.title}
            </h2>
          </div>
        </Reveal>

        {/* Ligne horizontale animée au scroll */}
        <div className="relative mb-10 hidden h-px w-full bg-white/15 md:block" aria-hidden="true">
          <div className="method-progress-fill h-[2px] w-full -translate-y-[0.5px] bg-[#CC8093]" />
        </div>

        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.method.steps.map((step, idx) => (
            <Reveal key={step.num} variant="up" delay={idx * 90}>
              <li className="group border-t border-white/15 pt-6 md:border-t-0 md:pt-0">
                <span className="font-mono text-sm font-medium tracking-wider text-[#CC8093]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-medium text-[#F7F4EE] transition-transform duration-300 group-hover:translate-x-1">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#BEB5AB]">
                  {step.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
