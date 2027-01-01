/**
 * Informations personnelles et parcours réel de Mariama BA (bilingue FR / EN).
 * Textes synthétiques — aucune expérience professionnelle inventée.
 */
import portraitPhoto from '../assets/images/portrait.jpg';

export const profile = {
  fullName: 'Mariama BA',
  initials: 'MB',
  role: {
    fr: 'Développeuse Full-stack',
    en: 'Full-stack Developer',
  },
  heroSummary: {
    fr: 'Étudiante en informatique (UN-CHK) et formée à Orange Digital Center / Sonatel Academy. Je conçois des applications web et mobiles claires, utiles et bien structurées.',
    en: 'Computer science student (UN-CHK) trained at Orange Digital Center / Sonatel Academy. I build clear, useful, well-structured web and mobile applications.',
  },
  availability: {
    fr: 'Disponible · Stage, emploi ou collaboration',
    en: 'Available · Internship, role or collaboration',
  },

  photo: portraitPhoto,
  photoAlt: {
    fr: 'Portrait professionnel de Mariama BA',
    en: 'Professional portrait of Mariama BA',
  },

  cv: {
    url: '/documents/cv.pdf',
    fileName: 'CV-Mariama-BA.pdf',
    summary: {
      fr: 'Parcours, compétences techniques, langues et projets académiques vérifiés — au format PDF (2 pages).',
      en: 'Education, technical skills, languages, and verified academic projects — 2-page PDF.',
    },
  },

  location: {
    fr: 'Dakar, Sénégal',
    en: 'Dakar, Senegal',
  },
  email: 'bamariama952@gmail.com',
  phone: '+221 77 296 38 42',
  github: 'https://github.com/Mariama0022',
  linkedin: 'https://www.linkedin.com/in/mariama-ba-042145257/',

  // Parcours académique & formation
  education: [
    {
      period: '2026',
      title: {
        fr: 'Développement Web et Mobile',
        en: 'Web & Mobile Development',
      },
      institution: 'Orange Digital Center / Sonatel Academy',
      status: {
        fr: '10 mois · Terminée',
        en: '10 months · Completed',
      },
      detail: null,
    },
    {
      period: {
        fr: 'En cours',
        en: 'Current',
      },
      title: {
        fr: 'Licence 1 — Développement d’applications',
        en: 'Bachelor Year 1 — Application Development',
      },
      institution: 'UN-CHK',
      status: {
        fr: 'Web, Mobile & Gaming',
        en: 'Web, Mobile & Gaming',
      },
      detail: null,
    },
    {
      period: '2025',
      title: {
        fr: 'Baccalauréat série L2',
        en: 'High School Diploma (L2)',
      },
      institution: {
        fr: 'Sénégal',
        en: 'Senegal',
      },
      status: {
        fr: 'Obtenu',
        en: 'Obtained',
      },
      detail: null,
    },
  ],

  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'Excellent', en: 'Fluent' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Débutant', en: 'Beginner' } },
    { name: { fr: 'Wolof', en: 'Wolof' }, level: { fr: 'Excellent', en: 'Fluent' } },
    { name: { fr: 'Pular', en: 'Pular' }, level: { fr: 'Excellent', en: 'Fluent' } },
  ],

  about: {
    lead: {
      fr: 'Développeuse Full-stack basée à Dakar, je conçois des applications web et mobiles claires, utiles et maintenables.',
      en: 'Full-stack Developer based in Dakar, building clear, useful, and maintainable web and mobile applications.',
    },
  },
};

export const navigationLinks = [
  { key: 'home', href: '#accueil' },
  { key: 'about', href: '#a-propos' },
  { key: 'skills', href: '#competences' },
  { key: 'projects', href: '#projets' },
  { key: 'cv', href: '#cv' },
  { key: 'contact', href: '#contact' },
];
