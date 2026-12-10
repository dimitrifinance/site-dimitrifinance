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
    "tableau-excel-de-suivi-de-patrimoine": "https://docs.google.com/spreadsheets/d/1L_EBTde2GkcscquiMKslrQKdRqy1PTI8Bp9cu_PnplU/copy",
    "meilleurs-etf": "https://docs.google.com/spreadsheets/d/18e1urasWXi2uk2o6jG3e0Na9nBO1Dtx2Q0ZqbqrcQvc/copy",
    "calcul-plafond-pea": "https://docs.google.com/spreadsheets/d/1tQqHVRtjwZEkSBzVmYnb7VPObJswwUNwNFrfwEaIrkM/copy",
    "10-etf-pea": "https://drive.google.com/file/d/1Q-ZuImRHFLTDNzB0Z5mKcvDotwVPDRZz/view",
    "tableau-bilan-locatif": "https://docs.google.com/spreadsheets/d/1syifHJRjBsOmF76ZzCC2bhN8XavPpRCaQyDccePbOnI/copy",
    "le-plan-simple-pour-debuter-en-bourse": "https://drive.google.com/file/d/1yR6a4xuXlcy-JMSyhUehAa2hVEL7lHnt/view",
    "suivi-de-budget": "https://docs.google.com/spreadsheets/d/12cyXmBvMQM5ycEDgqORLD0EcEKYLNn6XX8fqtjVlFSw/copy",
    "simulateur-niveau-de-vie": "https://docs.google.com/spreadsheets/d/1Jltvddk4tX6_iHNR6A2_JrB23u6_cW7sxcR0UGjdWC8/copy",
    "tableau-de-suivi-de-pea": "https://docs.google.com/spreadsheets/d/1dQdzBGOQ6BymYc70kzwin4ffPVost7MDHAn-VfywUs4/copy",
    "compta-locatif": "https://docs.google.com/spreadsheets/d/1ALB1YSgrN2KR2xWXrDNQ5MPy4oGBIbqJSddYOXDApCA/copy",
    "analyse-de-patrimoine": "https://docs.google.com/forms/d/1gBzPc89oZ8PS35_-gtS_P6CZtwRRXnFOOciympz_66A/viewform"
  },
  socials: {
    youtube: "https://www.youtube.com/@DimitriFinance",
    instagram: "https://www.instagram.com/dimitrifinance/"
  },
  contactEmail: "dimitrifinancepro@gmail.com"
};
