<h1 align="center">Carnet de séances</h1>

<p align="center">
  <b>Tes statistiques Hevy en clair : progression, records et régularité.</b><br>
  Tout est calculé dans ton navigateur. Aucune donnée n'est collectée.
</p>

<p align="center">
  <a href="https://ethanquiix.github.io/carnet-seances/"><b>Ouvrir le carnet →</b></a>
  &nbsp;·&nbsp;
  <a href="README.md">English</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/apercu-sombre.png">
    <img src="docs/apercu-clair.png" alt="Aperçu du carnet : chiffres clés, calendrier de régularité, liste des exercices et courbe de progression" width="900">
  </picture>
</p>

> Outil non officiel, sans lien avec Hevy. La synchronisation utilise l'API publique de Hevy, réservée aux abonnés **Hevy Pro**.

---

## Ce que tu y trouves

| | |
|---|---|
| **Chiffres clés** | séances, tonnage total, séries, heures, fréquence par semaine |
| **Régularité** | un calendrier de toutes tes séances, coloré selon le tonnage |
| **Progression par exercice** | 1RM estimé, charge max, volume ou RPE dans le temps, avec moyenne glissante et records |
| **Dernières séances** | le détail des séries, la plus lourde mise en avant |
| **Classement** | les exercices qui progressent le plus, et ceux qui stagnent |
| **kg ou lb** | l'unité de ton profil Hevy (livres par défaut aux États-Unis), modifiable en un clic |
| **6 langues** | français, anglais, espagnol, allemand, italien et portugais, selon ton navigateur ; dates et nombres au format de ta région |
| **Clair ou sombre** | selon les réglages de ton appareil, sur ordinateur comme sur mobile |

## Utilisation

1. **Ouvre le carnet.** Sans clé, il affiche une démo avec des séances fictives.
2. **Récupère ta clé API** dans l'appli Hevy : *Paramètres → Developer*.
3. **Clique sur « Synchroniser Hevy »** et colle ta clé. En quelques secondes, le carnet affiche tes propres séances.

Pour mettre à jour plus tard, il suffit de cliquer à nouveau sur « Synchroniser Hevy ».

## Tes données restent chez toi

- **Pas de serveur.** La page est un simple fichier statique : pas de compte, pas de cookies, pas de statistiques de visite.
- **Un seul site contacté : `api.hevyapp.com`**, et seulement en lecture. La règle [`Content-Security-Policy`](index.html) de la page interdit au navigateur toute autre connexion. Même les polices sont hébergées ici, et non chez Google.
- **La clé et les séances restent sur ton appareil.** Par défaut, elles sont effacées à la fermeture de l'onglet. Coche « Se souvenir » pour les garder ; « Tout effacer » (bouton ⚙) les supprime.
- **Bon à savoir :** une clé Hevy permet aussi de *modifier* un compte. Ce carnet ne fait que lire, mais tu peux régénérer ta clé dans Hevy après usage.
- Comme pour tout site, l'hébergeur (GitHub Pages) voit passer les adresses IP des visiteurs. L'auteur du carnet n'y a pas accès.

Le code est court et sans dépendance : tu peux le relire en quelques minutes pour le vérifier.

## Héberger sa propre copie

Aucune installation ni étape de build :

- **En local** : télécharge le dépôt (*Code → Download ZIP*) et ouvre `index.html` dans ton navigateur.
- **En ligne** : fais un fork, puis active GitHub Pages (*Settings → Pages → Deploy from a branch → `main`*).

## Organisation du code

```
index.html        la page (structure et règle de sécurité)
css/style.css     la mise en forme, thèmes clair et sombre
css/fonts.css     les polices hébergées localement
js/i18n.js        textes de la page en 6 langues
js/hevy.js        lecture de l'API Hevy, conversion des séances, stockage local
js/app.js         chiffres, calendrier, graphiques (SVG, sans bibliothèque)
js/demo.js        séances fictives de la démo
fonts/            Barlow et IBM Plex Mono (licence SIL Open Font License)
docs/             captures d'écran du README
```

## Comment sont faits les calculs

- **1RM estimé** : formule d'Epley, `poids × (1 + répétitions / 30)`, sur les séries de 1 à 12 répétitions. C'est une estimation, pas un maximum testé.
- **Progression** : moyenne des 3 dernières séances comparée aux 3 premières.
- Les **échauffements** et les séries **sans charge** sont exclus.
- Un exercice apparaît à partir de **8 séances**, ou dès la première pour les petits historiques.

## Licence

Code sous licence [MIT](LICENSE). Polices sous licence SIL Open Font License (voir [`fonts/`](fonts)).
