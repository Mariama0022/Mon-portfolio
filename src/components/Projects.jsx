import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { projectCategoryKeys, projects } from '../data/projects';
import Reveal from './Reveal';

const coverToneStyles = {
  burgundy: 'bg-[rgb(var(--cover-burgundy))] text-[#F7F4EE]',
  dark: 'bg-[rgb(var(--cover-dark))] text-[#F7F4EE]',
  olive: 'bg-[rgb(var(--cover-olive))] text-[#F7F4EE]',
};

export default function Projects() {
  const [activeCategoryKey, setActiveCategoryKey] = useState('all');
  const panoramaRef = useRef(null);
  const { t, pick } = useLanguage();

  const filteredProjects =
    activeCategoryKey === 'all'
      ? projects
      : projects.filter((project) => project.categoryKey === activeCategoryKey);

  const handleCoverMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const scrollPanorama = (direction) => {
    const node = panoramaRef.current;
    if (!node) return;
    const step = Math.max(300, Math.floor(node.clientWidth * 0.65));
    node.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const jumpToProject = (projectId) => {
    const target = document.getElementById(`projet-${projectId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="projets" className="studio-band border-y border-white/10 py-24 sm:py-28">
      <div className="container-editorial">
        {/* En-tête contrasté studio sombre */}
        <Reveal variant="up" className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#BEB5AB]">
              <span className="font-mono text-[#CC8093]">{t.projects.index}</span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              <span>{t.projects.eyebrow}</span>
            </div>
            <h2 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#F7F4EE] sm:text-5xl xl:text-[56px]">
              {t.projects.title}
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[#BEB5AB] lg:col-span-5 lg:justify-self-end lg:text-right">
            {t.projects.description}
          </p>
        </Reveal>

        {/* Panorama horizontal interactif (navigation rapide vers chaque projet) */}
        <Reveal variant="up" delay={60} className="mb-14">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[13px] uppercase tracking-[0.14em] text-[#BEB5AB]">
              {t.projects.panoramaLabel}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollPanorama(-1)}
                aria-label="Défiler vers la gauche"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F7F4EE] transition-colors hover:border-[#CC8093] hover:text-[#CC8093]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollPanorama(1)}
                aria-label="Défiler vers la droite"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F7F4EE] transition-colors hover:border-[#CC8093] hover:text-[#CC8093]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={panoramaRef}
            className="panorama-scroll flex gap-5 overflow-x-auto pb-2"
          >
            {projects.map((project, index) => {
              const title = pick(project.title);
              const categoryLabel =
                t.projects.categories[project.categoryKey] ?? project.categoryKey;
              const toneClass =
                coverToneStyles[project.coverTone] ?? coverToneStyles.dark;

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryKey('all');
                    window.requestAnimationFrame(() => jumpToProject(project.id));
                  }}
                  onMouseMove={handleCoverMove}
                  className={`spotlight-cover group flex h-44 w-[290px] shrink-0 snap-start flex-col justify-between overflow-hidden border border-white/15 p-5 text-left transition-transform duration-300 hover:-translate-y-1 hover:border-[#CC8093]/70 sm:w-[330px] ${toneClass}`}
                >
                  <div
                    className="cover-grid pointer-events-none absolute inset-0 opacity-75"
                    aria-hidden="true"
                  />
                  <div className="relative flex w-full items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-white/75">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{categoryLabel} · {project.year}</span>
                  </div>
                  <div className="relative flex w-full items-end justify-between gap-3">
                    <span className="font-serif text-2xl font-medium leading-tight text-[#F7F4EE]">
                      {title}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/75 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Barre de filtres + indication de scroll-stacking */}
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-3">
          <div
            className="flex flex-wrap gap-x-8 gap-y-3"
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
                      ? 'text-[#F7F4EE]'
                      : 'text-[#BEB5AB] hover:text-[#F7F4EE]'
                  }`}
                >
                  {t.projects.categories[key]}
                  <span
                    className={`absolute inset-x-0 -bottom-[13px] h-0.5 bg-[#CC8093] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <span className="hidden text-[13px] italic text-[#BEB5AB]/80 lg:inline">
            {t.projects.scrollNote}
          </span>
        </Reveal>

        {/* Galerie Scroll-Stacking avec covers pleine hauteur et spotlight curseur */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-8 pb-8 lg:space-y-14">
            {filteredProjects.map((project, index) => {
              const title = pick(project.title);
              const categoryLabel =
                t.projects.categories[project.categoryKey] ?? project.categoryKey;
              const highlights = project.highlights ? pick(project.highlights) : [];
              const toneClass =
                coverToneStyles[project.coverTone] ?? coverToneStyles.dark;

              const stickyTopPx = 96 + Math.min(index, 4) * 20;

              return (
                <article
                  id={`projet-${project.id}`}
                  key={project.id}
                  style={{ '--stack-top': `${stickyTopPx}px`, zIndex: index + 1 }}
                  className="project-stack-card group grid scroll-mt-28 overflow-hidden border border-white/10 bg-[#231F1D] lg:sticky lg:top-[var(--stack-top)] lg:grid-cols-12"
                >
                  {/* Panneau Cover éditorial avec spotlight */}
                  <div
                    onMouseMove={handleCoverMove}
                    className={`spotlight-cover relative min-h-[290px] overflow-hidden sm:min-h-[360px] lg:col-span-6 lg:min-h-[450px] ${
                      project.image ? 'bg-[#1F1B1A]' : toneClass
                    }`}
                  >
                    {project.image ? (
                      <>
                        <img
                          src={project.image}
                          alt={`${t.projects.previewAltPrefix} ${title}`}
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        <div
                          className="cover-grid pointer-events-none absolute inset-0 opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
                          aria-hidden="true"
                        />
                        <span
                          className="pointer-events-none absolute -bottom-8 -right-4 select-none font-serif text-[11rem] font-medium leading-none tracking-tight text-white/[0.08] transition-transform duration-700 ease-out group-hover:-translate-y-2 sm:text-[14rem]"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </>
                    )}

                    <div className="relative flex h-full flex-col justify-between p-7 sm:p-10 text-[#F7F4EE]">
                      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-white/80">
                        <span>
                          {String(index + 1).padStart(2, '0')} — {categoryLabel}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <div className="my-auto py-8">
                        <h3 className="font-serif text-4xl font-medium leading-[1.04] transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-5xl xl:text-6xl">
                          {title}
                        </h3>
                        <p className="mt-3 max-w-md font-serif text-xl italic text-white/80 sm:text-2xl">
                          {pick(project.tagline)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.08em] text-white/85">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Panneau contenu synthétique */}
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                    <div>
                      <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#94A682]">
                        {pick(project.context)}
                      </p>

                      <p className="mt-5 max-w-xl text-lg leading-[1.7] text-[#E6DFD6]">
                        {pick(project.description)}
                      </p>

                      {highlights.length > 0 && (
                        <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-base text-[#D4CCC2]">
                          {highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CC8093]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {project.role && (
                        <p className="mt-6 text-sm text-[#BEB5AB]">
                          <span className="font-semibold uppercase tracking-[0.12em] text-[#F7F4EE]">
                            {t.projects.roleLabel} :
                          </span>{' '}
                          {pick(project.role)}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#F7F4EE] px-6 py-3.5 text-[15px] font-semibold tracking-wide text-[#1B1716] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white"
                        >
                          <Code2 className="h-4 w-4" aria-hidden="true" />
                          <span>{t.projects.githubLink}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[15px] font-medium text-[#F7F4EE] transition-colors hover:border-white"
                        >
                          <span>{t.projects.demoLink}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border-y border-white/15 py-14 text-center text-base text-[#BEB5AB]">
            {t.projects.emptyCategory}
          </div>
        )}

        <Reveal className="mt-12 flex justify-start">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-medium text-[#F7F4EE] transition-colors hover:border-[#CC8093] hover:text-[#CC8093]"
          >
            <Code2 className="h-4 w-4 text-[#CC8093]" aria-hidden="true" />
            <span>{t.projects.moreOnGithub}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
