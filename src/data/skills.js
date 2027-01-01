/**
 * Compétences techniques par catégorie (bilingue FR / EN).
 * Couleurs officielles conservées en permanence sur les icônes.
 * Aucun niveau de maîtrise inventé (`level: null` modifiable à tout moment).
 */

export const skillCategories = [
  {
    id: 'frontend',
    title: { fr: 'Frontend', en: 'Frontend' },
    skills: [
      { name: 'HTML5', iconKey: 'html5', color: '#E34F26', level: null },
      { name: 'CSS3', iconKey: 'css3', color: '#1572B6', level: null },
      { name: 'JavaScript', iconKey: 'javascript', color: '#EAB308', level: null },
      { name: 'React.js', iconKey: 'react', color: '#38BDF8', level: null },
      { name: 'Vue.js', iconKey: 'vue', color: '#41B883', level: null },
    ],
  },
  {
    id: 'backend',
    title: { fr: 'Backend', en: 'Backend' },
    skills: [
      { name: 'PHP', iconKey: 'php', color: '#777BB4', level: null },
      { name: 'Laravel', iconKey: 'laravel', color: '#FF2D20', level: null },
      { name: 'Node.js', iconKey: 'nodejs', color: '#5FA04E', level: null },
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6', level: null },
    ],
  },
  {
    id: 'databases',
    title: { fr: 'Bases de données', en: 'Databases' },
    skills: [
      { name: 'MySQL', iconKey: 'mysql', color: '#2E6288', level: null },
      { name: 'SQLite', iconKey: 'sqlite', color: '#2D6E9F', level: null },
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#3D6A94', level: null },
    ],
  },
  {
    id: 'mobile',
    title: { fr: 'Mobile', en: 'Mobile' },
    skills: [
      { name: 'Flutter', iconKey: 'flutter', color: '#0284C7', level: null },
      { name: 'Dart', iconKey: 'dart', color: '#0175C2', level: null },
    ],
  },
  {
    id: 'tools',
    title: { fr: 'Outils', en: 'Tools' },
    skills: [
      { name: 'Git', iconKey: 'git', color: '#F05032', level: null },
      { name: 'GitHub', iconKey: 'github', color: 'rgb(var(--ink))', level: null },
      { name: 'Docker', iconKey: 'docker', color: '#2496ED', level: null },
      { name: 'Postman', iconKey: 'postman', color: '#FF6C37', level: null },
      { name: 'Swagger', iconKey: 'swagger', color: '#65A30D', level: null },
      { name: 'VS Code', iconKey: 'vscode', color: '#007ACC', level: null },
      { name: 'Figma', iconKey: 'figma', color: '#F24E1E', level: null },
    ],
  },
];
