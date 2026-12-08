/* ------------------------------------------------------------------
   Liste de toutes les ressources du site. La page /ressources/,
   l'accueil et chaque page de lead magnet se construisent à partir
   de cette liste.

   slug          : adresse de la page (dimitrifinance.fr/<slug>/) — ne
                   jamais changer celles qui existent (liens YouTube)
   type          : "fichier" (contre email), "simulateur" (en ligne)
                   ou "newsletter"
   format        : ce que la personne reçoit (Tableau Excel, Guide…)
   categorie     : Investir, Patrimoine, Budget, Immobilier
   telechargements : chiffre réel (repris de Podia), affiché si ≥ 200
   nouveau       : true pour afficher le badge « Nouveau »
   Le lien du fichier à télécharger se règle dans assets/config.js
------------------------------------------------------------------- */
window.DF_RESSOURCES = [
  {
    slug: "simulateurs/interets-composes", type: "simulateur", categorie: "Investir", nouveau: true,
    titre: "Simulateur d'intérêts composés",
    description: "Combien vaudra ton épargne dans 10, 20 ou 30 ans ? Joue avec ton capital, tes versements et le rendement."
  },
  {
    slug: "tableau-excel-de-suivi-de-patrimoine", type: "fichier", format: "Tableau Excel", categorie: "Patrimoine", telechargements: 4795,
    titre: "Tableau de suivi de patrimoine",
    description: "Suis l'évolution et la répartition de ton patrimoine. Modifiable et personnalisable."
  },
  {
    slug: "meilleurs-etf", type: "fichier", format: "Tableau", categorie: "Investir", telechargements: 1042,
    titre: "Meilleurs ETF",
    description: "Ma présélection des meilleurs ETF pour investir en Bourse."
  },
  {
    slug: "calcul-plafond-pea", type: "fichier", format: "Simulateur Excel", categorie: "Investir", telechargements: 796,
    titre: "Calcul plafond PEA",
    description: "Un simulateur simple et automatique pour savoir à quelle date et à quel âge tu atteindras le plafond de 150 000 € de ton PEA, selon ton DCA et tes versements exceptionnels."
  },
  {
    slug: "10-etf-pea", type: "fichier", format: "Tableau", categorie: "Investir", telechargements: 671,
    titre: "10 ETF pour PEA",
    description: "Ma présélection de 10 ETF éligibles au PEA."
  },
  {
    slug: "tableau-bilan-locatif", type: "fichier", format: "Tableau Excel", categorie: "Immobilier", telechargements: 247,
    titre: "Tableau bilan locatif",
    description: "Le tableau que j'ai utilisé pour analyser mon premier appartement, avec tous les calculs clés : achat, travaux, cash-flow et rentabilité."
  },
  {
    slug: "le-plan-simple-pour-debuter-en-bourse", type: "fichier", format: "Guide", categorie: "Investir", telechargements: 217,
    titre: "Le plan simple pour débuter en bourse",
    description: "Le guide concret pour passer à l'action sans te disperser : 7 étapes claires, sans jargon inutile."
  },
  {
    slug: "suivi-de-budget", type: "fichier", format: "Tableau Excel", categorie: "Budget",
    titre: "Suivi de budget",
    description: "Suis ton budget pour un projet précis : stage, vacances, voyage, business…"
  },
  {
    slug: "simulateur-niveau-de-vie", type: "fichier", format: "Simulateur Excel", categorie: "Budget",
    titre: "Simulateur niveau de vie",
    description: "Calcule instantanément ton niveau de vie selon la méthode officielle de l'INSEE."
  },
  {
    slug: "tableau-de-suivi-de-pea", type: "fichier", format: "Tableau Excel", categorie: "Investir",
    titre: "Tableau de suivi de PEA",
    description: "Suis l'évolution de ton PEA mois après mois. Modifiable et personnalisable."
  },
  {
    slug: "compta-locatif", type: "fichier", format: "Tableau Excel", categorie: "Immobilier",
    titre: "Tableau de gestion locative",
    description: "Le tableau de gestion locative que j'utilise au quotidien pour le suivi comptable de mon bien."
  },
  {
    slug: "mindmap-6-raisons-d-investir-des-18ans", type: "fichier", format: "Mindmap PDF", categorie: "Investir",
    titre: "Mindmap : 6 raisons d'investir dès 18 ans",
    description: "Une carte mentale pour comprendre en un coup d'œil pourquoi commencer tôt fait la différence."
  },
  {
    slug: "analyse-de-patrimoine", type: "fichier", format: "Questionnaire", categorie: "Patrimoine",
    titre: "Analyse de patrimoine",
    description: "Participe au concept : une vidéo YouTube analysera tes revenus, ton budget et tes investissements, avec mes recommandations pour progresser."
  },
  {
    slug: "la-newsletter-de-dimitri-finance", type: "newsletter", categorie: "Newsletter",
    titre: "Les emails secrets de Dimitri Finance",
    description: "Mes astuces pour mieux gérer et investir ton argent, mes dernières vidéos et mes idées, directement dans ta boîte mail."
  }
];
