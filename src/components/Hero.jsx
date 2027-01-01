import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useHeroScrollVar } from '../hooks/useScrollMotion';
import { profile } from '../data/profile';

const marqueeItems = [
  'React.js',
  'Vue.js',
  'Laravel',
  'PHP',
  'Node.js',
  'TypeScript',
  'Flutter',
  'Dart',
  'MySQL',
  'PostgreSQL',
  'SQLite',
  'Docker',
  'Postman',
  'Swagger',
  'Figma',
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { t, pick } = useLanguage();
  useHeroScrollVar(sectionRef);

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pb-0 pt-24 sm:pt-28"
    >
      <div className="container-editorial my-auto pb-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Colonne gauche — parallaxe douce au scroll */}
          <div className="hero-parallax-text lg:col-span-7">
            <div
              className="hero-stagger mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-muted"
              style={{ animationDelay: '60ms' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-burgundy" aria-hidden="true" />
                {pick(profile.location)}
              </span>
              <span className="h-3.5 w-px bg-rule-strong" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-olive" />
                </span>
                {pick(profile.availability)}
              </span>
            </div>

            <h1
              className="hero-stagger font-serif text-[clamp(3.8rem,8.4vw,7.6rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink"
              style={{ animationDelay: '140ms' }}
            >
              {profile.fullName}
            </h1>

            <p
              className="hero-stagger mt-5 font-serif text-2xl font-normal italic text-burgundy sm:text-3xl xl:text-4xl"
              style={{ animationDelay: '230ms' }}
            >
              {pick(profile.role)}
            </p>

            <div
              className="hero-stagger my-7 h-px w-24 bg-burgundy/65"
              style={{ animationDelay: '300ms' }}
              aria-hidden="true"
            />

            <p
              className="hero-stagger max-w-2xl text-lg leading-[1.7] text-ink-secondary xl:text-xl"
              style={{ animationDelay: '370ms' }}
            >
              {pick(profile.heroSummary)}
            </p>

            <div
              className="hero-stagger mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
              style={{ animationDelay: '440ms' }}
            >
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

          {/* Colonne droite — rideau d'ouverture + parallaxe douce */}
          <div className="hero-parallax-photo lg:col-span-5">
            <figure className="relative ml-auto w-full max-w-md lg:max-w-none">
              {/* Angles architecturaux fins (accent éditorial discret) */}
              <span
                className="pointer-events-none absolute -right-2.5 -top-2.5 z-10 h-10 w-10 border-r-2 border-t-2 border-burgundy/55"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-10 h-10 w-10 border-b-2 border-l-2 border-burgundy/55"
                aria-hidden="true"
              />

              <div className="group relative overflow-hidden border border-rule bg-paper-elevated p-2.5">
                <div className="hero-curtain relative aspect-[4/4.5] w-full overflow-hidden bg-paper-subtle">
                  <img
                    src={profile.photo}
                    alt={pick(profile.photoAlt)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="eager"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-[#F7F4EE]">
                    <span className="font-serif text-xl italic">
                      {t.hero.photoCaption}
                    </span>
                    <a
                      href="#a-propos"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white/90 transition-colors hover:text-white"
                    >
                      <span>{t.hero.scrollHint}</span>
                      <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Ruban studio continu pleine largeur */}
      <div
        className="marquee-wrapper studio-band w-full overflow-hidden border-y border-white/10 py-4"
        aria-hidden="true"
      >
        <div className="marquee-track items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="flex shrink-0 items-center gap-10 font-serif text-xl italic tracking-wide text-[#F7F4EE]/85 sm:text-2xl"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
