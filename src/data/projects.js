/**
 * Projets académiques vérifiés sur https://github.com/Mariama0022.
 * Textes synthétiques centrés sur l'essentiel (problème, points clés, stack).
 */

export const projectCategoryKeys = ['all', 'web', 'mobile', 'backend'];

export const projects = [
  {
    id: 'teranga-market',
    categoryKey: 'web',
    coverTone: 'burgundy',
    year: '2026',
    context: {
      fr: 'Orange Digital Center / Sonatel Academy',
      en: 'Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Teranga Market',
      en: 'Teranga Market',
    },
    tagline: {
      fr: 'Boutique e-commerce & panier réactif',
      en: 'E-commerce storefront & reactive cart',
    },
    description: {
      fr: 'Vitrine Laravel + Vue 3 permettant de parcourir un catalogue en FCFA, filtrer les produits et gérer un panier global.',
      en: 'Laravel + Vue 3 storefront to browse a catalog in FCFA, filter items, and manage a global cart.',
    },
    highlights: {
      fr: [
        'Recherche, filtres et tri dynamiques',
        'Fiches produits & API JSON Laravel',
        'Panier global Pinia borné par le stock',
      ],
      en: [
        'Dynamic search, filters & sorting',
        'Product pages & Laravel JSON API',
        'Stock-aware Pinia shopping cart',
      ],
    },
    role: {
      fr: 'Développement Full-stack académique',
      en: 'Academic Full-stack development',
    },
    technologies: ['Laravel', 'Vue.js', 'Pinia', 'Tailwind CSS', 'SQLite'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Ya_Awa_Vue.js',
  },
  {
    id: 'trans-sn',
    categoryKey: 'web',
    coverTone: 'dark',
    year: '2026',
    context: {
      fr: 'Orange Digital Center / Sonatel Academy',
      en: 'Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Trans.Sn',
      en: 'Trans.Sn',
    },
    tagline: {
      fr: 'Gestion de comptes, transferts & QR Code',
      en: 'Accounts, transfers & QR code verification',
    },
    description: {
      fr: 'Application Laravel, Inertia.js, Vue 3 et TypeScript centralisant transferts, demandes de crédit et scan QR Code.',
      en: 'Laravel, Inertia.js, Vue 3, and TypeScript app centralizing transfers, credit requests, and QR scanning.',
    },
    highlights: {
      fr: [
        'Authentification & routes protégées',
        'Transferts & workflow de crédit',
        'Génération et vérification QR Code (jsQR)',
      ],
      en: [
        'Authentication & protected routes',
        'Transfers & credit approval workflow',
        'QR code generation & scan (jsQR)',
      ],
    },
    role: {
      fr: 'Développement Full-stack académique',
      en: 'Academic Full-stack development',
    },
    technologies: ['Laravel', 'Inertia.js', 'Vue.js', 'TypeScript', 'jsQR'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Trans.Sn_Vue.js',
  },
  {
    id: 'reservation-salles',
    categoryKey: 'backend',
    coverTone: 'olive',
    year: '2026',
    context: {
      fr: 'Orange Digital Center / Sonatel Academy',
      en: 'Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Réservation de salles',
      en: 'Room Booking App',
    },
    tagline: {
      fr: 'Architecture PHP modulaire & Docker',
      en: 'Modular PHP architecture & Docker',
    },
    description: {
      fr: 'Application PHP 8.3 en couches (PSR-4, Eloquent, FastRoute) gérant salles et créneaux de réservation avec MySQL.',
      en: 'Layered PHP 8.3 app (PSR-4, Eloquent, FastRoute) managing rooms and reservations with MySQL.',
    },
    highlights: {
      fr: [
        'Séparation Controller / Service / Repository',
        'CRUD salles & annulation de réservations',
        'Environnement Docker Compose (PHP + MySQL)',
      ],
      en: [
        'Controller / Service / Repository layers',
        'Room CRUD & reservation cancellation',
        'Docker Compose setup (PHP + MySQL)',
      ],
    },
    role: {
      fr: 'Développement Backend & MVC académique',
      en: 'Academic Backend & MVC development',
    },
    technologies: ['PHP 8.3', 'Eloquent', 'FastRoute', 'MySQL', 'Docker'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Reservation-Salles',
  },
  {
    id: 'flutter-portefeuil',
    categoryKey: 'mobile',
    coverTone: 'burgundy',
    year: '2026',
    context: {
      fr: 'Orange Digital Center / Sonatel Academy',
      en: 'Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Portefeuille Mobile',
      en: 'Mobile Wallet UI',
    },
    tagline: {
      fr: 'Application multiplateforme Flutter',
      en: 'Cross-platform Flutter mobile app',
    },
    description: {
      fr: 'Interface de portefeuille personnel construite avec Flutter et Dart (Material 3) autour de quatre écrans.',
      en: 'Personal wallet interface built with Flutter and Dart (Material 3) structured into four screens.',
    },
    highlights: {
      fr: [
        'Navigation Accueil, Cartes, Analyses & Profil',
        'Thème centralisé Material 3',
        'Base Android, iOS et Web',
      ],
      en: [
        'Home, Cards, Analytics & Profile screens',
        'Centralized Material 3 theme',
        'Ready for Android, iOS & Web',
      ],
    },
    role: {
      fr: 'Développement Mobile académique',
      en: 'Academic Mobile development',
    },
    technologies: ['Flutter', 'Dart', 'Material 3'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/flutter_portefeuil',
  },
  {
    id: 'react-node-auth',
    categoryKey: 'backend',
    coverTone: 'dark',
    year: '2026',
    context: {
      fr: 'Orange Digital Center / Sonatel Academy',
      en: 'Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'React & Node.js — Auth',
      en: 'React & Node.js — Auth',
    },
    tagline: {
      fr: 'Frontend découplé & API TypeScript',
      en: 'Decoupled frontend & TypeScript API',
    },
    description: {
      fr: 'Socle Full-stack séparant une interface React (Vite) et une API Node.js / Express / Sequelize connectée à MySQL.',
      en: 'Full-stack foundation pairing a React (Vite) frontend with a Node.js / Express / Sequelize MySQL API.',
    },
    highlights: {
      fr: [
        'Dépôt structuré frontend/ et backend/',
        'Typage TypeScript & tests Vitest',
        'Intégration temps réel (LiveKit)',
      ],
      en: [
        'Clean frontend/ & backend/ split',
        'TypeScript typing & Vitest tests',
        'Real-time LiveKit integration',
      ],
    },
    role: {
      fr: 'Mise en place Full-stack académique',
      en: 'Academic Full-stack setup',
    },
    technologies: ['React.js', 'Node.js', 'TypeScript', 'Express', 'MySQL', 'Vitest'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/mon-projet-react-node.js',
  },
];
