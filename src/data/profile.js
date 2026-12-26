/**
 * Informations personnelles et parcours réel de Mariama BA (bilingue FR / EN).
 * Aucune expérience professionnelle en entreprise n'est inventée.
 */

// Photographie professionnelle importée depuis src/assets/images/portrait.jpg
import portraitPhoto from '../assets/images/portrait.jpg';

export const profile = {
  fullName: 'Mariama BA',
  initials: 'MB',
  role: {
    fr: 'Développeuse Full Stack Junior',
    en: 'Junior Full Stack Developer',
  },
  roleHighlight: {
    fr: 'Web & Mobile',
    en: 'Web & Mobile',
  },
  heroSummary: {
    fr: 'Étudiante en informatique et développeuse Full Stack Junior, je conçois des applications web et mobiles en accordant une attention particulière à la qualité du code, à l’expérience utilisateur et à la résolution de problèmes concrets.',
    en: 'Computer science student and Junior Full Stack Developer, I build web and mobile applications with strong attention to code quality, user experience, and solving real-world problems.',
  },
  availability: {
    fr: 'Disponible pour un stage, un emploi ou une collaboration',
    en: 'Available for an internship, job opportunity, or collaboration',
  },

  // Photographie professionnelle (facultative, aucun faux portrait généré)
  photo: portraitPhoto,
  photoAlt: {
    fr: 'Portrait professionnel de Mariama BA',
    en: 'Professional portrait of Mariama BA',
  },

  // CV PDF réel généré dans public/documents/cv.pdf
  cv: {
    url: '/documents/cv.pdf',
    fileName: 'CV-Mariama-BA.pdf',
    summary: {
      fr: 'Mon Curriculum Vitae présente de manière structurée mon profil, mes formations (UN-CHK et Orange Digital Center / Sonatel Academy), mes compétences techniques, mes langues et une sélection de projets académiques issus de mon GitHub.',
      en: 'My resume presents a structured overview of my profile, education (UN-CHK and Orange Digital Center / Sonatel Academy), technical skills, languages, and selected academic projects from my GitHub.',
    },
  },

  // Coordonnées et réseaux vérifiés
  location: {
    fr: 'Dakar, Sénégal',
    en: 'Dakar, Senegal',
  },
  email: 'bamariama952@gmail.com',
  phone: '+221 77 296 38 42',
  github: 'https://github.com/Mariama0022',
  linkedin: 'https://www.linkedin.com/in/mariama-ba-042145257/',

  // Parcours académique & formation professionnelle
  education: [
    {
      period: '2026',
      title: {
        fr: 'Formation Développement Web et Mobile',
        en: 'Web and Mobile Development Training',
      },
      institution: 'Orange Digital Center / Sonatel Academy',
      status: {
        fr: '10 mois · Formation terminée',
        en: '10 months · Completed',
      },
      detail: {
        fr: 'Formation pratique orientée projets autour du développement frontend, backend, des bases de données et des applications mobiles.',
        en: 'Hands-on, project-based program covering frontend, backend, databases, and mobile application development.',
      },
    },
    {
      period: {
        fr: 'En cours',
        en: 'Current',
      },
      title: {
        fr: 'Licence 1 (L1) — Développement d’applications',
        en: 'Bachelor Year 1 (L1) — Application Development',
      },
      institution: 'Université Numérique Cheikh Hamidou Kane (UN-CHK)',
      status: {
        fr: 'Web, Mobile et Gaming',
        en: 'Web, Mobile & Gaming',
      },
      detail: {
        fr: 'Formation universitaire en informatique consolidant les bases du développement logiciel et de la conception d’applications.',
        en: 'University computer science program strengthening foundations in software engineering and application design.',
      },
    },
    {
      period: '2025',
      title: {
        fr: 'Baccalauréat série L2',
        en: 'High School Diploma (Baccalauréat L2)',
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

  // Langues parlées et écrites
  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'Excellent', en: 'Fluent' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Débutant', en: 'Beginner' } },
    { name: { fr: 'Wolof', en: 'Wolof' }, level: { fr: 'Parlé', en: 'Spoken' } },
    { name: { fr: 'Pular', en: 'Pular' }, level: { fr: 'Parlé', en: 'Spoken' } },
  ],

  // Section « À propos » — textes fournis par Mariama BA (au féminin)
  about: {
    lead: {
      fr: 'Je suis Mariama BA, étudiante en informatique et développeuse Full Stack Junior basée au Sénégal.',
      en: 'I am Mariama BA, a computer science student and Junior Full Stack Developer based in Senegal.',
    },
    paragraphs: [
      {
        fr: 'Passionnée par le développement informatique, j’aime concevoir des solutions numériques qui répondent à des besoins réels.',
        en: 'Passionate about software development, I enjoy designing digital solutions that address real-world needs.',
      },
      {
        fr: 'Je m’intéresse particulièrement au développement frontend, backend et mobile. J’aime apprendre de nouvelles technologies, comprendre les problématiques techniques et transformer des idées en applications fonctionnelles.',
        en: 'I am particularly interested in frontend, backend, and mobile development. I enjoy learning new technologies, understanding technical challenges, and turning ideas into working applications.',
      },
      {
        fr: 'Mon objectif est de continuer à développer mes compétences, de participer à des projets concrets et de construire une carrière dans le développement logiciel.',
        en: 'My goal is to keep growing my skills, contribute to meaningful projects, and build a career in software engineering.',
      },
    ],
    items: [
      {
        id: 'approach',
        label: { fr: 'Démarche de travail', en: 'Working approach' },
        content: {
          fr: 'Comprendre le besoin avant de coder, structurer proprement les fichiers, privilégier un code lisible et apprendre en continu à travers des projets pratiques.',
          en: 'Understand the need before coding, organize code cleanly, prioritize readability, and learn continuously through practical projects.',
        },
      },
      {
        id: 'interests',
        label: { fr: 'Domaines d’intérêt', en: 'Areas of interest' },
        content: {
          fr: 'Interfaces web réactives (Frontend), fonctionnalités serveur et API (Backend), conception de bases de données relationnelles et applications mobiles.',
          en: 'Responsive web interfaces (Frontend), server-side logic and APIs (Backend), relational database design, and mobile applications.',
        },
      },
      {
        id: 'goals',
        label: { fr: 'Objectifs professionnels', en: 'Career goals' },
        content: {
          fr: 'Rejoindre une équipe en stage, en premier emploi ou en collaboration afin de mettre en pratique mes acquis et progresser aux côtés de profils expérimentés.',
          en: 'Join a team through an internship, junior position, or collaboration to apply what I have learned and grow alongside experienced developers.',
        },
      },
    ],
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
