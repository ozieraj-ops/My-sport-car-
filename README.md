# MY SPORT CAR

Application web simple (PWA) pour choisir une voiture de plaisir d'occasion : chercher un modèle comme dans une annonce, puis l'ajouter à sa liste, en favori ou dans ses voitures, en un toucher.

**Ouvrir l'application : https://ozieraj-ops.github.io/My-sport-car-/**

## Installer sur l'iPhone

1. Ouvrir le lien ci-dessus dans **Safari**.
2. Toucher **Partager** (carré avec flèche).
3. Choisir **« Sur l'écran d'accueil »**, puis **Ajouter**.

L'application s'ouvre ensuite comme une application et fonctionne hors ligne pour les listes déjà enregistrées.

## Ce qu'elle fait

- 5 onglets : Rechercher, Ma liste, Favoris, Mes voitures, Plus.
- Saisie acceptée comme dans une annonce, par exemple « Clio 3 phase 2 1,5 dci 75cv expression Clim » : la saisie est décomposée, la recherche élargie progressivement et affichée, la version exacte tapée est conservée à l'ajout. Wikipédia sert uniquement à identifier le modèle.
- Chaque résultat a 3 gros boutons : « + Ma liste », « ☆ Favori », « 🚗 Mes voitures ». Aucun aperçu ni confirmation obligatoires.
- Boutons « Sources fiables » sur chaque résultat et chaque fiche : recherches ciblées pré-remplies avec la version exacte vers le constructeur officiel, la brochure officielle, La Centrale, Caradisiac, L'Argus et Auto Plus. Collage de lien de source dans la fiche, classé automatiquement par domaine. Import d'une fiche vérifiée par Néo (JSON étiqueté, validé, fusionné sans écraser les modifications de l'utilisateur).
- Comparateur 2 à 4 voitures, meilleur compromis seulement si les notes sont renseignées.
- Profil et budget modifiables, exclusions par marque et par pays d'origine, export/import JSON.

## Politique de sources

Par ordre de fiabilité : 1) constructeur officiel et brochures officielles, 2) La Centrale, Caradisiac, L'Argus, Auto Plus, 3) bases officielles ADEME / NHTSA pour les champs qu'elles couvrent. Wikipédia sert uniquement à identifier le modèle : trop succinct pour les caractéristiques, aucune n'en est tirée. Chaque caractéristique porte une étiquette (vérifié / rapporté / estimé / à vérifier), son type de source, son lien et sa date.

## Limites honnêtes

- La Centrale, Caradisiac, L'Argus, Auto Plus et les sites constructeurs n'offrent pas d'API publique et leurs conditions interdisent l'extraction automatisée : l'application ne récupère pas leurs résultats, elle ouvre des recherches ciblées pré-remplies à consulter dans le navigateur. Pour des caractéristiques complètes et fiables, demander à Néo en discussion, qui lit les sources et fournit une fiche vérifiée à importer.

- Il n'existe pas une base unique nationale et internationale complète et gratuite. Ce qui n'est dans aucune source reste « à vérifier » : fiabilité, défauts récurrents, prix d'occasion et notes ne sont jamais inventés ni déduits automatiquement.
- Aucune annonce en temps réel, aucune fonction de vente : outil d'acheteur uniquement.
- La disponibilité d'une version automatique sur un marché donné n'est jamais déduite sans source.

## Données et vie privée

Ce dépôt est public, car GitHub Pages gratuit l'exige. **Le code ne contient aucune donnée personnelle** : ni nom, ni adresse, ni budget personnel. Les valeurs de départ sont génériques et modifiables. Les listes, favoris, voitures personnelles et réglages de l'utilisateur restent uniquement dans le `localStorage` de son téléphone. Seule la requête de recherche tapée est envoyée à Wikipédia pour l'identification du modèle.

## Technique

- `index.html` autonome (CSS et JavaScript intégrés), `manifest.webmanifest`, `sw.js` pour le hors ligne, `icon.svg`, `cars.json` (modèles de départ, noms seulement, caractéristiques à `null`).
- Déploiement GitHub Pages depuis la branche `main`, dossier racine.
