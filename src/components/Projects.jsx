import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { projectCategoryKeys, projects } from '../data/projects';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const [activeCategoryKey, setActiveCategoryKey] = useState('all');
  const { t, pick } = useLanguage();

  const filteredProjects =
    activeCategoryKey === 'all'
      ? projects
      : projects.filter((project) => project.categoryKey === activeCategoryKey);

  const hasAnyProjects = projects.length > 0;

  return (
    <section id="projets" className="py-24 sm:py-28">
      <div className="container-editorial">
        <SectionHeader
          index={t.projects.index}
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        {/* Filtres par catégorie (affichés lorsque la galerie contient des projets) */}
        {hasAnyProjects && (
          <Reveal className="mb-12">
            <div
              className="flex flex-wrap gap-x-7 gap-y-3 border-b border-rule pb-3"
              role="tablist"
              aria-label={t.a11y.filterProjects}
            >
              {projectCategoryKeys.map((key) => {
                const isActive = activeCategoryKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryKey(key)}
                    className={`relative pb-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? 'text-burgundy'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {t.projects.categories[key]}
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
        )}

        {/* État galerie avec vrais projets */}
        {hasAnyProjects && filteredProjects.length > 0 ? (
          <div className="divide-y divide-rule border-b border-rule">
            {filteredProjects.map((project, index) => {
              const title = pick(project.title);
              const categoryLabel =
                t.projects.categories[project.categoryKey] ?? project.categoryKey;
              const features = project.features ? pick(project.features) : [];
              const featureList = Array.isArray(features) ? features : [];
              const isReversed = index % 2 === 1;

              return (
                <Reveal key={project.id}>
                  <article className="grid gap-10 py-14 lg:grid-cols-12 lg:items-start lg:gap-14">
                    {/* Grande capture d'écran */}
                    <div
                      className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}
                    >
                      <div className="border border-rule bg-paper-elevated p-2">
                        <div className="aspect-[16/10] w-full overflow-hidden bg-paper-subtle">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={`${t.projects.previewAltPrefix} ${title}`}
                              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col justify-between bg-paper-subtle p-7">
                              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">
                                <span>{categoryLabel}</span>
                                <span>{project.year}</span>
                              </div>
                              <div>
                                <p className="font-serif text-3xl font-medium italic leading-tight text-burgundy/85 sm:text-4xl">
                                  {title}
                                </p>
                                <div className="mt-3 h-px w-12 bg-burgundy/40" aria-hidden="true" />
                              </div>
                              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] text-ink-muted">
                                {project.technologies.slice(0, 4).map((tech) => (
                                  <span key={tech}>{tech}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Fiche détaillée éditoriale */}
                    <div
                      className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}
                    >
                      <div className="flex flex-wrap items-center gap-3 text-[13px] uppercase tracking-[0.14em] text-ink-muted">
                        <span className="font-mono text-burgundy">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="h-px w-5 bg-rule-strong" aria-hidden="true" />
                        <span>{categoryLabel}</span>
                        {project.year && (
                          <>
                            <span className="text-rule-strong" aria-hidden="true">·</span>
                            <span className="font-mono">{project.year}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                        {title}
                      </h3>

                      {project.context && (
                        <p className="mt-2 text-sm font-medium italic text-olive">
                          {pick(project.context)}
                        </p>
                      )}

                      <p className="mt-4 text-base leading-[1.75] text-ink-secondary">
                        {pick(project.description)}
                      </p>

                      {/* Détails structurés */}
                      <dl className="mt-6 space-y-4 border-t border-rule pt-5 text-[15px]">
                        {project.problem && (
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {t.projects.problemLabel}
                            </dt>
                            <dd className="mt-1 leading-relaxed text-ink-secondary">
                              {pick(project.problem)}
                            </dd>
                          </div>
                        )}

                        {featureList.length > 0 && (
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {t.projects.featuresLabel}
                            </dt>
                            <dd className="mt-2">
                              <ul className="space-y-2 text-ink-secondary">
                                {featureList.map((feature, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5">
                                    <span
                                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy"
                                      aria-hidden="true"
                                    />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        )}

                        {project.role && (
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {t.projects.roleLabel}
                            </dt>
                            <dd className="mt-1 text-ink-secondary">
                              {pick(project.role)}
                            </dd>
                          </div>
                        )}

                        {project.technologies?.length > 0 && (
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {t.projects.stackLabel}
                            </dt>
                            <dd className="mt-1.5">
                              <ul
                                className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px] text-ink-secondary"
                                aria-label={`${t.a11y.techUsed} ${title}`}
                              >
                                {project.technologies.map((tech) => (
                                  <li key={tech}>{tech}</li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        )}
                      </dl>

                      {/* Liens */}
                      {(project.demoUrl || project.githubUrl) && (
                        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial-primary"
                            >
                              <span>{t.projects.demoLink}</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline"
                            >
                              <Code2 className="h-4 w-4 text-burgundy" aria-hidden="true" />
                              <span>{t.projects.githubLink}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : hasAnyProjects ? (
          <div className="border-y border-rule py-14 text-center text-base text-ink-muted">
            {t.projects.emptyCategory}
          </div>
        ) : (
          <Reveal>
            <div className="border-y border-rule py-12 text-center">
              <h3 className="font-serif text-3xl font-medium text-ink">
                {t.projects.emptyTitle}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-base text-ink-muted">
                {t.projects.emptyText}
              </p>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-10 flex justify-start">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            <Code2 className="h-4 w-4 text-burgundy" aria-hidden="true" />
            <span>{t.projects.moreOnGithub}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
