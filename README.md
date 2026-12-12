# Carnet de séances

Tes statistiques de musculation Hevy en clair : progression par exercice (1RM estimé, charge, volume, RPE), records, régularité, classement des progressions.

**Outil non officiel, sans lien avec Hevy.** L'API Hevy est réservée aux abonnés Pro.

## Utilisation

1. Ouvre la page. Sans clé, elle affiche une démo avec des séances fictives.
2. Récupère ta clé API dans l'appli Hevy : Paramètres → Developer.
3. Clique sur **Synchroniser Hevy** et colle ta clé.

## Vie privée

- Tout se passe dans ton navigateur : pas de serveur, pas de compte, pas de cookies, pas de statistiques de visite.
- La page ne contacte qu'un seul site, `api.hevyapp.com`, et seulement en lecture (requêtes `GET`). La règle `Content-Security-Policy` de `index.html` interdit au navigateur toute autre connexion, y compris vers des polices ou des scripts externes.
- La clé et les séances restent sur ton appareil : dans `sessionStorage` (effacées à la fermeture de l'onglet), ou dans `localStorage` si tu coches « Se souvenir ». Le bouton ⚙ → « Tout effacer » les supprime.
- La clé Hevy permet aussi de modifier un compte. Cette page ne fait que lire, mais tu peux régénérer ta clé dans Hevy après usage.
- Comme pour tout site, l'hébergeur (GitHub Pages) voit passer les adresses IP des visiteurs dans ses journaux. L'auteur de la page n'y a pas accès.

## Utiliser sa propre copie

Le site est statique, sans dépendance ni étape de build. Télécharge le dépôt (Code → Download ZIP) et ouvre `index.html` dans ton navigateur, ou héberge-le sur ton propre GitHub Pages.

## Fichiers

- `index.html` : la page et sa mise en forme.
- `js/hevy.js` : appel de l'API Hevy, conversion des séances, stockage local.
- `js/app.js` : tableaux de bord et graphiques (SVG, sans bibliothèque).
- `js/demo.js` : génération des séances fictives de la démo.
- `fonts/` : polices Barlow et IBM Plex Mono, hébergées ici (licence SIL Open Font License, voir les fichiers `OFL-*.txt`).

## Calculs

- 1RM estimé : formule d'Epley, `poids × (1 + reps / 30)`, sur les séries de 1 à 12 répétitions. Ce sont des estimations, pas des maxima testés.
- Les échauffements et les séries sans charge sont exclus.
- Un exercice apparaît à partir de 8 séances, ou dès la première pour les petits historiques.
