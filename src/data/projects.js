/**
 * Projets académiques et personnels sélectionnés à partir des dépôts GitHub réels
 * de Mariama BA (https://github.com/Mariama0022).
 *
 * Toutes les technologies et fonctionnalités ci-dessous ont été vérifiées
 * directement dans les README et fichiers source de chaque dépôt.
 * Aucun projet n'est présenté comme une expérience professionnelle en entreprise.
 */

export const projectCategoryKeys = ['all', 'web', 'mobile', 'backend'];

export const projects = [
  {
    id: 'teranga-market',
    categoryKey: 'web',
    year: '2026',
    context: {
      fr: 'Projet académique — Orange Digital Center / Sonatel Academy',
      en: 'Academic project — Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Teranga Market',
      en: 'Teranga Market',
    },
    description: {
      fr: 'Application e-commerce vitrine et panier développée avec Laravel et Vue 3 (JavaScript), permettant de parcourir un catalogue de produits avec prix en FCFA et suivi de disponibilité.',
      en: 'E-commerce storefront and cart application built with Laravel and Vue 3 (JavaScript), featuring a product catalog priced in FCFA with stock tracking.',
    },
    problem: {
      fr: 'Offrir une expérience d’achat web fluide permettant de rechercher, filtrer et commander des produits tout en gérant le stock et le panier côté client.',
      en: 'Provide a smooth online shopping flow for searching, filtering, and adding products while keeping stock limits and cart state synchronized.',
    },
    features: {
      fr: [
        'Vitrine responsive avec catégories et produits mis en avant (composant réutilisable ProductCard)',
        'Recherche réactive, filtres par catégorie / disponibilité / promotion et tri par prix ou nom',
        'Fiches produits détaillées (/produits/:id) et routes API JSON (/api/store, /api/categories, /api/products)',
        'Panier global géré avec Pinia (quantités limitées par le stock, sous-totaux, total) et panneau latéral BaseDrawer',
      ],
      en: [
        'Responsive storefront with categories and featured items (reusable ProductCard component)',
        'Reactive search, filters by category / stock / discount, and sorting by price or name',
        'Detailed product pages (/produits/:id) and JSON API routes (/api/store, /api/categories, /api/products)',
        'Global shopping cart with Pinia (stock-bounded quantities, subtotals, total) and BaseDrawer side panel',
      ],
    },
    role: {
      fr: 'Développement académique Full Stack (catalogue Vue 3, gestion d’état Pinia, routes Laravel et API JSON)',
      en: 'Academic Full Stack development (Vue 3 catalog, Pinia state management, Laravel routes, and JSON API)',
    },
    technologies: ['Laravel', 'Vue.js', 'Pinia', 'Vue Router', 'Tailwind CSS', 'JavaScript', 'SQLite'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Ya_Awa_Vue.js',
  },
  {
    id: 'trans-sn',
    categoryKey: 'web',
    year: '2026',
    context: {
      fr: 'Projet académique — Orange Digital Center / Sonatel Academy',
      en: 'Academic project — Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Trans.Sn',
      en: 'Trans.Sn',
    },
    description: {
      fr: 'Application web Full Stack construite avec Laravel, Inertia.js, Vue 3 et TypeScript autour de la gestion de comptes, de transferts, de demandes de crédit et de QR Codes.',
      en: 'Full Stack web application built with Laravel, Inertia.js, Vue 3, and TypeScript centered on accounts, transfers, credit requests, and QR codes.',
    },
    problem: {
      fr: 'Centraliser dans une même interface sécurisée les opérations courantes d’un service de transfert (comptes, transactions, distributeurs et vérification par QR Code).',
      en: 'Centralize transfer-service operations (accounts, transactions, agents, and QR code verification) inside one authenticated interface.',
    },
    features: {
      fr: [
        'Authentification sécurisée (inscription, connexion, protection des routes via middleware auth)',
        'Tableau de bord connecté aux modèles User, Compte, Transaction et DemandeCredit',
        'Transferts d’argent, création de distributeurs et workflow de demande / validation / refus de crédit',
        'Génération et vérification de QR Code côté serveur et client (QrCodeController et jsQR)',
      ],
      en: [
        'Authenticated user flow (registration, login, protected routes via auth middleware)',
        'Dashboard backed by User, Compte, Transaction, and DemandeCredit models',
        'Money transfers, agent creation, and credit request / approval / rejection workflow',
        'QR code generation and verification on server and client (QrCodeController and jsQR)',
      ],
    },
    role: {
      fr: 'Développement académique Full Stack (contrôleurs et modèles Laravel, pages Inertia / Vue 3 et TypeScript)',
      en: 'Academic Full Stack development (Laravel controllers and models, Inertia / Vue 3 and TypeScript pages)',
    },
    technologies: ['Laravel', 'PHP', 'Inertia.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'jsQR'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Trans.Sn_Vue.js',
  },
  {
    id: 'reservation-salles',
    categoryKey: 'backend',
    year: '2026',
    context: {
      fr: 'Projet académique — Orange Digital Center / Sonatel Academy',
      en: 'Academic project — Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Réservation de salles',
      en: 'Room Booking Application',
    },
    description: {
      fr: 'Application web de gestion de salles et de réservations développée en PHP 8.3 avec architecture en couches, Composer (PSR-4), Eloquent, MySQL et Docker.',
      en: 'Room and booking management web application built with PHP 8.3 using layered architecture, Composer (PSR-4), Eloquent, MySQL, and Docker.',
    },
    problem: {
      fr: 'Structurer proprement la gestion des salles et de leurs créneaux de réservation tout en assurant la validation des données et un environnement reproductible.',
      en: 'Structure room and booking slot management cleanly while validating input data and keeping the runtime environment reproducible.',
    },
    features: {
      fr: [
        'Architecture modulaire en couches (Controller, Service, Repository, Model, DTO, Validation, Exception)',
        'CRUD complet des salles (liste, création, consultation, modification) avec routage FastRoute',
        'Gestion des réservations : liste, création, détail et annulation avec Respect/Validation',
        'Migrations, script de peuplement (seed.php) et conteneurisation Docker Compose (application + MySQL 8.0)',
      ],
      en: [
        'Modular layered architecture (Controller, Service, Repository, Model, DTO, Validation, Exception)',
        'Full room CRUD (list, create, view, edit) powered by FastRoute',
        'Reservation workflows: list, create, detail, and cancellation with Respect/Validation',
        'Migrations, seed script (seed.php), and Docker Compose setup (app + MySQL 8.0)',
      ],
    },
    role: {
      fr: 'Développement académique Backend & MVC (architecture PHP, routage, base MySQL et configuration Docker)',
      en: 'Academic Backend & MVC development (PHP architecture, routing, MySQL database, and Docker setup)',
    },
    technologies: ['PHP 8.3', 'Composer', 'Eloquent', 'FastRoute', 'MySQL', 'Docker'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/Reservation-Salles',
  },
  {
    id: 'flutter-portefeuil',
    categoryKey: 'mobile',
    year: '2026',
    context: {
      fr: 'Projet académique — Orange Digital Center / Sonatel Academy',
      en: 'Academic project — Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'Portefeuille Mobile (Flutter)',
      en: 'Mobile Wallet UI (Flutter)',
    },
    description: {
      fr: 'Application mobile multiplateforme développée avec Flutter et Dart (Material 3) autour d’une interface de portefeuille personnel organisée en quatre écrans.',
      en: 'Cross-platform mobile application built with Flutter and Dart (Material 3), featuring a personal wallet interface organized into four screens.',
    },
    problem: {
      fr: 'Concevoir une navigation mobile claire et cohérente permettant d’accéder rapidement à la vue d’accueil, aux cartes, aux analyses et au profil.',
      en: 'Design a clear, cohesive mobile navigation flow providing quick access to home, cards, analytics, and profile views.',
    },
    features: {
      fr: [
        'Navigation principale (MainNavigation) structurée autour de quatre vues distinctes',
        'Écrans Accueil (home_screen.dart), Cartes (cards_screen.dart), Analyses (analytics_screen.dart) et Profil (profile_screen.dart)',
        'Thème visuel centralisé dans lib/theme/ utilisant Material 3',
        'Base multiplateforme prête pour Android, iOS et Web',
      ],
      en: [
        'Main navigation shell (MainNavigation) organized around four distinct views',
        'Home, Cards, Analytics, and Profile screens (lib/screens/)',
        'Centralized Material 3 theming inside lib/theme/',
        'Cross-platform structure supporting Android, iOS, and Web',
      ],
    },
    role: {
      fr: 'Développement académique Mobile (écrans Flutter, navigation et thème Material 3)',
      en: 'Academic Mobile development (Flutter screens, navigation, and Material 3 theme)',
    },
    technologies: ['Flutter', 'Dart', 'Material 3'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/flutter_portefeuil',
  },
  {
    id: 'react-node-auth',
    categoryKey: 'backend',
    year: '2026',
    context: {
      fr: 'Projet académique — Orange Digital Center / Sonatel Academy',
      en: 'Academic project — Orange Digital Center / Sonatel Academy',
    },
    title: {
      fr: 'React & Node.js — Socle d’authentification',
      en: 'React & Node.js — Auth Foundation',
    },
    description: {
      fr: 'Projet séparant proprement une interface React (Vite, Tailwind CSS, React Router) et une API backend Node.js / TypeScript / Express / Sequelize connectée à MySQL.',
      en: 'Decoupled project combining a React frontend (Vite, Tailwind CSS, React Router) and a Node.js / TypeScript / Express / Sequelize backend connected to MySQL.',
    },
    problem: {
      fr: 'Mettre en place une base Full Stack claire et typée séparant la couche cliente de l’API serveur avec vérification de types et tests automatisés.',
      en: 'Establish a clean, typed Full Stack foundation separating client UI from server API with type checking and automated tests.',
    },
    features: {
      fr: [
        'Architecture découplée frontend/ (React 19 + Vite + React Router) et backend/ (Express + TypeScript)',
        'Couche de données Sequelize connectée à MySQL pour le socle d’authentification',
        'Scripts de vérification de types (tsc --noEmit) et de tests unitaires (Vitest)',
        'Intégration de composants temps réel côté client (LiveKit)',
      ],
      en: [
        'Decoupled frontend/ (React 19 + Vite + React Router) and backend/ (Express + TypeScript)',
        'Sequelize data layer connected to MySQL for the authentication foundation',
        'Type-checking scripts (tsc --noEmit) and unit tests (Vitest)',
        'Client-side real-time component integration (LiveKit)',
      ],
    },
    role: {
      fr: 'Mise en place académique du socle Frontend React et Backend Node.js / TypeScript',
      en: 'Academic setup of the React frontend and Node.js / TypeScript backend foundation',
    },
    technologies: ['React.js', 'Node.js', 'TypeScript', 'Express', 'Sequelize', 'MySQL', 'Vitest'],
    image: null,
    demoUrl: null,
    githubUrl: 'https://github.com/Mariama0022/mon-projet-react-node.js',
  },
];
