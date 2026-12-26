import { useState } from 'react';
import {
  SiDart,
  SiDocker,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSqlite,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import { useLanguage } from '../context/LanguageContext';
import { skillCategories } from '../data/skills';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const iconMap = {
  html5: SiHtml5,
  css3: FaCss3Alt,
  javascript: SiJavascript,
  react: SiReact,
  vue: SiVuedotjs,
  php: SiPhp,
  laravel: SiLaravel,
  nodejs: SiNodedotjs,
  typescript: SiTypescript,
  mysql: SiMysql,
  sqlite: SiSqlite,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  vscode: VscVscode,
  figma: SiFigma,
  flutter: SiFlutter,
  dart: SiDart,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { t, pick } = useLanguage();

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="competences" className="py-24 sm:py-28">
      <div className="container-editorial">
        <SectionHeader
          index={t.skills.index}
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        {/* Filtres soulignés minimalistes */}
        <Reveal className="mb-12">
          <div
            className="flex flex-wrap gap-x-7 gap-y-3 border-b border-rule pb-3"
            role="tablist"
            aria-label={t.a11y.filterSkills}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`relative pb-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                selectedCategory === 'all'
                  ? 'text-burgundy'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.skills.allCategories}
              {selectedCategory === 'all' && (
                <span
                  className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-burgundy"
                  aria-hidden="true"
                />
              )}
            </button>

            {skillCategories.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative pb-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-burgundy'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {pick(category.title)}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-burgundy"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Bandes éditoriales par domaine */}
        <div className="divide-y divide-rule border-b border-rule">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <div className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-12">
                {/* Intitulé de la catégorie */}
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-3xl font-medium text-ink">
                    {pick(category.title)}
                  </h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink-muted">
                    {pick(category.subtitle)}
                  </p>
                </div>

                {/* Liste épurée des technologies (sans barres artificielles) */}
                <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-8">
                  {category.skills.map((skill) => {
                    const Icon = iconMap[skill.iconKey];
                    const resolvedLevel = skill.level ? pick(skill.level) : null;

                    return (
                      <li
                        key={skill.name}
                        className="group flex items-start gap-4 border-b border-rule/60 pb-5"
                      >
                        <span
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center text-[24px] transition-transform duration-200 group-hover:scale-105"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        >
                          {Icon ? (
                            <Icon />
                          ) : (
                            <span className="font-mono text-xs">{skill.name.slice(0, 2)}</span>
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-[17px] font-semibold tracking-tight text-ink">
                              {skill.name}
                            </h4>
                            <span
                              className={`text-[13px] tracking-wide ${
                                resolvedLevel
                                  ? 'font-medium text-burgundy'
                                  : 'italic text-ink-faint'
                              }`}
                            >
                              {resolvedLevel ?? t.skills.levelUnset}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">
                            {pick(skill.description)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <p className="text-sm text-ink-faint">
            {t.skills.editHintBefore}{' '}
            <code className="font-mono text-burgundy">level</code>{' '}
            {t.skills.editHintIn}{' '}
            <code className="font-mono text-burgundy">src/data/skills.js</code>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
