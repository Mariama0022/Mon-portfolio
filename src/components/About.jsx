import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function About() {
  const { t, pick } = useLanguage();

  return (
    <section id="a-propos" className="py-24 sm:py-28">
      <div className="container-editorial">
        <SectionHeader
          index={t.about.index}
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Récit personnel & démarche */}
          <Reveal className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium leading-[1.35] text-ink sm:text-[28px]">
              {pick(profile.about.lead)}
            </p>

            <div className="mt-7 space-y-5 text-base leading-[1.8] text-ink-secondary sm:text-[17px]">
              {profile.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{pick(paragraph)}</p>
              ))}
            </div>

            {/* Langues */}
            <div className="mt-10 border-t border-rule pt-7">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {t.about.languagesHeading}
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                {profile.languages.map((lang) => (
                  <div
                    key={pick(lang.name)}
                    className="flex items-baseline justify-between border-b border-rule/70 pb-2 text-[15px]"
                  >
                    <dt className="font-medium text-ink">{pick(lang.name)}</dt>
                    <dd className="text-[13px] text-ink-muted">{pick(lang.level)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Parcours académique, formations & démarche */}
          <div className="space-y-12 lg:col-span-7">
            {/* Formations & diplômes */}
            <Reveal>
              <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {t.about.educationHeading}
              </h3>
              <ol className="divide-y divide-rule border-y border-rule">
                {profile.education.map((edu, idx) => (
                  <li key={idx} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                    <div className="font-mono text-[13px] uppercase tracking-[0.1em] text-burgundy sm:col-span-3 sm:pt-1">
                      {pick(edu.period)}
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="font-serif text-[26px] font-medium leading-snug text-ink">
                        {pick(edu.title)}
                      </h4>
                      <p className="mt-1 text-[15px] font-medium text-ink-secondary">
                        {pick(edu.institution)}
                      </p>
                      <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-ink-faint">
                        {pick(edu.status)}
                      </p>
                      {edu.detail && (
                        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                          {pick(edu.detail)}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Démarche, intérêts & objectifs */}
            <Reveal delay={80}>
              <dl className="divide-y divide-rule border-y border-rule">
                {profile.about.items.map((item, idx) => (
                  <div key={item.id} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                    <dt className="sm:col-span-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-burgundy/80">
                          0{idx + 1}
                        </span>
                        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">
                          {pick(item.label)}
                        </span>
                      </div>
                    </dt>
                    <dd className="text-base leading-[1.75] text-ink-secondary sm:col-span-8">
                      {pick(item.content)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
