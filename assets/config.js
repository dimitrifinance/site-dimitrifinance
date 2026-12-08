/* ------------------------------------------------------------------
   Réglages du site Dimitri Finance — c'est le seul fichier à toucher
   pour brancher les formulaires d'email.

   Pour chaque formulaire, colle l'adresse du formulaire Brevo
   (Brevo > Contacts > Formulaires > ton formulaire > Partager >
   « Intégrer en HTML » : l'adresse qui commence par
   https://....sibforms.com/serve/...).
   Tant qu'une adresse est vide, le formulaire affiche un message
   « bientôt disponible » au lieu d'envoyer.
------------------------------------------------------------------- */
window.DF_CONFIG = {
  forms: {
    newsletter: "",          // inscription à la newsletter (accueil, footer)
    "suivi-patrimoine": "",  // fichier Tableau de suivi de patrimoine
    "suivi-pea": "",         // fichier Tableau de suivi de PEA
    "suivi-budget": ""       // fichier Suivi de budget
  },
  socials: {
    youtube: "https://www.youtube.com/@DimitriFinance",
    instagram: "https://www.instagram.com/dimitrifinance/"
  },
  contactEmail: "dimitrifinancepro@gmail.com"
};
