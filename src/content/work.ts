export type Job = {
  org: string;
  role: string;
  context: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
};

// hidden : projet masqué du site (gardé ici pour pouvoir le réafficher)
// demo et code : liens publics (démo en ligne, dépôt GitHub)
// image : capture réelle du projet dans public/projects/
export type LabItem = {
  name: string;
  kind: string;
  line: string;
  stack?: string[];
  image?: string;
  demo?: string;
  code?: string;
  hidden?: boolean;
  // data : projets data & IA, affichés dans leur propre bloc en tête
  area?: 'data';
};

const gh = 'https://github.com/mazounirayan/';
const pages = 'https://mazounirayan.github.io/';

export const work: Job[] = [
  {
    org: 'RT Solutions',
    role: 'Développeur IA — analyse de rayons et prévision des ventes',
    context: 'Projet de fin d’études, puis mission freelance',
    period: 'Mars — nov. 2026',
    summary: 'Mémoire de fin d’études (mars à juin 2026) prolongé en mission freelance (juillet à novembre) : une plateforme IA pour la grande distribution, qui analyse les rayons à partir d’une simple photo.',
    points: [
      'J’ai découpé et développé le back-end en 5 microservices Python avec FastAPI.',
      'J’ai intégré YOLOv11 pour détecter les produits en rayon et des modèles multimodaux (VLM/LLM) pour les identifier par leur code EAN.',
      'J’ai développé un module de prévision des ventes qui croise l’historique avec la météo et le calendrier scolaire.',
      'J’ai construit le tableau de bord web en Next.js et l’application mobile terrain en React Native.',
      'J’ai formé le client à son produit et à l’usage de l’IA pour le faire évoluer.',
    ],
    stack: ['Python', 'FastAPI', 'YOLOv11', 'VLM / LLM', 'Prévision', 'Next.js'],
  },
  {
    org: 'PistaPart',
    role: 'Développeur freelance — données catalogue e-commerce',
    context: 'Mission freelance',
    period: 'Oct. 2026 — aujourd’hui',
    summary: 'Je prépare et automatise la mise en ligne d’un catalogue complet de pneumatiques sur Shopify.',
    points: [
      'J’ai structuré et normalisé les fiches produits pneumatiques (dimensions, indices de charge/vitesse, variantes).',
      'J’ai écrit des scripts Python pour nettoyer, valider et transformer les fichiers fournisseurs bruts.',
      'J’ai automatisé la génération et l’import de catalogues CSV fiabilisés dans Shopify.',
    ],
    stack: ['Python', 'Nettoyage de données', 'CSV', 'Shopify'],
  },
  {
    org: 'Novxtel',
    role: 'Développeur full-stack — ERP en production',
    context: 'Alternance · 3 ans',
    period: 'Nov. 2023 — Sept. 2026',
    summary: 'Pendant trois ans, j’ai développé et fait évoluer un ERP de gestion de séjours utilisé chaque jour dans plus de 10 établissements par plus de 700 personnes.',
    points: [
      'J’ai écrit les procédures stockées SQL Server pour la clôture journalière, l’archivage et les statistiques multi-établissement, ainsi que les tableaux de bord qui en sortent.',
      'J’ai assuré le support utilisateurs : tickets ServiceNow, prise en main à distance avec TeamViewer, suivi des anomalies dans Jira.',
      'J’ai développé le module de borne libre-service relié au terminal de paiement et la mise en conformité fiscale NF525 (signature RSA/SHA-256).',
      'J’ai développé une application iOS en Swift connectée à l’ERP et mené les migrations vers .NET 6 et Angular 18 sans interrompre l’exploitation.',
    ],
    stack: ['SQL Server', 'C#', 'ASP.NET', 'Angular', 'ServiceNow', 'Jira'],
  },
];

export const labo: LabItem[] = [
  // Projets data & IA, affichés en premier
  {
    name: 'J.A.R.V.I.S',
    kind: 'IA · Assistant LLM',
    line: 'Assistant personnel qui discute avec un modèle Ollama local ou Gemini et agit sur le PC (tâches, notes, fichiers, n8n, voix), avec une confirmation à jeton unique avant chaque action.',
    stack: ['TypeScript', 'Ollama', 'Gemini', 'n8n'],
    image: 'projects/jarvis.webp',
    demo: `${pages}JarvisVibeCoding/`,
    code: `${gh}JarvisVibeCoding`,
    area: 'data',
  },
  {
    name: 'AgroFrugal',
    kind: 'IA · NLP frugal',
    line: 'Diagnostic agricole par SMS : DistilBERT quantifié en INT8 (253 → 131 Mo), servi par FastAPI avec cache Redis, et une « Green Gate » en CI qui bloque le déploiement si la précision ou le CO₂ dérapent. Projet étudiant ESGI.',
    stack: ['Python', 'DistilBERT', 'FastAPI', 'Redis', 'CodeCarbon'],
    code: `${gh}Agrofrugal`,
    area: 'data',
  },
  {
    name: 'Pipeline Big Data automobile',
    kind: 'Data · Big Data',
    line: 'Données brutes du marché automobile traitées avec PySpark, stockées dans un entrepôt PostgreSQL et affichées dans Grafana, avec un modèle de prédiction de prix. Projet étudiant ESGI.',
    stack: ['PySpark', 'PostgreSQL', 'Grafana', 'scikit-learn'],
    area: 'data',
  },
  {
    name: 'Machine learning appliqué',
    kind: 'Data · ML',
    line: 'Nettoyage et visualisation de données, puis classification supervisée et clustering dans des notebooks. Projet étudiant ESGI.',
    stack: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
    code: `${gh}ML_5AL2`,
    area: 'data',
  },
  {
    name: 'Student Project Manager',
    kind: 'Web · Éducation',
    line: 'Suivi de projets étudiants côté enseignant et étudiant : groupes, rendus, soutenances et notes.',
    stack: ['TypeScript', 'React'],
    image: 'projects/student-project-manager.webp',
    demo: `${pages}student-project-manager/`,
    code: `${gh}student-project-manager`,
  },
  {
    name: 'Passerelle',
    kind: 'Web · Associatif',
    line: 'Site associatif et espace de gestion : événements, demandes d’accompagnement et dons.',
    stack: ['TypeScript', 'Front-end'],
    image: 'projects/passerelle.webp',
    demo: `${pages}passerelle/`,
    code: `${gh}passerelle`,
  },
  {
    name: 'Évasion Mystique',
    kind: 'Web · Réservation',
    line: 'Site vitrine d’escape game avec parcours de réservation et back-office.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: 'projects/evasion-mystique.webp',
    demo: `${pages}escape-game-site/`,
    code: `${gh}escape-game-site`,
  },
  {
    name: 'Le Manoir d’Ombre',
    kind: 'Web · Creative dev',
    line: 'Expérience interactive autour de l’inventaire d’un manoir en 1889.',
    stack: ['JavaScript', 'CSS'],
    image: 'projects/le-manoir-d-ombre.webp',
    demo: `${pages}le-manoir-d-ombre/`,
    code: `${gh}le-manoir-d-ombre`,
  },
  {
    name: 'Gazette du Manoir',
    kind: 'Web · Creative dev',
    line: 'Feuilleton web interactif façon Grand-Guignol, sans dépendance ni étape de build.',
    stack: ['HTML', 'CSS', 'Vanilla JS'],
    image: 'projects/gazette-du-manoir.webp',
    demo: `${pages}gazette-du-manoir/`,
    code: `${gh}gazette-du-manoir`,
  },
  // Masqué : déjà présenté dans l’expérience RT Solutions
  { name: 'ShelfScan', kind: 'Vision · Retail', line: 'Analyse d’une photo de rayon : produits détectés, facings et indicateurs.', hidden: true },
  { name: 'ScentRadar', kind: 'Data · Découverte', line: 'Trouver un parfum proche par ses accords, son prix et sa saison.', hidden: true },
  { name: 'DocPDF', kind: 'Outil · Document', line: 'Traitement et génération de documents PDF.', hidden: true },
  { name: 'AutoTikTok', kind: 'Automatisation', line: 'Un pipeline qui crée et publie des vidéos sans intervention.', hidden: true },
  { name: 'Agent Postulant', kind: 'IA · Emploi', line: 'Un agent qui prépare les candidatures à ma place.', hidden: true },
  {
    name: 'Food Delivery',
    kind: 'Architecture · Microservices',
    line: 'Plateforme de livraison de repas en microservices Node.js, conteneurisée avec Docker.',
    stack: ['Node.js', 'Docker'],
  },
  {
    name: 'MyAutoTrader',
    kind: 'Web3 · Smart contracts',
    line: 'Smart contracts Solidity connectés à des données externes via Chainlink.',
    stack: ['Solidity', 'Chainlink'],
  },
  {
    name: 'KapsuleKorp',
    kind: 'Infra · Automatisation',
    line: 'Provisionnement et automatisation d’une infrastructure Linux avec Ansible.',
    stack: ['Ansible', 'Linux'],
  },
];

/** Projets du labo affichés sur le site */
export const visibleLabo = labo.filter((item) => !item.hidden);
