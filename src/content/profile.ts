// Sources : CV générique Développeur & IA (vault/cv/offres/53_cdi_defaut_hellowork), vault/profile.

export const profile = {
  name: 'Rayan Mazouni',
  firstName: 'Rayan',
  lastName: 'Mazouni',
  role: 'Développeur & IA',
  availability: 'Basé à Paris, je cherche un poste en développement, data ou IA.',
  intro:
    'Python, SQL, LLM et vision par ordinateur. Avec RT Solutions, j’ai construit une plateforme IA pour la grande distribution : détection des produits en rayon, modèles multimodaux et prévision des ventes. Avant ça, trois ans d’alternance chez Novxtel sur un ERP utilisé chaque jour par plus de 700 personnes : SQL Server, tableaux de bord et support utilisateurs.',
  tagline: 'Merci de votre visite.',
  email: 'mazounirayan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayan-mazouni',
  github: 'https://github.com/mazounirayan',
  cvPath: 'cv/CV_Rayan_Mazouni_Dev_Data_IA.pdf',
  photo: 'rayan.webp',
};

export type Era = { year: string; title: string; detail: string };

export const eras: Era[] = [
  {
    year: '2020',
    title: 'Licence Informatique',
    detail: 'Université d’Angers. Bases en programmation objet, systèmes d’exploitation et architecture des ordinateurs.',
  },
  {
    year: '2023',
    title: 'ESGI Paris & Novxtel',
    detail: 'Début du Bachelor en alternance chez Novxtel. Première mise en production : une application iOS en Swift avec paiement 3D Secure.',
  },
  {
    year: '2024',
    title: 'Mastère Architecture Logicielle',
    detail: 'Entrée en Mastère. Chez Novxtel : back-office React et .NET, messages télécoms via RabbitMQ, ERP Angular déployé dans plus de dix établissements.',
  },
  {
    year: '2026',
    title: 'RT Solutions & IA',
    detail: 'Mémoire de fin d’études avec RT Solutions (analyse de rayons par IA, prévision des ventes), prolongé en mission freelance. Fin de l’alternance chez Novxtel.',
  },
  {
    year: 'Après',
    title: 'La suite',
    detail: 'Continuer entre développement, data et IA. Ce que je veux approfondir : pipelines de données, LLM en production et mise en production des modèles.',
  },
];
