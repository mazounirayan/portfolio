// Sources : CV développeur (cv/), portfolio v3.2 (monportfolio/portfolio/index.html), vault/profile.

export const profile = {
  name: 'Rayan Mazouni',
  firstName: 'Rayan',
  lastName: 'Mazouni',
  role: 'Développeur full-stack .NET / Angular',
  availability: 'Basé à Paris, ouvert à un poste en CDI ou à une mission freelance (sur site ou remote).',
  intro:
    'Spécialisé en C#, ASP.NET, Angular et SQL Server. Après trois ans d’alternance chez Novxtel sur un ERP utilisé chaque jour par plus de 700 personnes et un Mastère Architecture Logicielle à l’ESGI, je conçois et fais évoluer des applications métier fiables.',
  tagline: 'Merci de votre visite.',
  email: 'mazounirayan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayan-mazouni',
  github: 'https://github.com/mazounirayan',
  cvPath: 'cv/CV_Rayan_Mazouni_Developpeur_NET_Angular.pdf',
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
    title: 'SmartShelf AI & Freelance',
    detail: 'Mémoire de fin d’études avec RT Solutions (analyse de rayons par IA), fin de l’alternance chez Novxtel et début en freelance (PistaPart).',
  },
  {
    year: 'Après',
    title: 'Architecte logiciel',
    detail: 'Ce que je veux approfondir : architectures orientées événements, systèmes distribués et observabilité.',
  },
];
