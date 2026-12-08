/* ------------------------------------------------------------------
   Liste de toutes les ressources du site. La page /ressources/ et
   l'accueil se construisent automatiquement à partir de cette liste.
   Ajouter une ressource = ajouter une ligne ici + créer sa page.

   type      : "fichier" (téléchargement contre email) ou "simulateur"
   categorie : "Investir", "Budget", "Patrimoine", "Immobilier", "Fiscalité"…
   lien      : chemin de la page, depuis la racine du site
   nouveau   : true pour afficher le badge « Nouveau »
------------------------------------------------------------------- */
window.DF_RESSOURCES = [
  {
    titre: "Simulateur d'intérêts composés",
    description: "Combien vaudra ton épargne dans 10, 20 ou 30 ans ? Joue avec ton capital, tes versements et le rendement.",
    type: "simulateur",
    categorie: "Investir",
    lien: "simulateurs/interets-composes/",
    nouveau: true
  },
  {
    titre: "Tableau de suivi de patrimoine",
    description: "Suis l'évolution et la répartition de ton patrimoine. Modifiable et personnalisable.",
    type: "fichier",
    categorie: "Patrimoine",
    lien: "ressources/suivi-patrimoine/"
  },
  {
    titre: "Tableau de suivi de PEA",
    description: "Suis l'évolution de ton PEA mois après mois. Modifiable et personnalisable.",
    type: "fichier",
    categorie: "Investir",
    lien: "ressources/suivi-pea/"
  },
  {
    titre: "Suivi de budget",
    description: "Suis ton budget pour un projet précis : stage, vacances, voyage, business…",
    type: "fichier",
    categorie: "Budget",
    lien: "ressources/suivi-budget/"
  }
];
