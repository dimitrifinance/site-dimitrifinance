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
Authentique et chaleureuse (« bois et papier »), écrite avec la clarté d'Apple. Fond papier `#f6f1e9` (bandes alternées `#efe7da`), encre `#2a231d`, noyer `#5b3f2b` (boutons, chiffres clés), ocre `#c8901a` (le jaune Dimitri Finance réchauffé, en touche), bandes sombres et pied de page `#2b2119`. Police Inter. Léger grain de papier, cartes `.card` à bord fin, boutons `.btn` en pilule couleur noyer. Pas de dégradés, de halos ni d'effets « générés » : privilégier les vraies photos (`assets/img/`). Tutoiement partout.

## Structure des pages
Pages courtes, une idée par page. Menu : Commencer, Comparatifs, Outils, Ressources, À propos (+ bouton Newsletter). Parrainages et Contact sont dans le pied de page. Les pages Accueil, Commencer, Comparatifs, Outils et À propos sont générées par un script Python (`gen_pages.py`, hors dépôt) : on peut aussi les modifier à la main.
Objectif : les visiteurs viennent surtout des vidéos YouTube (lien en description), pas de Google. Une vidéo importante = une page qui la prolonge.

## Ajouter un simulateur
1. Copier `simulateurs/interets-composes/index.html` comme modèle dans `simulateurs/<nouveau-slug>/index.html`.
2. Garder la structure : `.sim` (réglages à gauche, `.result` à droite avec le résultat en `.big`), graphique SVG dessiné en JS, `.disclaimer` en bas.
3. Ajouter une entrée dans `data/ressources.js` avec `type: "simulateur"`, la bonne `categorie` et `nouveau: true` (retirer `nouveau` des anciennes).
4. Toujours inclure l'avertissement : simulation pédagogique, pas un conseil en investissement, risque de perte en capital.

## Ajouter un fichier gratuit (lead magnet)
Chaque lead magnet a sa liste Brevo « LM · <nom> » et son formulaire Brevo « Site - LM <nom> » (qui inscrit dans « Abonnés Dimitri Finance » #3 **et** dans la liste LM). Ainsi un contact garde toutes ses listes même s'il télécharge plusieurs fichiers (l'attribut RESSOURCE, lui, est écrasé à chaque inscription : ne jamais cibler un envoi sur RESSOURCE, toujours sur les listes LM).
1. Dans Brevo : Contacts > Listes > créer « LM · <nom> ». Puis Marketing > Formulaires > dupliquer un « Site - LM … », le renommer, à l'étape Listes cocher « Abonnés Dimitri Finance » + la nouvelle liste (décocher l'ancienne LM), Suivant jusqu'à Partager, copier l'adresse `https://…sibforms.com/serve/…`.
2. Copier `tableau-de-suivi-de-pea/index.html` dans `<slug>/index.html` (à la racine), adapter titre, description, format et `data-ressource="<slug>"`.
3. Dans `assets/config.js` : ajouter `"<slug>": "<adresse sibforms>"` dans `forms.byResource`, et `"<slug>": "<lien du fichier>"` dans `files` (lien Google Drive / « faire une copie » fourni par Dimitri).
4. Ajouter l'entrée dans `data/ressources.js` avec `type: "fichier"`, `format`, `categorie`, `nouveau: true`.
5. Email de livraison : dans Brevo > Automatisations, créer « Email LM · <nom> » (déclencheur « Ajouté à une liste » = la liste LM, action « Envoyer un email » en Code HTML personnalisé). Reprendre le même HTML que les autres emails LM (texte Podia : « Bonjour, comme prévu, vous pouvez accéder à … » + renvoi Instagram + « À bientôt, Dimitri » + icônes Instagram, YouTube, LinkedIn, site, email ; style Apple sobre, pas de photo, liens bleus #0071e3 sans soulignement), en changeant l'objet, le texte et le lien du fichier. Expéditeur contact@dimitrifinance.fr, réponse vers dimitrifinancepro@gmail.com. Activer.
6. Le formulaire envoie à Brevo l'email + `RESSOURCE` (slug) + `SOURCE` (paramètre `?src=` du lien, ex. `?src=video-etf-decembre`). Le bouton de téléchargement s'affiche juste après l'inscription. Sans entrée dans `byResource`, le site retombe sur `forms.lead` (liste principale seule).

## Anciennes adresses Podia
Les lead magnets sont à la racine, aux mêmes slugs que sur Podia (`/meilleurs-etf/`, `/tableau-excel-de-suivi-de-patrimoine/`…) : ces liens sont dans des descriptions YouTube, ne jamais les renommer.

## À ne pas casser
- Les adresses `/ressources/`, `/offres-de-parrainage/`, `/contact/` sont dans d'anciennes descriptions YouTube : ne jamais les renommer.
- Le fichier `CNAME` doit rester `www.dimitrifinance.fr`.
- Pas de faux témoignages, pas de promesses de rendement.
