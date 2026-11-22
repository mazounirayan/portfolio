# Passation — portfolio « Boucle »

Document écrit pour qu'une nouvelle session (sur Mac) reprenne le travail sans l'historique.
État au 22/11/2026.

## En bref

- Site : https://mazounirayan.github.io/portfolio/
- Dépôt : https://github.com/mazounirayan/portfolio (public, branche `main`)
- Sur le PC Windows, le dossier était `Project2026/monportfolio/boucle`. Il est aussi suivi dans le dépôt privé
  `mazounirayan/elMazUsine` (dossier `monportfolio/boucle`), mais **la référence est le dépôt `portfolio`**.
- Ne pas confondre avec `monportfolio/portfolio` et `monportfolio/PhotoAIPortfolio` : ce sont d'autres sites,
  à ne pas mélanger.

## Pile technique

- Next.js 16.4.6 (App Router), export statique (`output: 'export'`), chemin de base lu dans `NEXT_PUBLIC_BASE_PATH`.
- GSAP + ScrollTrigger (épinglages, scrub), Lenis (défilement fluide), CSS Modules.
- Vitest : 44 tests dans `src/lib/*.test.ts` et `src/content/content.test.ts`.
- Polices : Instrument Serif (titres, avec italique) et Inter (texte). Plus de monospace.

## Démarrer sur le Mac

```bash
git clone https://github.com/mazounirayan/portfolio.git
cd portfolio
npm ci
npm run dev        # http://localhost:3000
npm test
```

Node 22 ou plus récent (le PC tournait en Node 24).

## Publier

```bash
npm run deploy
```

`scripts/deploy.mjs` lance les tests, construit sous `/portfolio/`, puis pousse `out/` de force sur la branche
`gh-pages`. GitHub Pages sert cette branche (déjà activé). Le jeton GitHub du PC n'avait pas le droit
`workflow`, d'où l'absence de GitHub Actions. Si le Mac a un jeton avec ce droit, un workflow serait possible,
mais ce n'est pas nécessaire.

Après une publication, il faut parfois 1 à 2 minutes et un rechargement forcé pour voir la nouvelle version.

## Où est le contenu

| Contenu | Fichier |
|---|---|
| Nom, rôle, phrase d'intro, liens, chemin du CV | `src/content/profile.ts` (`profile`) |
| Frise du parcours (2020 → Après) | `src/content/profile.ts` (`eras`) |
| Expériences (Novxtel, RT Solutions) | `src/content/work.ts` (`work`, type `Job`) |
| Projets personnels | `src/content/work.ts` (`labo`, type `LabItem { name, kind, line, hidden? }`) |
| Voyages (4 voyages, 16 villes) et carte | `src/content/interests.ts` (`trips`) |
| Jeux vidéo et séries | `src/content/interests.ts` (`screens`) |
| Photos (emplacements) | `src/content/photos.ts` + fichiers dans `public/photos/` |
| Playlist (extraits Deezer) | `src/content/playlist.ts` |
| CV téléchargeable | `public/cv/CV_Rayan_Mazouni_Developpeur_NET_Angular.pdf` |

Ordre des sections à l'écran : intro (compteur 2020 → 2026) → hero → parcours (portail épinglé) →
expérience professionnelle + projets personnels → en dehors du code (voyages, jeux, séries) → photos de voyage →
playlist → contact → retour au début en boucle.

## Règles à respecter

- **Ne rien inventer** : uniquement des faits donnés par Rayan (CV, échanges). Pas de chiffres, clients ou
  témoignages fabriqués.
- **Pas d'année de naissance** nulle part (un test vérifie que « 2001 » n'apparaît pas).
- **Textes en français simple**, lisibles par un recruteur : dire ce qui a été fait, avec quoi, et le résultat.
  Pas de formules à effet (« La boucle continue », « Ce qui ne rentre pas dans un CV »… ont été retirées).
- **Pas de style « site généré par IA »** : pas de numéros 01/02/03, pas de petites étiquettes en majuscules
  espacées, pas de monospace, pas d'étiquette au-dessus des titres.
- Ce que Rayan a validé et veut garder : le fond « salle de projection » (`Ambient.tsx`), les titres de section
  dont la 2ᵉ ligne est décalée en italique ambre, le survol des projets (glissement + italique + balayage ambre),
  le gros bouton « Défiler pour entrer », la carte des voyages.
- Ne pas committer sans que Rayan le demande. Les commits finissent par la ligne `Co-Authored-By` habituelle.

## Historique des décisions

- Voyages : Barcelone (2024) ; Andalousie & Italie (2025 : Malaga → Nerja → Grenade → Cordoue → Séville, puis
  **vol** de Séville vers Rome → Florence → Milan, tracé en pointillés) ; Europe centrale (2025 : Amsterdam →
  Prague → Vienne → Bratislava → Budapest) ; Portugal (2026 : Lisbonne → Porto).
- Séries : Game of Thrones, The Walking Dead, Gintama (Dark et Black Mirror retirées).
- Partie parfum : **retirée** du site (22/11).
- Projets masqués avec `hidden: true` : ScentRadar, DocPDF, J.A.R.V.I.S, AutoTikTok, Agent Postulant.
  Supprimer `hidden: true` pour les réafficher. Projets visibles : ShelfScan, Food Delivery, MyAutoTrader,
  KapsuleKorp.
- Playlist : blues, jazz et Imagine Dragons.

## Ce qui manque

1. **Photos de voyage** : les 4 emplacements de `src/content/photos.ts` sont vides (bande de film stylisée).
   Rayan doit fournir les photos ; les déposer dans `public/photos/` et renseigner `src`.
2. **Autres projets** : Rayan voulait qu'une session ajoute les projets sur lesquels il a travaillé. À ajouter
   dans `labo` (ou `work` pour une expérience), uniquement avec les infos qu'il donne.
3. **Animations à vérifier en vrai** : les effets rétablis le 22/11 (titres ambre, survol des projets, mention
   verticale « Portfolio 2026 » dans le hero) n'ont pas pu être vus à l'écran, le navigateur intégré était
   masqué. Les tests passent et le build contient bien les éléments.
4. **Performance** (proposé, pas encore appliqué, Rayan n'a pas encore répondu) :
   - Polices : 11 fichiers woff2 (~265 Ko). Limiter Inter aux graisses utilisées.
   - JavaScript ~225 Ko compressé (React, GSAP, Lenis). Charger en différé (`next/dynamic`) la carte, la
     playlist et la bande de film, qui sont loin dans la page.
   - `backdrop-filter: blur` sur le lecteur flottant (toujours visible) et sur le curseur loupe : coûteux au
     défilement sur les petites machines. Remplacer par un fond plein.
   - `filter: blur(10px)` sur la lueur du portail : inutile sur un dégradé radial déjà flou, à retirer.
   - L'intro (~3,5 s) bloque le premier affichage à la première visite : la raccourcir ou la passer plus tôt.
   - `public/photo_rayan.jpg` (34 Ko) n'est plus utilisé par le site (seulement cité dans un test).
5. **Pistes de finition non faites** : quelques filets fins restent (séparateur entre les expériences), et les
   dégradés décoratifs du vinyle et de la pellicule sont gardés volontairement (ce sont des dessins).

## Points d'attention

- Sur le PC, `node_modules` disparaissait régulièrement (cause inconnue). Si `vitest` est « introuvable »,
  relancer `npm ci`.
- Le CV PDF publié sur le site contient le numéro de téléphone de Rayan : il est donc public.
- Next.js avait bloqué le build à cause d'une faille de sécurité connue en 16.x ; passé en 16.4.6. Garder Next à
  jour (`npm install next@latest` puis tester).
- Les CV (5 variantes ATS, dossier PARTNER, CV Business Analyst) sont dans le dépôt privé `elMazUsine`, dossier
  `cv/`. Voir `cv/variantes/HANDOFF_CV.md` dans ce dépôt.
