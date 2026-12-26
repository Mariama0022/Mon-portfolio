# Portfolio professionnel — Mariama BA

Vitrine personnelle de **Mariama BA**, **Développeuse Full Stack Junior** et étudiante en informatique basée à Dakar (Sénégal), présentant son parcours, ses compétences techniques, ses projets académiques issus de GitHub, son CV PDF téléchargeable et ses coordonnées.

---

## 1. Objectif et démarche de conception

Ce portfolio a été pensé comme une **vitrine éditoriale sobre et authentique**, loin des templates surchargés :

- **Honnêteté du contenu** : aucune expérience professionnelle en entreprise, aucun diplôme et aucun pourcentage de maîtrise fictifs. Les 5 projets affichés proviennent de dépôts GitHub réels (`github.com/Mariama0022`) et sont présentés comme des **projets académiques et personnels** (Orange Digital Center / Sonatel Academy).
- **Accords au féminin** dans toute la version française (*développeuse*, *étudiante*, *passionnée*).
- **Séparation propre** entre les **données** (`src/data/`), la **logique globale** (`src/context/`) et l'**interface** (`src/components/`) afin de pouvoir tout mettre à jour sans toucher au code des composants.
- **Évolutivité** : possibilité d'ajouter des projets, des captures d'écran, des niveaux réels ou de connecter un service d'envoi d'e-mail très facilement.

---

## 2. Langages, frameworks et bibliothèques utilisés

| Technologie | Version | Rôle dans le projet |
| :--- | :--- | :--- |
| **HTML5** | — | Structure sémantique, balises SEO, Open Graph et accessibilité (`lang`, `aria-*`). |
| **CSS3** | — | Tokens de couleur (`:root` et `.dark`), animations discrètes, scrollbar personnalisée et prise en charge de `prefers-reduced-motion`. |
| **JavaScript (ES2022+ / JSX)** | — | Logique des composants, filtres, validation du formulaire, détection du CV PDF, persistance `localStorage`. |
| **React.js** | `^18.3.1` | Construction de l'interface par composants réutilisables et hooks (`useState`, `useEffect`, `useRef`, `useContext`). |
| **Tailwind CSS** | `^3.4.17` | Mise en page responsive (mobile, tablette, ordinateur), espacements, typographie et mode sombre via classe (`darkMode: 'class'`). |
| **Vite** | `^5.4.11` | Serveur de développement rapide (`HMR`) et compilation optimisée pour la production (`dist/`). |
| **Lucide React** | `^0.468.0` | Icônes filaires sobres pour la navigation et l'interface (flèches, menu, soleil/lune, contact, PDF…). |
| **React Icons** | `^5.4.0` | Logos officiels des technologies dans la section Compétences (`react-icons/si`, `react-icons/fa6`, `react-icons/vsc`). |
| **PostCSS & Autoprefixer** | `^8.4` / `^10.4` | Traitement CSS et compatibilité navigateurs pour Tailwind CSS. |

*(Pour la génération du fichier `public/documents/cv.pdf`, un gabarit HTML/CSS dédié au format A4 a été converti en PDF via Google Chrome en mode headless, puis vérifié page par page avec `pdftoppm`.)*

---

## 3. Identité visuelle et typographie

### Palette de couleurs

Définie avec des variables CSS sémantiques dans `src/index.css` et reliée à `tailwind.config.js` :

| Rôle | Mode clair (défaut) | Mode sombre (`.dark`) |
| :--- | :--- | :--- |
| **Fond principal (`paper`)** | `#F7F4EE` (ivoire / crème doux) | `#151312` (noir chaud) |
| **Fond secondaire (`paper-subtle`)** | `#EFE9DF` (beige clair) | `#1F1B1A` (espresso doux) |
| **Texte principal (`ink`)** | `#24211F` (noir profond chaud) | `#F3EEE6` (crème) |
| **Texte secondaire (`ink-muted`)** | `#77716B` (gris chaud) | `#B2AAA0` (pierre douce) |
| **Accent (`burgundy`)** | `#762F43` (bordeaux élégant) | `#CC8093` (bordeaux doux lisible) |
| **Accent discret (`olive`)** | `#58634B` (vert olive) | `#94A682` (sauge olive) |
| **Bordures / filets (`rule`)** | `#DED8CE` | `#342E2B` |

### Typographie

Chargée depuis Google Fonts dans `index.html` :
- **Cormorant Garamond** (Serif) : grands titres, nom, signature et accents italiques.
- **DM Sans** (Sans-serif) : paragraphes, boutons, navigation et formulaires (échelle confortable de 13 px minimum pour les métadonnées à 16–18 px pour la lecture).
- **JetBrains Mono** (Monospace) : numéros de sections, dates, années et listes de technologies.

---

## 4. Architecture du projet

```text
portfoliot/
├── public/
│   └── documents/
│       ├── cv.pdf                  # CV officiel de 2 pages A4 (téléchargeable et consultable)
│       └── README.txt              # Mémo rapide sur l'emplacement du CV
│
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── portrait.jpg        # Photo professionnelle de Mariama BA (1106×1280, 113 Ko)
│   │
│   ├── context/
│   │   ├── ThemeContext.jsx        # Gestion et persistance du mode clair / sombre
│   │   └── LanguageContext.jsx     # Gestion et persistance du français / anglais + SEO dynamique
│   │
│   ├── data/
│   │   ├── profile.js              # Identité, photo, formations, langues, coordonnées et réseaux
│   │   ├── skills.js               # Compétences par catégorie + couleurs officielles des logos
│   │   ├── projects.js             # 5 projets académiques vérifiés sur GitHub (FR / EN)
│   │   └── translations.js         # Tous les libellés d'interface en français et en anglais
│   │
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation fixe, section active, FR/EN, thème et menu mobile
│   │   ├── Hero.jsx                # Accueil en 2 colonnes + cadre portrait + boutons d'action
│   │   ├── About.jsx               # Profil, formations (ODC, UN-CHK, Bac), langues et démarche
│   │   ├── Skills.jsx              # Compétences filtrables avec logos officiels en couleur
│   │   ├── Projects.jsx            # Galerie éditoriale alternée filtrable par catégorie
│   │   ├── Resume.jsx              # Détection automatique du PDF, aperçu intégré et téléchargement
│   │   ├── Contact.jsx             # Coordonnées, réseaux et formulaire validé côté client
│   │   ├── Footer.jsx              # Pied de page minimaliste avec année dynamique
│   │   ├── Reveal.jsx              # Apparition douce au défilement (IntersectionObserver)
│   │   └── SectionHeader.jsx       # En-tête éditorial réutilisable (numéro, titre, filet)
│   │
│   ├── App.jsx                     # Assemblage des sections + lien d'évitement clavier
│   ├── main.jsx                    # Point d'entrée React (ThemeProvider + LanguageProvider)
│   └── index.css                   # Tokens CSS, thèmes clair/sombre et classes utilitaires
│
├── index.html                      # Balises SEO, favicon SVG, polices et script anti-flash
├── tailwind.config.js              # Configuration Tailwind (couleurs, polices, animations)
├── postcss.config.js               # Plugins PostCSS
├── vite.config.js                  # Configuration Vite + plugin React
├── package.json                    # Dépendances et scripts npm
└── README.md                       # Documentation du projet
```

---

## 5. Comment fonctionne l'application (de bout en bout)

Voici le parcours exact lorsqu'une personne ouvre le portfolio dans son navigateur :

1. **Chargement de `index.html`** : le navigateur charge les polices Google Fonts, les balises SEO et exécute immédiatement le script anti-flash qui lit `localStorage` pour appliquer le dernier thème (`light` / `dark`) et la dernière langue (`fr` / `en`) choisis.
2. **Démarrage de React (`src/main.jsx`)** : Vite charge `src/main.jsx`, qui importe le CSS global (`src/index.css`) et enveloppe toute l'application dans deux contextes :
   - `ThemeProvider` (`src/context/ThemeContext.jsx`) : fournit le thème actif et la fonction `toggleTheme()`.
   - `LanguageProvider` (`src/context/LanguageContext.jsx`) : fournit la langue active, les traductions `t` et l'utilitaire `pick()` pour lire les textes bilingues `{ fr, en }`.
3. **Affichage de la page (`src/App.jsx`)** : `App.jsx` assemble les 8 sections dans l'ordre (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Resume`, `Contact`, `Footer`). Chaque composant lit ses données dans `src/data/` au lieu de les coder en dur.
4. **Interactions en direct** :
   - **Navigation** : `Navbar.jsx` utilise un `IntersectionObserver` pour détecter la section visible et souligner le bon lien ; sur mobile, elle ouvre un menu déroulant.
   - **Changement de thème** : cliquer sur Soleil / Lune ajoute ou retire la classe `.dark` sur `<html>`, ce qui bascule instantanément toutes les couleurs CSS (`--paper`, `--ink`, `--burgundy`…), et sauvegarde le choix.
   - **Changement de langue** : cliquer sur `FR / EN` recharge tous les textes de l'interface, les données bilingues et les métadonnées SEO (`<title>`, `<meta name="description">`, `<html lang>`).
   - **Filtres Compétences & Projets** : cliquer sur une catégorie met à jour un état React (`useState`) qui filtre immédiatement la liste affichée sans recharger la page.
   - **Animations au défilement** : `Reveal.jsx` observe l'entrée de chaque bloc dans l'écran pour le faire apparaître en douceur (désactivé automatiquement si le système demande moins d'animations).
   - **CV PDF** : `Resume.jsx` vérifie par une requête `HEAD` si `/documents/cv.pdf` est disponible. Si oui, il affiche l'aperçu `<iframe>` et active la consultation / le téléchargement direct.
   - **Formulaire de contact** : `Contact.jsx` contrôle chaque champ à la soumission (`validate()`), affiche les éventuelles erreurs sous le champ concerné et, tant qu'aucun service d'e-mail n'est branché, prévient clairement le visiteur sans simuler un faux envoi.

```text
index.html  ──▶  src/main.jsx  ──▶  ThemeProvider + LanguageProvider  ──▶  src/App.jsx
                                                                                │
                              ┌─────────────────────────┬───────────────────────┴─────────────┐
                              ▼                         ▼                                     ▼
                         src/data/*                src/components/*                   public/documents/cv.pdf
                    (profil, projets,        (Navbar, Hero, About, Skills,           (détecté, prévisualisé
                     compétences, FR/EN)      Projects, Resume, Contact, Footer)      et téléchargé en PDF)
```

---

## 6. Que fait ce fichier (`README.md`) — et les fichiers à la racine ?

**Ce fichier `README.md`** est la **fiche de présentation et le mode d'emploi** du projet :
- Il n'est **pas** affiché sur le site web lui-même et n'influence pas son fonctionnement.
- Il sert de **point d'entrée documentaire** : sur GitHub, il s'affiche automatiquement sous la liste des fichiers pour expliquer à un recruteur, un développeur ou à vous-même comment le projet est construit, comment le lancer, comment le modifier et comment le déployer.
- Il est écrit en **Markdown** (`.md`), un format texte léger facile à lire et à versionner.

Voici également le rôle des autres fichiers situés à la racine :
- **`index.html`** : la page HTML unique qui accueille l'application React (application de type *SPA — Single Page Application*).
- **`package.json`** : la carte d'identité du projet npm (nom, scripts `dev` / `build` / `preview` et liste des dépendances).
- **`package-lock.json`** : fige les versions exactes installées pour que le projet fonctionne à l'identique sur n'importe quel ordinateur.
- **`vite.config.js`** : configure Vite (notamment le plugin React pour transformer le JSX).
- **`tailwind.config.js`** : déclare les couleurs, polices et le mode sombre (`class`) utilisés par Tailwind CSS.
- **`postcss.config.js`** : connecte Tailwind CSS et Autoprefixer lors de la compilation CSS.
- **`.gitignore`** : indique à Git quels dossiers ne doivent pas être envoyés sur GitHub (`node_modules/`, `dist/`…).

---

## 7. Fonctionnement détaillé par section

### A. Thème clair / sombre (`ThemeContext.jsx`)
- Le mode **clair** (ivoire & bordeaux) est actif par défaut.
- Le bouton Soleil / Lune dans la barre de navigation ajoute ou retire la classe `.dark` sur `<html>`.
- Le choix est enregistré dans `localStorage` sous la clé `mariama-theme`.
- Un petit script dans `index.html` applique le thème sauvegardé **avant le premier affichage** pour éviter tout flash visuel au rechargement.

### B. Version française / anglaise (`LanguageContext.jsx` + `translations.js`)
- Les libellés de l'interface sont stockés dans `src/data/translations.js` (`fr` et `en`).
- Les données personnelles, compétences et projets acceptent un objet `{ fr: '...', en: '...' }` (ou une simple chaîne de caractères si la traduction n'est pas encore prête) grâce à la fonction utilitaire `pickText`.
- Changer de langue met aussi à jour `<html lang>`, `<title>` et les balises `<meta name="description">` / Open Graph.
- Le choix est sauvegardé dans `localStorage` sous la clé `mariama-language`.

### C. Navigation et animations (`Navbar.jsx`, `Reveal.jsx`)
- `IntersectionObserver` détecte automatiquement la section visible pour souligner le lien actif dans le menu.
- Sur mobile et tablette, la navigation bascule vers un menu déroulant épuré.
- `Reveal.jsx` fait apparaître chaque bloc en douceur au défilement et respecte le réglage système `prefers-reduced-motion`.

### D. Compétences et logos officiels (`Skills.jsx`, `skills.js`)
- Organisées en 5 catégories : **Frontend**, **Backend**, **Bases de données**, **Développement mobile** et **Outils**.
- Chaque logo conserve en permanence sa **couleur officielle** (HTML5 `#E34F26`, CSS3 `#1572B6`, JavaScript `#EAB308`, React `#38BDF8`, Vue `#41B883`, PHP `#777BB4`, Laravel `#FF2D20`, Flutter `#0284C7`, etc.) et GitHub s'adapte au thème actif via `rgb(var(--ink))`.
- Aucun pourcentage ni niveau inventé : un champ `level` permet d'ajouter votre niveau réel à tout moment.

### E. Projets vérifiés sur GitHub (`Projects.jsx`, `projects.js`)
Les 5 projets retenus après inspection des dépôts de `https://github.com/Mariama0022` :
1. **Teranga Market** (`Ya_Awa_Vue.js`) — Applications Web (Laravel, Vue 3, Pinia, SQLite)
2. **Trans.Sn** (`Trans.Sn_Vue.js`) — Applications Web (Laravel, Inertia.js, Vue 3, TypeScript, jsQR)
3. **Réservation de salles** (`Reservation-Salles`) — Backend et API (PHP 8.3, Composer PSR-4, Eloquent, FastRoute, MySQL, Docker)
4. **Portefeuille Mobile** (`flutter_portefeuil`) — Applications Mobiles (Flutter, Dart, Material 3)
5. **React & Node.js — Socle d'authentification** (`mon-projet-react-node.js`) — Backend et API (React 19, Vite, Node.js, TypeScript, Express, Sequelize, MySQL, Vitest)

Chaque fiche présente : description, problématique, fonctionnalités réellement développées, rôle, technologies et lien GitHub direct.

### F. Intégration du CV PDF (`Resume.jsx`)
- Le fichier est servi depuis `public/documents/cv.pdf` (accessible via `/documents/cv.pdf`).
- Le composant effectue une requête `HEAD` pour vérifier que le PDF est bien présent et de type `application/pdf`.
- S'il est présent : aperçu intégré (`<iframe>`), bouton **Télécharger mon CV** (`download="CV-Mariama-BA.pdf"`) et bouton **Ouvrir dans un nouvel onglet**.
- S'il est absent : un message discret s'affiche à la place d'un faux aperçu.

### G. Formulaire de contact (`Contact.jsx`)
- Validation complète côté client (nom, format d'e-mail, sujet, longueur minimale du message) avec messages d'erreur accessibles (`aria-invalid`, `aria-describedby`).
- Aucun envoi fictif : tant qu'aucun service externe n'est configuré, un encadré indique clairement à l'utilisateur qu'il peut écrire directement à `bamariama952@gmail.com`.

---

## 8. Comment personnaliser le portfolio

| Ce que vous voulez changer | Fichier à modifier |
| :--- | :--- |
| Coordonnées, bio, formations, langues, liens sociaux | `src/data/profile.js` |
| Photo de profil | Remplacer `src/assets/images/portrait.jpg` |
| Niveaux réels de compétences | Renseigner `level: { fr: '...', en: '...' }` dans `src/data/skills.js` |
| Ajouter / modifier un projet | Éditer le tableau `projects` dans `src/data/projects.js` |
| Ajouter une capture d'écran de projet | Déposer l'image dans `src/assets/images/`, l'importer dans `projects.js` et la passer au champ `image` |
| Mettre à jour le CV | Remplacer `public/documents/cv.pdf` (même nom de fichier) |
| Traductions / libellés d'interface | `src/data/translations.js` |
| Couleurs du thème | Variables `:root` et `.dark` dans `src/index.css` |
| Connecter un vrai envoi d'e-mail | Remplacer le bloc `setFeedback(...)` de `handleSubmit` dans `src/components/Contact.jsx` (ex. Formspree ou EmailJS) |

---

## 9. Lancer le projet en local

Prérequis : **Node.js** (18+) et **npm**.

```bash
# 1. Installer les dépendances (à faire une seule fois)
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvrez ensuite l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

### Compiler et tester la version de production

```bash
# Génère le dossier optimisé dist/
npm run build

# Prévisualise localement le build final
npm run preview
```

---

## 10. Déployer le portfolio en ligne

Une fois le dossier poussé sur un dépôt **GitHub**, vous pouvez le publier gratuitement :

- **Vercel** (recommandé) : importez le dépôt GitHub — Vercel détecte automatiquement Vite et déploie avec HTTPS.
- **Netlify** : choisissez le dépôt avec la commande de build `npm run build` et le dossier de publication `dist`.
- **GitHub Pages** : ajoutez `base: '/nom-du-depot/'` dans `vite.config.js`, compilez avec `npm run build` puis publiez le contenu de `dist/`.

---

## 11. Auteure

**Mariama BA** — Développeuse Full Stack Junior
- E-mail : [bamariama952@gmail.com](mailto:bamariama952@gmail.com)
- GitHub : [github.com/Mariama0022](https://github.com/Mariama0022)
- LinkedIn : [linkedin.com/in/mariama-ba-042145257](https://www.linkedin.com/in/mariama-ba-042145257/)
- Localisation : Dakar, Sénégal
