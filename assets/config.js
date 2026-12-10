/* ------------------------------------------------------------------
   Réglages du site Dimitri Finance.

   1. forms : adresses des formulaires Brevo
      (Brevo > Marketing > Formulaires > ton formulaire > Partager :
      l'adresse https://....sibforms.com/serve/...)
      - newsletter : inscription simple (liste « Abonnés Dimitri Finance »)
      - lead       : formulaire général « Site - Lead magnets », utilisé
                     seulement si un lead magnet n'a pas son propre formulaire.
      - byResource : UN formulaire par lead magnet (clé = slug). Chacun
                     inscrit dans « Abonnés Dimitri Finance » ET dans la liste
                     « LM · … » du fichier : un contact garde ainsi toutes
                     ses listes, même s'il télécharge plusieurs fichiers.
                     Nouveau lead magnet = dupliquer un formulaire « Site - LM … »,
                     cocher sa nouvelle liste LM, coller l'adresse ici.
      Tous contiennent les champs cachés RESSOURCE et SOURCE.

   2. files : lien de téléchargement de chaque fichier (Google Drive,
      Google Sheets « Faire une copie », PDF…), clé = slug de la page.
      Le bouton « Télécharger » apparaît juste après l'inscription.
------------------------------------------------------------------- */
window.DF_CONFIG = {
  forms: {
    newsletter: "https://b81792bd.sibforms.com/serve/MUIFALF3UXlHptHY4tV24vK7MjJUYcyiRvF141DayOvPavsJ4xcv_AO1rcQ76UKS97D5iyF8IvE_cfmgIUefJWUJXo7ErRp8lBLSwwv3R16__ais6pNeuNj3_aHRApqQduVL3wlEUu8dZKGusKC1flJ7EymE7_KDXbjwWJncKCoJeQJCvkiA07hqqBwR_L_GoWGQOTRj06cEQB0fmg==",
    lead: "https://b81792bd.sibforms.com/serve/MUIFALF3UXlHptHY4tV24vK7MjJUYcyiRvF141DayOvPavsJ4xcv_AO1rcQ76UKS97D5iyF8IvE_cfmgIUefJWUJXo7ErRp8lBLSwwv3R16__ais6pNeuNj3_aHRApqQduVL3wlEUu8dZKGusKC1flJ7EymE7_KDXbjwWJncKCoJeQJCvkiA07hqqBwR_L_GoWGQOTRj06cEQB0fmg==",
    byResource: {
      "tableau-excel-de-suivi-de-patrimoine": "https://b81792bd.sibforms.com/serve/MUIFAGilxEk-d6GzCXUHh7nlxx9xoo-kIc-rbOe_RlWwummA07kt8BFPr0Q4m6ge6DwCmHD8M4hdyuNulKGDLbgjZGPYHp9Szupd0paMFJhBa62BKcTDL3Y-6auBUQw3754T1UaztbFZprLQXQmQM5m-xXHvPgvg7nOQ2G2P_-1hmtJ3HqUz1Jn_6hX5y-mXJIvN46Dg3eZnBeS9xQ==",
      "meilleurs-etf": "https://b81792bd.sibforms.com/serve/MUIFAIq79gGpGJj1Q3NxHVYhAWQxgpr9Ybw8bVYyQylaKcujbTJekhworvOQw_VH9QSK5NpuBkjS1apex-eDTrUTbILG4CCG3VT2FDqpHMw5pGIO3dU0CjIZKWoR8W2SntXZ1oVohsxitVitQRyYhqHY2PqVajjBQj3DYDJgTI3jHB0DtHN9weaepjdPxwPLFwB9eWSfjj3Bph6STA==",
      "calcul-plafond-pea": "https://b81792bd.sibforms.com/serve/MUIFAK_nUcIks7a6BnZbiV7ImHiq2-ZRf5KR3BJksPmuyZN6RbNb633Exlppjgz9XCfw72qJfUAkSVnCHtZKMYz-DccO3RipMs6XxSHy7bWmqHEDzPyQeMlF7n3kcAy4Pl9OmR_m9av9ZlJzI8i1vovgrAYi5AVM4WuJFbzyd44mCwLBzueegGHRHbZt7fqpYq3uOrah-5r9D0gQoA==",
      "10-etf-pea": "https://b81792bd.sibforms.com/serve/MUIFAMrk2CZaCMKIquTSHGwuJvASGE2p7Ye8dLrNCHa-NNYM-_A36vYwnR5pGI-fM7uPdpuPZb7FT2R--AC5RaELYP2l6Je4n6CsEdWIH9QE3o7UoeZ_zWnefOEKlMxqElwR1w8MOyfeU3OI7kzTDm8S0aMO2YEZR6KRWnUsJEyejCww6eOQaC4ih3ANyaycMVDILxenAZababQyLA==",
      "tableau-bilan-locatif": "https://b81792bd.sibforms.com/serve/MUIFANWevMX6V6BS2qvZq8QW2lh5f0QQPbsccykJF0IUUIm__ayMDO8GWVYmzyboYyEDJadfj3tuBbQIzEHUAl-8fwrbmBz82PGRC9bzlJQtIjgDHrnvARlLvQiydM9ul4H72O3yzdPjsuiDBTNw8jX3MT4uLH2BEbllRVwAfglrJj0Q43cvh2vdGf7ShcAmTm1KuG1aAB45fo3kxA==",
      "compta-locatif": "https://b81792bd.sibforms.com/serve/MUIFANOJ9uBezU_qlm4Q4HaajEHLEBRhJGscM40TBup81UGAz0Os4Hc7yizx7apBIkLRLYuiHRtHxNV-IrHgwzWZYxaECE9Gz-KP_uQrI2tDDhrp_7rHQSuRXyubKjcCjE300B7Qi0FBXb4KI06sDB8HZJJobkKZjAAb7XB3qH1u1e2ibLbeLc81tpG8sa_-d-x6l_5CXkSTR3x2cw==",
      "le-plan-simple-pour-debuter-en-bourse": "https://b81792bd.sibforms.com/serve/MUIFADhUIZu51EV3d_l8ZCCUTdswME9zfss1PtyYPoAuAN2JqFmFkKtBBn1hHTwzbPT8C4IZcapdEaGGPSXsjXzf22-x1JdPmeeLSZC3eLCKhO4jUQsohtZx2zBTaIwiKdahBNMmAdVuqpzQLzLK5POAYsAKBukHUp3dG8gMsAovHhlr8MbPhNe-PiQdI-g5zuKMyc-ui_04s24_kw==",
      "suivi-de-budget": "https://b81792bd.sibforms.com/serve/MUIFAPkXI-c1p8Xf13xDCvTSb0iPhfcm_wOs3boVYcL0p4dZVFnlnVdXng9RY5fjY4ZK325Xmy_kAM97lty7VcTpDg1iaNeozbmOnIncaY2mZgmCGetzTqr30dLNDW5p3CTohjKln8IHAHixwMyz7CfVWk3RMjGbx8U6zxDpKbe_Muc9qBsVaihrRVOQdLqadyP2mDjY49vMqgo2Eg==",
      "simulateur-niveau-de-vie": "https://b81792bd.sibforms.com/serve/MUIFALQPIW0Ia_70uVC4ixzukTksyknJ486ZdyyaGEm2TdadyFerrleEc3TOc00Bw-KB9ixmaBTiI-TTne8c60eD-r-wX5KU5TPz8qurT-NCSyVAAdKF6za8tRKpE6oS6TqeaDA4qWJIK2f5KyJ4dlRB-ZhfW5qypDXdb8b1KxLB_C6_PP3yk2qw0xfU2WcKDUtGzRfNkWdkH-7Fug==",
      "tableau-de-suivi-de-pea": "https://b81792bd.sibforms.com/serve/MUIFAHTmtggatkfSv05-shmFdvehHHmwEC4PjgOMfiHCLBcpuiQ9i5hf_VcxxxWIk5nULqJfFu-yhV-ywrRgRh5m2_IhkehvWJlAw6eEdLdNeZTbk29ZNzcjls0n2xYf3Z-MzZ5k8IYIV_zlZ8L4HNvB9zJ9hTqQj85EAWFJpqgReuUMNHBbRhzSmvArbhE1yGq_ngU-g-x7q8mWHA==",
      "analyse-de-patrimoine": "https://b81792bd.sibforms.com/serve/MUIFAPW7Kq7U3mcIbMH-j2o4kpo2qMhNQ1SQXMwepnghEoatINpxjjUpcd_Y8-UJklxWL-lo6v0jbwICII0M_L6ahkpZup4AeG36U-ZZSK7Xbv0uNS5ADa4uzJB88DRoSRyWh2RtDihpsQ8GiUUIqrEwEruR9BHcv8MYmbjCPhdW5S_5uFoboTGQ1AOuEG0f-tSQQCt6H8gEX_dC8w=="
    }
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
