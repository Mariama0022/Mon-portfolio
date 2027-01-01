import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { navigationLinks, profile } from '../data/profile';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('#accueil');

  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navigationLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen
          ? 'border-b border-rule bg-paper/95 backdrop-blur-md'
          : 'border-b border-transparent bg-paper/75 backdrop-blur-[2px]'
      }`}
    >
      {/* Barre discrète de progression du scroll */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-burgundy transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className="container-editorial flex h-20 items-center justify-between gap-4"
        aria-label={t.a11y.mainNav}
      >
        {/* Monogramme & signature */}
        <a
          href="#accueil"
          className="group flex shrink-0 items-center gap-3 text-ink"
          aria-label={`${profile.fullName} — ${t.a11y.backHome}`}
        >
          <span className="flex h-9 w-9 items-center justify-center border border-burgundy/60 font-serif text-base font-semibold tracking-wider text-burgundy transition-all duration-300 group-hover:bg-burgundy group-hover:text-burgundy-fg">
            {profile.initials}
          </span>
          <span className="hidden font-serif text-xl font-medium tracking-tight sm:inline">
            {profile.fullName}
          </span>
        </a>

        {/* Liens de navigation bureau */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                    isActive
                      ? 'text-burgundy'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.nav[link.key]}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-burgundy transition-transform duration-300 ease-out origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Contrôles sobres : FR / EN, thème clair/sombre, menu mobile */}
        <div className="flex items-center gap-4">
          <div
            role="group"
            aria-label={t.a11y.languageGroup}
            className="flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.1em]"
          >
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              aria-pressed={language === 'fr'}
              className={`pb-0.5 transition-colors ${
                language === 'fr'
                  ? 'border-b border-burgundy text-ink'
                  : 'text-ink-faint hover:text-ink'
              }`}
            >
              FR
            </button>
            <span className="text-rule-strong" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`pb-0.5 transition-colors ${
                language === 'en'
                  ? 'border-b border-burgundy text-ink'
                  : 'text-ink-faint hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          <span className="h-4 w-px bg-rule" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.a11y.switchToLight : t.a11y.switchToDark}
            title={isDark ? t.a11y.switchToLight : t.a11y.switchToDark}
            className="inline-flex h-9 w-9 items-center justify-center text-ink-secondary transition-transform duration-300 hover:rotate-12 hover:text-burgundy"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-burgundy hover:text-burgundy lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            {isOpen ? (
              <X className="h-4 w-4 stroke-[1.75]" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.75]" />
            )}
          </button>
        </div>
      </nav>

      {/* Menu mobile éditorial */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-rule bg-paper transition-all duration-300 ease-out lg:hidden ${
          isOpen ? 'max-h-[420px] border-t opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-editorial divide-y divide-rule py-2">
          {navigationLinks.map((link, index) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between py-4 text-sm transition-colors ${
                    isActive
                      ? 'font-medium text-burgundy'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span className="font-serif text-2xl font-medium">
                    {t.nav[link.key]}
                  </span>
                  <span className="font-mono text-[13px] text-ink-faint">
                    0{index + 1}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
