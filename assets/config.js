/* ------------------------------------------------------------------
   Réglages du site Dimitri Finance.

   1. forms : adresses des formulaires Brevo
      (Brevo > Contacts > Formulaires > ton formulaire > Partager >
      « Intégrer en HTML » : l'adresse https://....sibforms.com/serve/...)
      - newsletter : inscription simple à la newsletter
      - lead       : formulaire unique utilisé par TOUS les lead magnets.
                     Il doit contenir 2 champs cachés : RESSOURCE et SOURCE.
      Tant qu'une adresse est vide, le formulaire affiche
      « bientôt disponible » au lieu d'envoyer.

   2. files : lien de téléchargement de chaque fichier (Google Drive,
      Google Sheets « Faire une copie », PDF…), clé = slug de la page.
      Le bouton « Télécharger » apparaît juste après l'inscription.
------------------------------------------------------------------- */
window.DF_CONFIG = {
  forms: {
    newsletter: "",
    lead: ""
  },
  files: {
    "tableau-excel-de-suivi-de-patrimoine": "",
    "meilleurs-etf": "",
    "calcul-plafond-pea": "",
    "10-etf-pea": "",
    "tableau-bilan-locatif": "",
    "le-plan-simple-pour-debuter-en-bourse": "",
    "suivi-de-budget": "",
    "simulateur-niveau-de-vie": "",
    "tableau-de-suivi-de-pea": "",
    "compta-locatif": "",
    "mindmap-6-raisons-d-investir-des-18ans": "",
    "analyse-de-patrimoine": ""
  },
  socials: {
    youtube: "https://www.youtube.com/@DimitriFinance",
    instagram: "https://www.instagram.com/dimitrifinance/"
  },
  contactEmail: "dimitrifinancepro@gmail.com"
};
