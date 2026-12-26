import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { navigationLinks, profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, pick } = useLanguage();

  return (
    <footer className="border-t border-rule bg-paper py-12 transition-colors duration-200">
      <div className="container-editorial">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Signature */}
          <div>
            <a
              href="#accueil"
              className="font-serif text-2xl font-medium tracking-tight text-ink transition-colors hover:text-burgundy"
            >
              {profile.fullName}
            </a>
            <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-ink-muted">
              {t.footer.roleShort} · {pick(profile.location)}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label={t.a11y.footerNav}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] uppercase tracking-[0.12em] text-ink-muted">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-burgundy"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux & retour en haut */}
          <div className="flex items-center gap-4">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-ink-muted transition-colors hover:text-burgundy"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink-muted transition-colors hover:text-burgundy"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href="#accueil"
              className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-burgundy"
              aria-label={t.a11y.backToTop}
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-rule pt-6 text-sm text-ink-faint sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profile.fullName}. {t.footer.rights}
          </p>
          <p>
            {profile.fullName} — {t.footer.roleShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
