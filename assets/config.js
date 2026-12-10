/* ------------------------------------------------------------------
   Réglages du site Dimitri Finance.

   1. forms : adresses des formulaires Brevo
      (Brevo > Contacts > Formulaires > ton formulaire > Partager >
      « Intégrer en HTML » : l'adresse https://....sibforms.com/serve/...)
      - newsletter : inscription simple à la newsletter
      - lead       : formulaire unique utilisé par TOUS les lead magnets
                     (« Site - Lead magnets », liste « Abonnés Dimitri Finance »).
                     La newsletter utilise le même formulaire, sans RESSOURCE.
                     Il doit contenir 2 champs cachés : RESSOURCE et SOURCE.
      Tant qu'une adresse est vide, le formulaire affiche
      « bientôt disponible » au lieu d'envoyer.

   2. files : lien de téléchargement de chaque fichier (Google Drive,
      Google Sheets « Faire une copie », PDF…), clé = slug de la page.
      Le bouton « Télécharger » apparaît juste après l'inscription.
------------------------------------------------------------------- */
window.DF_CONFIG = {
  forms: {
    newsletter: "https://b81792bd.sibforms.com/serve/MUIFALF3UXlHptHY4tV24vK7MjJUYcyiRvF141DayOvPavsJ4xcv_AO1rcQ76UKS97D5iyF8IvE_cfmgIUefJWUJXo7ErRp8lBLSwwv3R16__ais6pNeuNj3_aHRApqQduVL3wlEUu8dZKGusKC1flJ7EymE7_KDXbjwWJncKCoJeQJCvkiA07hqqBwR_L_GoWGQOTRj06cEQB0fmg==",
    lead: "https://b81792bd.sibforms.com/serve/MUIFALF3UXlHptHY4tV24vK7MjJUYcyiRvF141DayOvPavsJ4xcv_AO1rcQ76UKS97D5iyF8IvE_cfmgIUefJWUJXo7ErRp8lBLSwwv3R16__ais6pNeuNj3_aHRApqQduVL3wlEUu8dZKGusKC1flJ7EymE7_KDXbjwWJncKCoJeQJCvkiA07hqqBwR_L_GoWGQOTRj06cEQB0fmg=="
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
