export type Job = {
  org: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
};

// hidden : projet masqué du site (gardé ici pour pouvoir le réafficher)
// demo et code : liens publics (démo en ligne, dépôt GitHub)
export type LabItem = { name: string; kind: string; line: string; demo?: string; code?: string; hidden?: boolean };

const gh = 'https://github.com/mazounirayan/';
const pages = 'https://mazounirayan.github.io/';

export const work: Job[] = [
  {
    org: 'PistaPart',
    role: 'Développeur freelance — catalogue e-commerce Shopify',
    period: 'Oct. 2026 — aujourd’hui',
    summary: 'La mise en ligne d’un catalogue de pneumatiques sur Shopify.',
    points: [
      'Structuration des données produits pneumatiques.',
      'Scripts Python pour préparer et transformer le catalogue.',
      'Imports CSV dans Shopify.',
    ],
    stack: ['Python', 'Shopify', 'CSV'],
  },
  {
    org: 'Novxtel',
    role: 'Développeur full-stack .NET / Angular — alternance',
    period: 'Nov. 2023 — Sept. 2026',
    summary: 'J’ai travaillé sur un ERP de gestion de séjours, utilisé dans plus de 10 établissements par plus de 700 personnes chaque jour.',
    points: [
      'Borne libre-service avec terminal de paiement : transactions, annulations, gestion des délais dépassés et impression des tickets.',
      'Participation à la mise en conformité fiscale NF525 : signature RSA/SHA-256 et historique des opérations non modifiable.',
      'Génération des factures, avoirs et tickets avec QuestPDF ; procédures stockées SQL Server pour la clôture de caisse et le reporting.',
      'Application iOS en Swift reliée à l’ERP : connexion par token et scan de QR codes.',
      'Migrations Xamarin vers .NET 6 et Angular 11 vers 18.',
    ],
    stack: ['C#', 'ASP.NET', 'Angular', 'SQL Server', 'Swift', 'RabbitMQ'],
  },
  {
    org: 'RT Solutions',
    role: 'SmartShelf AI — projet de fin d’études',
    period: '2026',
    summary: 'Une application qui analyse les rayons d’un supermarché à partir d’une simple photo.',
    points: [
      'Architecture en 5 microservices, back-end en Python avec FastAPI.',
      'Détection des produits avec YOLOv11 et lecture des codes EAN par des modèles multimodaux.',
      'Module de prévision qui tient compte de la météo et du calendrier scolaire.',
      'Tableau de bord en Next.js et application mobile en React Native.',
    ],
    stack: ['Python', 'FastAPI', 'YOLOv11', 'VLM / LLM', 'Next.js', 'React Native'],
  },
];

export const labo: LabItem[] = [
  {
    name: 'Student Project Manager',
    kind: 'Web · Éducation',
    line: 'Le suivi des projets étudiants, de la constitution des groupes à la soutenance et aux notes.',
    demo: `${pages}student-project-manager/`,
    code: `${gh}student-project-manager`,
  },
  {
    name: 'Passerelle',
    kind: 'Web · Associatif',
    line: 'Un site associatif et son backoffice : événements, demandes d’accompagnement, dons.',
    demo: `${pages}passerelle/`,
    code: `${gh}passerelle`,
  },
  {
    name: 'Évasion Mystique',
    kind: 'Web · Réservation',
    line: 'Une vitrine d’escape game et son espace de gestion.',
    demo: `${pages}escape-game-site/`,
    code: `${gh}escape-game-site`,
  },
  {
    name: 'Le Manoir d’Ombre',
    kind: 'Web · Creative dev',
    line: 'Une expérience web gothique et interactive autour de l’inventaire d’un manoir en 1889.',
    demo: `${pages}le-manoir-d-ombre/`,
    code: `${gh}le-manoir-d-ombre`,
  },
  {
    name: 'Gazette du Manoir',
    kind: 'Web · Creative dev',
    line: 'Un feuilleton web façon Grand-Guignol, sans dépendance ni compilation.',
    demo: `${pages}gazette-du-manoir/`,
    code: `${gh}gazette-du-manoir`,
  },
  { name: 'ShelfScan', kind: 'Vision · Retail', line: 'Analyse d’une photo de rayon : produits détectés, facings et indicateurs.' },
  { name: 'ScentRadar', kind: 'Data · Découverte', line: 'Trouver un parfum proche par ses accords, son prix et sa saison.', hidden: true },
  { name: 'DocPDF', kind: 'Outil · Document', line: 'Rendre le PDF moins définitif : comprendre, transformer, générer.', hidden: true },
  { name: 'J.A.R.V.I.S', kind: 'IA · Assistant', line: 'Un assistant personnel fait de LLM, d’agents et de workflows n8n.', hidden: true },
  { name: 'AutoTikTok', kind: 'Automatisation', line: 'Un pipeline qui crée et publie des vidéos sans intervention.', hidden: true },
  { name: 'Agent Postulant', kind: 'IA · Emploi', line: 'Un agent qui prépare les candidatures à ma place.', hidden: true },
  { name: 'Food Delivery', kind: 'Microservices', line: 'Plateforme de livraison de repas en microservices Node.js, conteneurisée avec Docker.' },
  { name: 'MyAutoTrader', kind: 'Web3', line: 'Smart contracts Solidity connectés à des données externes via Chainlink.' },
  { name: 'KapsuleKorp', kind: 'Infra · Mission', line: 'Automatisation d’une infrastructure Linux avec Ansible.' },
];

/** Projets du labo affichés sur le site */
export const visibleLabo = labo.filter((item) => !item.hidden);
