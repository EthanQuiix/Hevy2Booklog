<h1 align="center">Hevy2Booklog</h1>

<p align="center">
  <b>Ton carnet d’entraînement Hevy en clair : progression, records, muscles et régularité.</b><br>
  Tout est calculé dans ton navigateur. Aucune donnée n'est collectée.
</p>

<p align="center">
  <a href="https://ethanquiix.github.io/Hevy2Booklog/"><b>Ouvrir le carnet →</b></a>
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
| **Volume par semaine** | les 26 dernières semaines, et les 4 dernières comparées aux 4 précédentes |
| **Séries par muscle** | les séries par semaine de chaque groupe musculaire, face au repère courant de 10 à 20 séries |
| **Records récents** | tes derniers records de 1RM estimé et de charge max |
| **Progression par exercice** | 1RM estimé, charge max, volume ou RPE dans le temps, avec moyenne glissante et records |
| **Force relative** | ton niveau en multiple de ton poids de corps, si tu le notes dans Hevy |
| **Charges cibles** | la charge à prendre pour 1, 3, 5, 8, 10 ou 12 répétitions, d’après ton niveau actuel |
| **Dernières séances** | le détail des séries, la plus lourde mise en avant |
| **Classement** | les exercices qui progressent le plus, et ceux qui stagnent |
| **Routines et séances** | tes programmes (dossiers Hevy) et routines ; chaque séance comparée à la précédente de la même routine, exercice par exercice (↑ = ↓ avec la raison), et le taux de réussite de chaque routine |
| **Ta méthode** | automatique, surcharge progressive, double progression ou autorégulation au RPE : elle décide de ce qui compte comme un progrès |
| **Exercices qui stagnent** | pas de progrès pendant 2 à 5 séances comparables d’affilée (au choix), semaines allégées et reprises mises de côté |
| **Bilan à partager** | une image « mon année à la salle » à télécharger et publier, créée dans ton navigateur |
| **Export CSV** | toutes tes séries dans un fichier pour tableur |
| **Appli installable** | à ajouter à l’écran d’accueil ; marche hors ligne une fois synchronisée |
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
- **L’image du bilan et le CSV** sont créés dans ton navigateur et téléchargés directement : rien n’est envoyé.
- **Hors ligne :** l’appli installable ne garde sur ton appareil que les fichiers du site, jamais tes séances dans un cache.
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
js/app.js         chiffres, calendrier, fiche exercice, graphiques (SVG, sans bibliothèque)
js/insights.js    volume par semaine, séries par muscle, records, stagnation
js/progress.js    comparaison séance après séance et méthodes
js/routines.js    onglet Routines et séances
js/views.js       onglets et réglages de méthode
js/share.js       image du bilan et export CSV
js/demo.js        séances fictives de la démo
sw.js             fonctionnement hors ligne de l’appli installable
manifest.webmanifest, icons/   nom et icônes de l’appli
fonts/            Barlow et IBM Plex Mono (licence SIL Open Font License)
docs/             captures d'écran du README
```

## Comment sont faits les calculs

- **1RM estimé** : formule d'Epley, `poids × (1 + répétitions / 30)`, sur les séries de 1 à 12 répétitions. C'est une estimation, pas un maximum testé.
- **Progression** : moyenne des 3 dernières séances comparée aux 3 premières.
- Les **échauffements** et les séries **sans charge** sont exclus.
- Un exercice apparaît à partir de **8 séances**, ou dès la première pour les petits historiques.
- **Séries par muscle :** chaque série de travail compte 1 pour le muscle principal de l’exercice et ½ pour chaque muscle secondaire (groupes musculaires fournis par Hevy), en moyenne sur les 4 dernières semaines.
- **Records :** un nouveau meilleur 1RM estimé ou une nouvelle charge max, après les 3 premières séances d’un exercice.
- **Séance après séance :** dans l’onglet Routines, chaque exercice est comparé à la séance précédente de la même routine ; dans l’onglet Exercices, à la séance précédente de fourchette de répétitions proche (±3 reps), toutes routines confondues.
- **Progrès** selon ta méthode : plus de charge (toutes), plus de répétitions à la même charge (double progression, RPE, automatique), le même travail avec un RPE plus bas (RPE, automatique), une série de plus (automatique).
- **Mis de côté :** les séances allégées (la plupart des exercices plus légers d’au moins 8 %, ou charge −10 % et volume −25 %), et la première séance après plus de 4 semaines de pause, qui devient la nouvelle référence.
- **Stagne / recule :** N séances comparables d’affilée sans progrès (N de 2 à 5, 3 par défaut) ; « recule » si au moins la moitié sont en baisse.
- **Charges cibles :** formule d’Epley à l’envers, `1RM / (1 + répétitions / 30)`, à partir de la moyenne de tes 3 dernières séances.

## Licence

Code sous licence [MIT](LICENSE). Polices sous licence SIL Open Font License (voir [`fonts/`](fonts)).
