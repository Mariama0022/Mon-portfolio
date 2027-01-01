import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { navigationLinks, profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, pick } = useLanguage();

  return (
    <footer className="studio-band border-t border-white/10 py-10">
      <div className="container-editorial">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#accueil"
              className="font-serif text-2xl font-medium tracking-tight text-[#F7F4EE] transition-colors hover:text-[#CC8093]"
            >
              {profile.fullName}
            </a>
            <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-[#BEB5AB]">
              {t.footer.roleShort} · {pick(profile.location)}
            </p>
          </div>

          <nav aria-label={t.a11y.footerNav}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] uppercase tracking-[0.12em] text-[#BEB5AB]">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F7F4EE]"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#BEB5AB] transition-colors hover:text-[#CC8093]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#BEB5AB] transition-colors hover:text-[#CC8093]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#accueil"
              className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-[#E6DFD6] transition-colors hover:text-[#CC8093]"
              aria-label={t.a11y.backToTop}
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-sm text-[#9E958A] sm:flex-row sm:items-center">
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
