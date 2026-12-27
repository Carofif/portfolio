# Portfolio Carolle Bonou

Site vitrine statique : Vue 3 (Composition API, JavaScript), Vite, Vue Router, Buefy 3 sur Bulma 1.
Aucun back-end ni back-office : tout le contenu est dans `src/data/`.

## Commandes

```bash
yarn install
yarn serve      # http://localhost:5173
yarn build      # sortie dans dist/
yarn preview    # sert le build
```

## Pages

| Route | Écran de la maquette |
|---|---|
| `/` | Accueil one-page : présentation, à propos, compétences, produit / PSPO I, projets, parcours, formation, contact |
| `/projets` | Tous les projets, filtrables par domaine |
| `/projets/:slug` | Étude de cas (sections affichées selon les données renseignées) |

## Modifier le contenu

| Fichier | Contenu |
|---|---|
| `src/data/profil.js` | Identité, e-mail, localisation, liens (LinkedIn, GitHub, certification), chiffres clés, à propos, menu |
| `src/data/competences.js` | Domaines de compétences (alimentent aussi les filtres) |
| `src/data/produit.js` | Piliers produit, certification PSPO I, étapes de la démarche |
| `src/data/projets.js` | Projets et études de cas. `accueil: 'vedette'` = grande carte de l'accueil, `accueil: 1..3` = liste de droite, dans cet ordre |
| `src/data/parcours.js` | Frise du parcours et cartes formation |

Une étude de cas complète se décrit dans la clé `etude` d'un projet (voir « Plateforme de gestion commerciale »). Sans `etude`, la page affiche le contexte, le rôle et la stack de la carte projet.

Les images sont dans `src/assets/images/`.

## Pas de CV en PDF

Le portfolio tient lieu de CV : aucun PDF n'est publié (il exposerait les numéros de téléphone). Une feuille de style d'impression (fin de `src/assets/styles/main.scss`) donne une version propre via « Imprimer → Enregistrer en PDF » ou le lien « Version imprimable » du pied de page : nom et coordonnées en tête, tous les projets listés, sans menu, boutons, formulaire ni images. Classes utiles : `ecran-seul` (masqué à l'impression) et `impression-seule` (visible uniquement à l'impression).

Les visuels de projets (`src/assets/images/projets/`) sont des illustrations neutres, pas des captures d’écran. Le visuel du haut de page (`projet-gestion-commerciale.svg`) est encore une maquette fictive.

## Formulaire de contact

Sans back-end, l'envoi ouvre la messagerie du visiteur (`mailto:`) avec le sujet et le message pré-remplis. Pour un envoi direct depuis le site, brancher un service de formulaires (Formspree, EmailJS…) dans `envoyer()` de `src/components/sections/SectionContact.vue`.

## SEO et partage

Balises SEO, Open Graph, Twitter et JSON-LD dans `index.html`, image de partage `public/og-image.png` (1200×630). Renseigner l’URL publique dans `.env` (`SITE_URL=https://…`, sans / final) : elle alimente la canonical (omise tant que l’URL est vide), `og:url`, `og:image` et le JSON-LD. LinkedIn exige une URL absolue pour l’image.

## Déploiement

Le routeur est en mode historique : l'hébergeur doit renvoyer `index.html` pour toute URL inconnue (règle de réécriture SPA sur Netlify, Vercel, Azure Static Web Apps…).
