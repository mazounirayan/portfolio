// Sources : CV alternance Data & IA (vault/cv/offres/52_alt_spontanee_data_ia), vault/profile.

export const profile = {
  name: 'Rayan Mazouni',
  firstName: 'Rayan',
  lastName: 'Mazouni',
  role: 'Développeur Data & IA',
  availability: 'Basé à Paris, je cherche une alternance en IA et data pour mon Mastère 2 IA, Data & Développement à l’IPSSI : 1 semaine école / 3 semaines entreprise, contrat d’apprentissage de 12 mois, à partir de janvier 2027.',
  intro:
    'Python, SQL, LLM et vision par ordinateur. Avec RT Solutions, j’ai construit une plateforme IA pour la grande distribution : détection des produits en rayon, modèles multimodaux et prévision des ventes. Avant ça, trois ans d’alternance chez Novxtel sur un ERP utilisé chaque jour par plus de 700 personnes : SQL Server, tableaux de bord et support utilisateurs.',
  tagline: 'Merci de votre visite.',
  email: 'mazounirayan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayan-mazouni',
  github: 'https://github.com/mazounirayan',
  cvPath: 'cv/CV_Rayan_Mazouni_Alternance_Data_IA.pdf',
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
    title: 'Mastère 2 IA, Data & Développement',
    detail: 'École IPSSI Paris, en alternance, rentrée en janvier 2027. Ce que je veux approfondir : pipelines de données, LLM en production et mise en production des modèles.',
  },
];
