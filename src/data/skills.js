/**
 * Compétences techniques par catégorie (bilingue FR / EN).
 *
 * IMPORTANT : aucun niveau de maîtrise n'est inventé.
 * Renseignez `level` lorsque vous souhaitez afficher votre niveau réel, par exemple :
 *   level: { fr: 'Bases solides', en: 'Solid fundamentals' }
 *   ou simplement level: 'Intermédiaire'
 * Laissez `level: null` pour afficher « Niveau à renseigner » de manière discrète.
 */

export const skillCategories = [
  {
    id: 'frontend',
    title: { fr: 'Frontend', en: 'Frontend' },
    subtitle: {
      fr: 'Interfaces web claires, réactives et accessibles.',
      en: 'Clear, responsive, and accessible web interfaces.',
    },
    skills: [
      {
        name: 'HTML5',
        iconKey: 'html5',
        color: '#E34F26',
        description: {
          fr: 'Structure sémantique et accessible.',
          en: 'Semantic and accessible markup.',
        },
        level: null,
      },
      {
        name: 'CSS3',
        iconKey: 'css3',
        color: '#1572B6',
        description: {
          fr: 'Mise en page responsive et typographie.',
          en: 'Responsive layouts and typography.',
        },
        level: null,
      },
      {
        name: 'JavaScript',
        iconKey: 'javascript',
        color: '#EAB308',
        description: {
          fr: 'Logique applicative et interactivité web.',
          en: 'Application logic and interactivity.',
        },
        level: null,
      },
      {
        name: 'React.js',
        iconKey: 'react',
        color: '#38BDF8',
        description: {
          fr: 'Interfaces modulaires par composants.',
          en: 'Component-driven interfaces.',
        },
        level: null,
      },
      {
        name: 'Vue.js',
        iconKey: 'vue',
        color: '#41B883',
        description: {
          fr: 'Applications web progressives et fluides.',
          en: 'Progressive and fluid web apps.',
        },
        level: null,
      },
    ],
  },
  {
    id: 'backend',
    title: { fr: 'Backend', en: 'Backend' },
    subtitle: {
      fr: 'Logique serveur, API structurées et typage.',
      en: 'Server-side logic, structured APIs, and typing.',
    },
    skills: [
      {
        name: 'PHP',
        iconKey: 'php',
        color: '#777BB4',
        description: {
          fr: 'Développement serveur web classique.',
          en: 'Server-side web development.',
        },
        level: null,
      },
      {
        name: 'Laravel',
        iconKey: 'laravel',
        color: '#FF2D20',
        description: {
          fr: 'Architecture MVC et API REST.',
          en: 'MVC architecture and REST APIs.',
        },
        level: null,
      },
      {
        name: 'Node.js',
        iconKey: 'nodejs',
        color: '#5FA04E',
        description: {
          fr: 'Services JavaScript côté serveur.',
          en: 'Server-side JavaScript services.',
        },
        level: null,
      },
      {
        name: 'TypeScript',
        iconKey: 'typescript',
        color: '#3178C6',
        description: {
          fr: 'Typage statique et fiabilité du code.',
          en: 'Static typing and code reliability.',
        },
        level: null,
      },
    ],
  },
  {
    id: 'databases',
    title: { fr: 'Bases de données', en: 'Databases' },
    subtitle: {
      fr: 'Modélisation relationnelle et gestion fiable des données.',
      en: 'Relational modeling and reliable data storage.',
    },
    skills: [
      {
        name: 'MySQL',
        iconKey: 'mysql',
        color: '#2E6288',
        description: {
          fr: 'Stockage relationnel pour applications web.',
          en: 'Relational storage for web apps.',
        },
        level: null,
      },
      {
        name: 'SQLite',
        iconKey: 'sqlite',
        color: '#2D6E9F',
        description: {
          fr: 'Base légère embarquée et mobile.',
          en: 'Lightweight embedded and mobile DB.',
        },
        level: null,
      },
      {
        name: 'PostgreSQL',
        iconKey: 'postgresql',
        color: '#3D6A94',
        description: {
          fr: 'Base relationnelle avancée et robuste.',
          en: 'Advanced, robust relational DB.',
        },
        level: null,
      },
    ],
  },
  {
    id: 'mobile',
    title: { fr: 'Développement mobile', en: 'Mobile Development' },
    subtitle: {
      fr: 'Applications mobiles multiplateformes Android et iOS.',
      en: 'Cross-platform mobile apps for Android and iOS.',
    },
    skills: [
      {
        name: 'Flutter',
        iconKey: 'flutter',
        color: '#0284C7',
        description: {
          fr: 'Interfaces mobiles natives multiplateformes.',
          en: 'Cross-platform native mobile UIs.',
        },
        level: null,
      },
      {
        name: 'Dart',
        iconKey: 'dart',
        color: '#0175C2',
        description: {
          fr: 'Langage typé associé à Flutter.',
          en: 'Typed language powering Flutter.',
        },
        level: null,
      },
    ],
  },
  {
    id: 'tools',
    title: { fr: 'Outils', en: 'Tools' },
    subtitle: {
      fr: 'Versionnement, conteneurisation, édition et maquettage.',
      en: 'Version control, containers, editing, and design.',
    },
    skills: [
      {
        name: 'Git',
        iconKey: 'git',
        color: '#F05032',
        description: {
          fr: 'Suivi de versions et branches propres.',
          en: 'Version tracking and clean branching.',
        },
        level: null,
      },
      {
        name: 'GitHub',
        iconKey: 'github',
        color: 'rgb(var(--ink))',
        description: {
          fr: 'Dépôts distants et collaboration.',
          en: 'Remote repositories and teamwork.',
        },
        level: null,
      },
      {
        name: 'Docker',
        iconKey: 'docker',
        color: '#2496ED',
        description: {
          fr: 'Conteneurs et environnements cohérents.',
          en: 'Containers and consistent environments.',
        },
        level: null,
      },
      {
        name: 'Visual Studio Code',
        iconKey: 'vscode',
        color: '#007ACC',
        description: {
          fr: 'Environnement de développement principal.',
          en: 'Primary code editor and workspace.',
        },
        level: null,
      },
      {
        name: 'Figma',
        iconKey: 'figma',
        color: '#F24E1E',
        description: {
          fr: 'Maquettes d’interfaces et prototypage.',
          en: 'UI wireframing and prototyping.',
        },
        level: null,
      },
    ],
  },
];
