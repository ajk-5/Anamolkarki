export type PortfolioProject = {
  title: string;
  shortTitle: string;
  role: string;
  period: string;
  stack: string[];
  description: string[];
  caseStudyHref?: string;
  liveUrl?: string;
  gradient: string;
};

// Shared catalogue for the home carousel and the dedicated projects page.
export const PROJECTS: PortfolioProject[] = [
  {
    "shortTitle": "90sTimes",
    "title": "90sTimes — Plateforme d’actualités par IA",
    "role": "Chef de projet · Développeur",
    "period": "Depuis février 2025",
    "stack": [
      "Next.js",
      "ASP.NET Core",
      "PostgreSQL",
      "Gemini",
      "OAuth",
      "Docker",
      "Nginx"
    ],
    "description": [
      "Plateforme d’actualités intégrant l’IA générative dans la rédaction d’articles.",
      "Architecture full stack avec API REST, interface Next.js et base PostgreSQL.",
      "Back-office éditorial et génération de contenus assistée par Gemini.",
      "Authentification Google OAuth, commentaires et interactions avec les lecteurs.",
      "Services complémentaires : météo locale, jeux et outils web."
    ],
    "liveUrl": "https://www.90stimes.com",
    "caseStudyHref": "/90stimes.com",
    "gradient": "from-fuchsia-400/40 via-rose-300/30 to-amber-200/20"
  },
  {
    "shortTitle": "NexoraSafeRoad",
    "title": "NexoraSafeRoad — Détection intelligente d’accidents",
    "role": "Projet en équipe · EFREI",
    "period": "2026",
    "stack": [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "YOLO",
      "OpenCV",
      "PostgreSQL"
    ],
    "description": [
      "Analyse de vidéos routières pour détecter les accidents et estimer leur gravité.",
      "Production d’un extrait vidéo et d’un incident géolocalisé à examiner.",
      "Validation humaine avant toute notification aux services d’intervention.",
      "Console de suivi des interventions, gestion des rôles et administration des modèles.",
      "Architecture séparant le frontend, l’API et le pipeline de vision artificielle."
    ],
    "liveUrl": "https://github.com/ajk-5/NexoraSafeRoad",
    "gradient": "from-sky-400/40 via-cyan-300/30 to-emerald-200/20"
  },
  {
    "shortTitle": "Christian AI",
    "title": "Christian AI (AllergyLab) — Agent d’analyse de données",
    "role": "Projet en équipe · EFREI",
    "period": "Novembre 2026",
    "stack": [
      "Python",
      "React",
      "FastAPI",
      "LLM",
      "Agents IA",
      "Open Data"
    ],
    "description": [
      "Agent capable de répondre à des questions en français sur les données du Allergen Chip Challenge.",
      "Génération et exécution de code Python pour interroger et analyser les données.",
      "Réponses structurées avec statut, valeur et justification ; abstention si les données sont insuffisantes.",
      "Interface web de conversation et intégration de données ouvertes complémentaires.",
      "Projet publié comme réutilisation sur data.gouv.fr."
    ],
    "liveUrl": "https://github.com/ajk-5/CHRISTIAN-AI",
    "gradient": "from-violet-400/40 via-fuchsia-300/30 to-rose-200/20"
  },
  {
    "shortTitle": "Paris-Guru",
    "title": "Paris-Guru — Guide intelligent pour Paris",
    "role": "Chef de projet · Développeur",
    "period": "Depuis août 2025 · En développement",
    "stack": [
      "React Native",
      "Expo",
      "Next.js",
      "ASP.NET Core",
      "FastAPI",
      "PostGIS",
      "OpenStreetMap"
    ],
    "description": [
      "Guide géolocalisé du patrimoine, des lieux culturels et des découvertes à proximité.",
      "Carte interactive, alertes de proximité et journal des lieux visités.",
      "Planification d’itinéraires à pied assistée par IA, selon les préférences et la durée.",
      "Routage piéton OpenStreetMap et requêtes spatiales PostGIS.",
      "Applications mobile et web ; mode caméra avec boussole et distances."
    ],
    "gradient": "from-emerald-400/40 via-teal-300/30 to-cyan-200/20"
  },
  {
    "shortTitle": "NavXpert",
    "title": "NAVXPERT — Application de mobilité",
    "role": "Développeur",
    "period": "Septembre 2024 – février 2025",
    "stack": [
      "C#",
      "ASP.NET Core",
      "React",
      "TypeScript",
      "PostgreSQL",
      "EF Core",
      "Leaflet",
      "Docker"
    ],
    "description": [
      "Application de navigation et de suivi des transports en Île-de-France.",
      "Intégration des données Île-de-France Mobilités et visualisation des perturbations.",
      "Suggestions d’itinéraires alternatifs et cartes interactives.",
      "API REST, persistance relationnelle et conteneurisation des services."
    ],
    "liveUrl": "https://navxpert.anamolkarki.com",
    "gradient": "from-amber-300/40 via-orange-300/30 to-rose-200/20"
  },
  {
    "shortTitle": "World AI and Tech",
    "title": "World AI and Tech — Plateforme éditoriale assistée par IA",
    "role": "Projet logiciel",
    "period": "Projet personnel",
    "stack": [
      "ASP.NET Core",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    "description": [
      "Architecture monolithique modulaire séparant domaine, application et infrastructure.",
      "Collecte de sources RSS, regroupement des sujets et génération de brouillons assistée par IA.",
      "Pipeline de validation, revue éditoriale et publication.",
      "Administration avec authentification, rôles, limitation de débit et journal d’audit.",
      "Métadonnées SEO, tests et contrôles de santé."
    ],
    "liveUrl": "https://github.com/ajk-5/World-Ai-and-Tech",
    "gradient": "from-fuchsia-400/40 via-rose-300/30 to-amber-200/20"
  },
  {
    "shortTitle": "WebCraft Solutions",
    "title": "WebCraft Solutions — Catalogue de projets et formations",
    "role": "Projet académique",
    "period": "2026",
    "stack": [
      "React",
      "JavaScript",
      "React Router",
      "Bootstrap",
      "Vite",
      "REST"
    ],
    "description": [
      "Portail de consultation de projets et de formations alimenté par deux API REST.",
      "Recherche en temps réel, filtres dynamiques et détails en modale.",
      "Formulaire d’inscription avec validation et gestion des erreurs.",
      "Composants et hooks réutilisables pour limiter la duplication."
    ],
    "liveUrl": "https://github.com/ajk-5/Anonyme2",
    "gradient": "from-sky-400/40 via-cyan-300/30 to-emerald-200/20"
  },
  {
    "shortTitle": "Studio Riff",
    "title": "Studio Riff — API de réservation",
    "role": "Projet académique",
    "period": "2026",
    "stack": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Valkey",
      "Docker",
      "REST"
    ],
    "description": [
      "API de consultation des salles et de gestion des réservations.",
      "Migrations SQL, index de planning et cache des disponibilités.",
      "Invalidation du cache après création ou annulation d’une réservation.",
      "Tests, sauvegarde et restauration de la base de données."
    ],
    "liveUrl": "https://github.com/ajk-5/Examen-Backend",
    "gradient": "from-violet-400/40 via-fuchsia-300/30 to-rose-200/20"
  },
  {
    "shortTitle": "WT4Q",
    "title": "WT4Q — Application web full stack",
    "role": "Projet logiciel",
    "period": "Projet personnel",
    "stack": [
      "Next.js",
      "ASP.NET Core",
      "JWT",
      "SMTP"
    ],
    "description": [
      "Application web avec frontend Next.js et backend .NET.",
      "Authentification par cookies sécurisés et vérification des rôles côté serveur.",
      "Signalement de commentaires et notifications dans le tableau de bord administrateur.",
      "Formulaire de contact et confirmation par e-mail."
    ],
    "liveUrl": "https://github.com/ajk-5/WT4Q",
    "gradient": "from-emerald-400/40 via-teal-300/30 to-cyan-200/20"
  },
  {
    "shortTitle": "StreamFlix",
    "title": "StreamFlix — Interface de streaming",
    "role": "Projet académique",
    "period": "2026",
    "stack": [
      "HTML",
      "CSS",
      "Bootstrap",
      "Sass"
    ],
    "description": [
      "Migration d’une interface CSS native vers Bootstrap 5.3 et Sass.",
      "Organisation des styles selon l’architecture Sass 7-1.",
      "Personnalisation du thème sombre et composants d’interface réutilisables.",
      "Compilation des styles avec source maps et CSS minifié."
    ],
    "gradient": "from-amber-300/40 via-orange-300/30 to-rose-200/20"
  },
  {
    "shortTitle": "É-Conomitiens",
    "title": "É-Conomitiens — Suivi de la consommation électrique",
    "role": "Développeur",
    "period": "Mars – juillet 2024",
    "stack": [
      "C#",
      "WPF",
      "MVVM",
      "XAML",
      "MySQL",
      "Arduino"
    ],
    "description": [
      "Application desktop de suivi de la consommation électrique.",
      "Collecte et visualisation de mesures énergétiques avec Arduino.",
      "Interface WPF structurée selon le modèle MVVM.",
      "Développement en équipe avec la méthode Scrum."
    ],
    "liveUrl": "https://github.com/ajk-5/E-CONOMITIENS",
    "gradient": "from-fuchsia-400/40 via-rose-300/30 to-amber-200/20"
  },
  {
    "shortTitle": "ESIEAccasion",
    "title": "ESIEAccasion — Marketplace entre étudiants",
    "role": "Chef de projet · Développeur",
    "period": "Septembre 2023 – février 2024",
    "stack": [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "MVC"
    ],
    "description": [
      "Plateforme de vente et d’achat d’articles d’occasion entre étudiants.",
      "Architecture MVC et base de données relationnelle.",
      "Messagerie entre utilisateurs et système d’évaluation."
    ],
    "liveUrl": "https://github.com/ajk-5/Accassion",
    "gradient": "from-sky-400/40 via-cyan-300/30 to-emerald-200/20"
  },
  {
    "shortTitle": "Astavoid",
    "title": "Astavoid — Jeu des mines spatial",
    "role": "Chef de projet · Développeur",
    "period": "Mars – juillet 2023",
    "stack": [
      "JavaScript",
      "Node.js",
      "Nunjucks",
      "HTML",
      "CSS"
    ],
    "description": [
      "Jeu de réflexion interactif inspiré du démineur dans un univers spatial.",
      "Interface web et rendu des vues avec Nunjucks.",
      "Progression et système de score."
    ],
    "liveUrl": "https://astavoid.anamolkarki.com",
    "gradient": "from-violet-400/40 via-fuchsia-300/30 to-rose-200/20"
  }
];
