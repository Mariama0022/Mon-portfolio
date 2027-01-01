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
  SiPostman,
  SiReact,
  SiSqlite,
  SiSwagger,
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
  postman: SiPostman,
  swagger: SiSwagger,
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
    <section id="competences" className="py-20 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          index={t.skills.index}
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        {/* Filtres soulignés */}
        <Reveal className="mb-10">
          <div
            className="flex flex-wrap gap-x-8 gap-y-3 border-b border-rule pb-3"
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
              <span
                className={`absolute inset-x-0 -bottom-[13px] h-0.5 bg-burgundy transition-transform duration-300 origin-left ${
                  selectedCategory === 'all' ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />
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
                  <span
                    className={`absolute inset-x-0 -bottom-[13px] h-0.5 bg-burgundy transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grille large et épurée — logos officiels en couleur */}
        <div className="divide-y divide-rule border-b border-rule">
          {visibleCategories.map((category, catIdx) => (
            <Reveal key={category.id} variant="up" delay={catIdx * 60}>
              <div className="grid gap-6 py-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-3">
                  <h3 className="font-serif text-3xl font-medium text-ink">
                    {pick(category.title)}
                  </h3>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 lg:col-span-9">
                  {category.skills.map((skill, skillIdx) => {
                    const Icon = iconMap[skill.iconKey];
                    const resolvedLevel = skill.level ? pick(skill.level) : null;

                    return (
                      <li
                        key={skill.name}
                        style={{ transitionDelay: `${skillIdx * 35}ms` }}
                        className="group flex items-center gap-3.5 border border-rule bg-paper-elevated px-4 py-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-burgundy/50 hover:shadow-md"
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center text-[25px] transition-transform duration-300 group-hover:scale-110"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        >
                          {Icon ? (
                            <Icon />
                          ) : (
                            <span className="font-mono text-xs">{skill.name.slice(0, 2)}</span>
                          )}
                        </span>

                        <div className="min-w-0">
                          <h4 className="truncate text-[16px] font-semibold tracking-tight text-ink">
                            {skill.name}
                          </h4>
                          {resolvedLevel && (
                            <p className="text-xs font-medium text-burgundy">
                              {resolvedLevel}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
