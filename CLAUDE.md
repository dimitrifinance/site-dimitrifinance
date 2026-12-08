# Site Dimitri Finance — règles pour Claude

Site statique (HTML/CSS/JS, sans outil de build) publié sur GitHub Pages à l'adresse www.dimitrifinance.fr. Chaque modification poussée sur la branche `main` est en ligne en 1 à 2 minutes.

## Structure
- `assets/style.css` : **la DA unique du site**. Toute nouvelle page l'utilise, ne jamais créer de style à part.
- `assets/site.js` : en-tête, pied de page, formulaires email, animations (injectés sur toutes les pages).
- `assets/config.js` : adresses des formulaires Brevo, réseaux sociaux, email de contact.
- `data/ressources.js` : **liste de toutes les ressources**. La page `/ressources/` et l'accueil se construisent à partir d'elle.
- `ressources/<slug>/` : pages des fichiers gratuits (téléchargement contre email).
- `simulateurs/<slug>/` : simulateurs et calculateurs.
- Chaque page déclare sa profondeur dans `<body data-root="../">` et charge les styles/scripts avec des chemins relatifs.

## DA
Fond noir `#0b0b0c`, respirations claires `#f5f5f7`, accent jaune `#ffd400`, police Inter. Style keynote Apple : beaucoup d'air, chiffres clés en très grand (classe `.big`, `.stat`), cartes `.card` arrondies, boutons `.btn` en pilule. Tutoiement partout.

## Ajouter un simulateur
1. Copier `simulateurs/interets-composes/index.html` comme modèle dans `simulateurs/<nouveau-slug>/index.html`.
2. Garder la structure : `.sim` (réglages à gauche, `.result` à droite avec le résultat en `.big`), graphique SVG dessiné en JS, `.disclaimer` en bas.
3. Ajouter une entrée dans `data/ressources.js` avec `type: "simulateur"`, la bonne `categorie` et `nouveau: true` (retirer `nouveau` des anciennes).
4. Toujours inclure l'avertissement : simulation pédagogique, pas un conseil en investissement, risque de perte en capital.

## Ajouter un fichier gratuit (lead magnet)
1. Copier `ressources/suivi-pea/index.html` dans `ressources/<slug>/index.html`, adapter titre, texte et `data-form="<slug>"`.
2. Ajouter `"<slug>": ""` dans `assets/config.js` (Dimitri colle ensuite l'adresse du formulaire Brevo correspondant).
3. Ajouter l'entrée dans `data/ressources.js` avec `type: "fichier"`.
4. Rappeler à Dimitri de créer dans Brevo : le formulaire, la liste, et l'automatisation qui envoie le lien du fichier.

## À ne pas casser
- Les adresses `/ressources/`, `/offres-de-parrainage/`, `/contact/` sont dans d'anciennes descriptions YouTube : ne jamais les renommer.
- Le fichier `CNAME` doit rester `www.dimitrifinance.fr`.
- Pas de faux témoignages, pas de promesses de rendement.
