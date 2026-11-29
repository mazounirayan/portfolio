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
};

const gh = 'https://github.com/mazounirayan/';
const pages = 'https://mazounirayan.github.io/';

export const work: Job[] = [
  {
    org: 'PistaPart',
    role: 'Développeur freelance — catalogue e-commerce Shopify',
    context: 'Mission freelance',
    period: 'Oct. 2026 — aujourd’hui',
    summary: 'Je prépare et automatise la mise en ligne d’un catalogue complet de pneumatiques sur Shopify.',
    points: [
      'J’ai structuré et normalisé les fiches produits pneumatiques (dimensions, indices de charge/vitesse, variantes).',
      'J’ai écrit des scripts Python pour nettoyer, valider et transformer les fichiers fournisseurs bruts.',
      'J’ai automatisé la génération et l’import de catalogues CSV fiabilisés dans Shopify.',
    ],
    stack: ['Python', 'Shopify', 'Automatisation CSV'],
  },
  {
    org: 'Novxtel',
    role: 'Développeur full-stack .NET / Angular',
    context: 'Alternance · 3 ans',
    period: 'Nov. 2023 — Sept. 2026',
    summary: 'Pendant trois ans, j’ai développé et fait évoluer un ERP de gestion de séjours utilisé chaque jour dans plus de 10 établissements par plus de 700 personnes.',
    points: [
      'J’ai développé le module de borne libre-service relié au terminal de paiement : encaissements, annulations, gestion des délais dépassés (timeouts) et impression des tickets.',
      'J’ai implémenté la mise en conformité fiscale NF525 : signature cryptographique RSA/SHA-256 et journal d’opérations non modifiable.',
      'J’ai mis en place la génération des factures, avoirs et tickets avec QuestPDF et écrit les procédures stockées SQL Server pour la clôture de caisse et le reporting.',
      'J’ai développé une application iOS en Swift connectée à l’ERP (connexion par token et scan de QR codes) et branché les messages télécoms via RabbitMQ.',
      'J’ai mené les migrations techniques de Xamarin vers .NET 6 et d’Angular 11 vers Angular 18 sans interrompre l’exploitation.',
    ],
    stack: ['C#', 'ASP.NET', 'Angular', 'SQL Server', 'Swift', 'RabbitMQ'],
  },
  {
    org: 'RT Solutions',
    role: 'SmartShelf AI — analyse de rayons par vision par ordinateur',
    context: 'Projet de fin d’études',
    period: '2026',
    summary: 'J’ai conçu et développé une application capable d’analyser les rayons d’un supermarché à partir d’une simple photo.',
    points: [
      'J’ai découpé et développé le back-end en 5 microservices Python avec FastAPI.',
      'J’ai intégré YOLOv11 pour détecter les produits en rayon et des modèles multimodaux (VLM/LLM) pour lire les codes EAN.',
      'J’ai développé un module de prévision des stocks en croisant les données avec la météo et le calendrier scolaire.',
      'J’ai construit le tableau de bord web en Next.js et l’application mobile terrain en React Native.',
    ],
    stack: ['Python', 'FastAPI', 'YOLOv11', 'VLM / LLM', 'Next.js', 'React Native'],
  },
];

export const labo: LabItem[] = [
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
  // Masqué pour éviter le doublon visuel avec RT Solutions — SmartShelf AI dans Expérience professionnelle
  { name: 'ShelfScan', kind: 'Vision · Retail', line: 'Analyse d’une photo de rayon : produits détectés, facings et indicateurs.', hidden: true },
  { name: 'ScentRadar', kind: 'Data · Découverte', line: 'Trouver un parfum proche par ses accords, son prix et sa saison.', hidden: true },
  { name: 'DocPDF', kind: 'Outil · Document', line: 'Traitement et génération de documents PDF.', hidden: true },
  { name: 'J.A.R.V.I.S', kind: 'IA · Assistant', line: 'Un assistant personnel fait de LLM, d’agents et de workflows n8n.', hidden: true },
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
