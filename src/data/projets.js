import imgFacturX from '@/assets/images/projets/factur-x.svg'
import imgLogistique from '@/assets/images/projets/logistique-impression.svg'
import imgOodrive from '@/assets/images/projets/oodrive.svg'
import imgChronopost from '@/assets/images/projets/chronopost.svg'
import imgFournisseur from '@/assets/images/projets/portail-fournisseur.svg'
import imgPortails from '@/assets/images/projets/portails-bailleur-client.svg'
import imgConcurrent from '@/assets/images/projets/module-concurrent.svg'
import imgCosmolab from '@/assets/images/projets/cosmolab-hub.svg'

export const domainesProjets = [
  { cle: 'all', libelle: 'Tous' },
  { cle: 'front', libelle: 'Frontend' },
  { cle: 'back', libelle: 'Backend' },
  { cle: 'integ', libelle: 'Intégrations' },
  { cle: 'prod', libelle: 'Produit & Agile' }
]

const contexteQuadra = 'Quadra-Diffusion · application web métier SaaS multi-tenant'

export const projets = [
  {
    slug: 'factur-x-facturation-electronique',
    titre: 'Facturation électronique Factur-X',
    accroche: 'Intégration de la facturation électronique Factur-X dans l’application SaaS de Quadra-Diffusion, où je travaille.',
    domaine: 'Quadra-Diffusion · Facturation électronique',
    domaineDetail: contexteQuadra,
    role: 'Développeuse Full-Stack · Référente technique & fonctionnelle',
    contexteCourt: 'L’application de Quadra-Diffusion devait produire des factures Factur-X : il fallait d’abord identifier ce qui lui manquait pour répondre aux exigences.',
    realisations: ['Analyse des exigences et des manquements fonctionnels', 'Rédaction des PBI et des critères d’acceptation', 'Développement back/front et génération du fichier Factur-X'],
    tags: ['C# / .NET', 'Vue.js', 'PostgreSQL'],
    categories: ['front', 'back', 'prod'],
    image: imgFacturX,
    alt: 'Illustration du projet Factur-X : une facture accompagnée de son fichier XML',
    accueil: 'vedette',
    etude: {
      contexte: 'Quadra-Diffusion, où je travaille depuis 2019, édite une application web métier SaaS multi-tenant. Pour répondre aux exigences de la facturation électronique, l’application devait générer des factures au format Factur-X, en s’appuyant sur la facturation déjà en place.',
      objectif: 'Produire des factures Factur-X conformes, intégrées à l’application existante.',
      role: [
        'Analyse du besoin et des exigences de la facturation électronique',
        'Identification des fonctionnalités obligatoires manquantes dans l’application',
        'Rédaction des PBI correspondants et définition de leurs critères d’acceptation',
        'Développement back-end et front-end',
        'Génération du fichier Factur-X et intégration avec l’existant',
        'Tests'
      ],
      technique: {
        texte: 'Les évolutions touchent les deux couches de l’application : l’API en C# / .NET avec Entity Framework Core sur PostgreSQL, et l’interface en Vue.js.',
        stack: [
          { libelle: 'Back-end', valeur: 'C# · ASP.NET Core' },
          { libelle: 'Données', valeur: 'EF Core · PostgreSQL' },
          { libelle: 'Front-end', valeur: 'Vue.js' },
          { libelle: 'Format', valeur: 'Factur-X' }
        ]
      },
      produit: {
        texte: 'Avant d’écrire du code, j’ai confronté les exigences à ce que l’application savait déjà faire. Chaque écart est devenu un PBI, avec ses critères d’acceptation, découpé et suivi jusqu’à sa réalisation.',
        points: [
          { libelle: 'Point de départ', valeur: 'Les exigences Factur-X' },
          { libelle: 'Livrable clé', valeur: 'Des PBI et leurs critères d’acceptation' },
          { libelle: 'Valeur visée', valeur: 'Des factures électroniques conformes' }
        ]
      },
      defi: {
        difficulte: 'Faire évoluer la facturation d’une application SaaS multi-tenant déjà utilisée, sans remettre en cause ce qui fonctionne.',
        resolution: 'Une analyse des impacts sur l’existant avant tout développement, puis un découpage en PBI testés au fur et à mesure.'
      }
    }
  },
  {
    slug: 'module-logistique-impression',
    titre: 'Module logistique et impression',
    accroche: 'Un module développé en coordonnant une équipe de deux développeurs.',
    domaine: 'Quadra-Diffusion · Logistique · Coordination',
    domaineDetail: contexteQuadra,
    equipe: 'Moi et 2 développeurs',
    role: 'Développeuse Full-Stack · Coordinatrice du module',
    contexteCourt: 'Un nouveau module à livrer, avec une petite équipe à organiser et un avancement à rendre visible au management.',
    realisations: ['Analyse, développement back/front et tests', 'Organisation et répartition du travail de 2 développeurs', 'Suivi des PBI, présentation du sprint et reporting au manager'],
    tags: ['C# / .NET', 'Vue.js', 'Scrum'],
    categories: ['front', 'back', 'prod'],
    image: imgLogistique,
    alt: 'Illustration du module logistique et impression : une imprimante et un document',
    accueil: 1
  },
  {
    slug: 'integration-oodrive-signature',
    titre: 'Signature électronique Oodrive',
    accroche: 'Intégration du service de signature électronique Oodrive dans l’application.',
    domaine: 'Quadra-Diffusion · Intégration · Signature',
    domaineDetail: contexteQuadra,
    role: 'Développeuse Full-Stack',
    contexteCourt: 'Permettre la signature électronique de documents depuis l’application, via le service Oodrive.',
    realisations: ['Analyse du service et de son intégration', 'Développement et tests', 'Validation fonctionnelle par un membre de l’équipe'],
    tags: ['C# / .NET', 'API REST'],
    categories: ['back', 'integ'],
    image: imgOodrive,
    alt: 'Illustration de l’intégration Oodrive : un document signé',
    accueil: 2
  },
  {
    slug: 'integration-chronopost-etiquettes',
    titre: 'Étiquettes d’expédition Chronopost',
    accroche: 'Intégration du service Chronopost d’impression d’étiquettes d’expédition.',
    domaine: 'Quadra-Diffusion · Intégration · Expédition',
    domaineDetail: contexteQuadra,
    role: 'Développeuse Full-Stack',
    contexteCourt: 'Générer les étiquettes d’expédition directement depuis l’application, grâce au service Chronopost.',
    realisations: ['Intégration du service d’impression d’étiquettes', 'Développement et tests', 'Validation fonctionnelle par un membre de l’équipe'],
    tags: ['C# / .NET', 'Web services'],
    categories: ['back', 'integ'],
    image: imgChronopost,
    alt: 'Illustration de l’intégration Chronopost : un colis et son étiquette'
  },
  {
    slug: 'portail-fournisseur',
    titre: 'Portail fournisseur',
    accroche: 'Le front-end d’un portail fournisseur en Vue.js 3 avec Pinia.',
    domaine: 'Quadra-Diffusion · Front-end · Portail',
    domaineDetail: contexteQuadra,
    role: 'Développeuse front-end',
    contexteCourt: 'Un portail dédié aux fournisseurs, construit sur la stack front la plus récente du produit.',
    realisations: ['Développement front-end en Vue.js 3', 'Gestion d’état avec Pinia', 'Écrans et formulaires connectés aux API REST'],
    tags: ['Vue.js 3', 'Pinia', 'TypeScript'],
    categories: ['front'],
    image: imgFournisseur,
    alt: 'Illustration du portail fournisseur : une interface web',
    accueil: 3
  },
  {
    slug: 'portails-bailleur-client',
    titre: 'Portails bailleur et client',
    accroche: 'Deux portails web ouverts aux partenaires et aux clients de l’application.',
    domaine: 'Quadra-Diffusion · Portails web',
    domaineDetail: contexteQuadra,
    equipe: 'Portail client en binôme',
    role: 'Développeuse Full-Stack',
    contexteCourt: 'Donner aux bailleurs et aux clients leur propre accès à l’application, chacun avec ses écrans.',
    realisations: ['Analyse et développement back/front', 'Intégration front/back et tests', 'Validation fonctionnelle ; portail client réalisé en binôme'],
    tags: ['Vue.js', 'C# / .NET', 'PostgreSQL'],
    categories: ['front', 'back'],
    image: imgPortails,
    alt: 'Illustration des portails bailleur et client : deux fenêtres d’application'
  },
  {
    slug: 'module-concurrent',
    titre: 'Module concurrent',
    accroche: 'Un module métier conçu et développé de bout en bout, de l’analyse aux tests.',
    domaine: 'Quadra-Diffusion · Module métier',
    domaineDetail: contexteQuadra,
    role: 'Développeuse Full-Stack',
    contexteCourt: 'Un nouveau module métier à concevoir et intégrer dans l’application existante.',
    realisations: ['Analyse du besoin', 'Développement back-end et front-end', 'Tests et validation fonctionnelle'],
    tags: ['Vue.js', 'C# / .NET'],
    categories: ['front', 'back'],
    image: imgConcurrent,
    alt: 'Illustration du module concurrent : un graphique comparatif'
  },
  {
    slug: 'cosmolab-hub',
    titre: 'CosmoLab Hub',
    accroche: 'Gestion de projet et rôle de Scrum Master sur un projet mené en parallèle.',
    domaine: 'Gestion de projet',
    annee: '2022',
    role: 'Cheffe de projet · Scrum Master',
    contexteCourt: 'Un projet mené en parallèle de mon poste, de mai à décembre 2022, avec une équipe de développement à organiser.',
    realisations: ['Rédaction du cahier des charges', 'Validation des maquettes', 'Rôle de Scrum Master et gestion de l’équipe de développement'],
    tags: ['Scrum', 'Cahier des charges', 'Maquettes'],
    categories: ['prod'],
    image: imgCosmolab,
    alt: 'Illustration du projet CosmoLab Hub : un tableau de sprint'
  }
]

export const projetVedette = projets.find(p => p.accueil === 'vedette')

export const projetsAccueil = projets
  .filter(p => typeof p.accueil === 'number')
  .sort((a, b) => a.accueil - b.accueil)

export function trouverProjet (slug) {
  return projets.find(p => p.slug === slug)
}
