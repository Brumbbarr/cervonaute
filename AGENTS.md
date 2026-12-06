# Cervonaute — consignes du projet

Ce fichier est lu par Codex et par Claude Code (CLAUDE.md l'importe). Toujours répondre à Tom en français.

## Le projet

Cervonaute est l'application de révision gamifiée de Tom (alternant chez Icademie) : QCM et questions à écrire en anglais, français et commerce, avec arènes, rangs, boss, coffres et artefacts à collectionner. Public : un adulte en formation qui révise surtout sur téléphone. Le jeu sert l'apprentissage : la progression doit refléter une vraie maîtrise, jamais la gonfler.

- Site : https://brumbbarr.github.io/cervonaute (dépôt GitHub `Brumbbarr/cervonaute`, branche `main`, publié par GitHub Pages).
- Stack : HTML, CSS et JavaScript purs, sans framework ni étape de build. PWA (`manifest.webmanifest`, `sw.js`). Comptes et sauvegarde dans Supabase (`js/config.js` : URL et clé publique « anon », la sécurité vient des règles RLS ; SQL dans `supabase/`). GSAP 3.13 en local dans `js/vendor/`.

## Structure

| Chemin | Contenu |
|---|---|
| `index.html` | Application : logique principale en ligne (état `S`, `render`, `elo`, `MODS`, `BOSSES`, `answer`, `launchBoss`…) et ordre de chargement des scripts |
| `js/cv-ui.js`, `css/cv.css` | Interface actuelle « CV » (accueil, parcours, match, résultats, profil, Hall des artefacts), isolée sous `#app.cv` |
| `js/cv-artefacts.js` | Bonus et niveaux des 24 artefacts (affichage seulement pour l'instant) |
| `js/cv-anim.js` | Boîte à outils d'animation `CVA` : seul endroit où régler durées, courbes et effets |
| `js/banque*.js` | Questions (voir le skill `contenu-pedago`) |
| `js/lecons*.js` | Leçons (champs `i`, `c`, `e`, `p`, `m`, `r`) |
| `js/brand.js` | Nom et numéro de version affichés |
| `js/cortex-*.js`, `css/cortex-*.css`, `v8*` | Anciennes interfaces encore chargées en partie : ne pas supprimer sans vérifier |
| `assets/arenes/`, `assets/ui/`, `assets/cartes/v2/` | Images ; les PNG sources ont une copie `web/*.webp` utilisée par le site |
| `design/` | Maquettes et démos (non chargées par l'appli) |
| `docs/` | Décisions de design, prompts, historique |
| `tools/` | Scripts de vérification et de génération (`verif_qcm.py`, `verifier_*.cjs`) |
| `supabase/` | Schéma et migrations SQL, exécutés à la main par Tom |

## Règles de travail

- **Tester avant de publier.** Une grosse modification part d'abord sur une page séparée (`test.html` ou une page de `design/`) ; elle ne va sur le site principal qu'après l'accord de Tom.
- **Chaque publication** : incrémenter `version` dans `js/brand.js` et `CACHE` dans `sw.js` (`cervonaute-cortex-vNN`, même numéro). Tout nouveau fichier JS/CSS/image chargé par l'appli doit être ajouté à la liste `FILES` de `sw.js` et, pour le JS/CSS, en balise dans `index.html`. Sinon la PWA hors ligne sert une ancienne version ou casse.
- **Ne publier que ses propres fichiers.** Plusieurs agents travaillent dans ce dossier : ne jamais ajouter en bloc (`git add -A`), nommer les fichiers. Faire `git stash; git pull --ff-only; git stash pop` avant de committer. Après un push, vérifier que le site sert la nouvelle version (`js/brand.js`).
- **Ne pas changer** l'économie (probabilités de coffre, points, bonus d'artefacts) sans validation de Tom.
- **Questions** : lancer `py -I tools/verif_qcm.py` après tout ajout ou modification (il doit finir sur « 0 avec un indice »).
- **Design** : la base actuelle est dans `css/cv-tokens.css` (valeurs) et `design/charte.html` (aperçu). Utiliser les jetons `var(--cv-…)`, ne pas coder de couleur en dur ; changer de style = changer les valeurs des jetons. Les directions de novembre (bleu-pétrole, carte ivoire, labo du professeur B) sont abandonnées.
- **Images** : suivre le skill `charte-visuelle`. Une illustration destinée à s'animer se livre en pièces séparées (voir plus bas).
- **Accessibilité et téléphone** : interface pensée mobile d'abord ; animations via `CVA`, qui respecte « réduire les animations ».
- **SQL Supabase** : écrire le script dans `supabase/`, ne jamais l'exécuter soi-même ; Tom le lance dans l'éditeur SQL. Garder RLS activé sur toute table.
- **Ton** : textes de l'interface en français simple, sans « (s) » (accorder selon le nombre).

## Historique des décisions (novembre 2026)

Les sections ci-dessous datent des versions 3.x et 4.x. Elles restent valables quand elles parlent de règles (animation en pièces, retours visuels des réponses, format des leçons) ; les mentions de versions « en cours » sont historiques, l'interface actuelle est l'interface CV (v5).

## Éléments interactifs : concevoir pour l’animation dès le départ

Consigne explicite de l’utilisateur du 13 novembre 2026 : tout nouvel élément interactif doit être pensé et construit en plusieurs calques, pièces, vues et états selon son fonctionnement. Ne pas commencer par produire uniquement une belle image aplatie puis tenter de simuler l’interaction avec des traits ou halos superposés.

Avant la production graphique, définir :

- Les états de l’objet et les transitions attendues.
- Les pièces fixes et mobiles, leurs axes et points d’ancrage.
- Les vues nécessaires, notamment les faces révélées par le mouvement.
- Les calques séparés : décor, base, pièces mobiles, intérieur, ombres, effets, interface.
- Un cadrage, une perspective, une échelle et un repère communs aux éléments.
- Un prototype de mouvement permettant de vérifier assemblage, occlusions, continuité et fluidité avant les finitions.

Une image aplatie est une référence esthétique ou un export statique, pas un livrable suffisant pour un objet destiné à s’animer. Une animation doit faire évoluer réellement les pièces prévues ; ne pas présenter une simple transition lumineuse suivie d’une carte comme une ouverture de coffre.

Exemple coffre : décor, base ouverte, intérieur, couvercle extérieur et intérieur, épaisseur/charnière, fermoir si mobile, ombres et lumière séparés. Employer une articulation ou une séquence de vues cohérente. Ne pas changer les dimensions ou la perspective entre les pièces. Vérifier visuellement le résultat fermé, intermédiaire et ouvert dans le navigateur.

Cette règle s’applique aussi au professeur B (poses, expressions, vues), aux récompenses et à tout futur élément interactif. La technique peut être 2D, 2,5D, 3D ou une séquence d’images ; choisir celle qui permet le résultat demandé et annoncer honnêtement les limites du prototype.

## Travail en cours et éléments validés

- Préserver les modifications d’autres intervenants, notamment les fichiers Atelier ; ne pas les inclure automatiquement dans une publication.
- Les 24 cartes et les insignes v2 sont validés provisoirement. Ne pas redessiner les insignes ni reprendre leurs effets sans demande explicite.
- Les trois pistes de logos peintes sont rejetées : une nouvelle recherche plus simple est demandée, sans remplacer le logo de l’application avant choix.
- Les motifs minimalistes répétés de fond et les bordures épaisses asymétriques sont rejetés. Éviter les accents régionaux contrastant maladroitement avec la matière d’un panneau.
- Les calques de traits lumineux mal alignés sur la jointure du coffre sont rejetés. Retirer l’effet défectueux du parcours normal ; travailler la vraie ouverture dans un prototype distinct jusqu’à validation.
- Les simulations de région et de récompense restent réservées à l’aperçu et ne modifient ni progression ni collection réelles.
- Voir `docs/cortex-direction-collection.md` pour les décisions et leur ordre chronologique. La refonte n’est pas publiée ; les probabilités et l’économie des récompenses restent à décider.

- Le mouvement volumétrique d’ouverture du coffre (prototype-ouverture/volume.js) est validé. Préserver sa géométrie et sa chronologie pendant l’habillage. Référence : volume-valide.js. La sortie de carte à travers les parois reste connue et sera corrigée dans une passe distincte avec l’utilisateur.

- Reprise du site : l’utilisateur reporte tout travail d’animation jusqu’à son retour devant le PC. Périmètre courant limité au logo et aux ambiances par arène. Les nouveaux logos A/B sont des propositions testables dans l’aperçu, pas une marque validée. Voir docs/cortex/ambiances-v2/README.md.

- Publication du 17 novembre : refonte Cortex v3.7 publiée (commit 4064736), https://brumbbarr.github.io/cervonaute/. Emblème ocre/ivoire/bleu nuit retenu provisoirement et intégré. 24 artefacts activés via SQL exécuté par l’utilisateur, six raretés × quatre cartes observées. Anciennes cartes désactivées et masquées, données conservées. Les prototypes d’animation restent différés. Les mentions plus anciennes « non publié / logo non choisi » sont historiques.

- Publication V2 du 17 novembre : utilisateur autorise le style créatif V2 sur tout le site, sans modifier les cartes. Version 3.8, commit 686f1ab. Palette et neuf régions actives par défaut dans js/cortex-creatif.js et css/cortex-creatif.css ; simulations uniquement en aperçu. La mention de suspension V2 précédente est historique. La prochaine passe sur les cartes attend le retour utilisateur.

- Disposition v3.9 (commit 136c20f) : pages principales fluides sans limite 1160 px, navigation latérale >=1100 px et basse en dessous ; accueil immersif et espaces ouverts. Palette et cartes inchangées. Connexion et questions gardent une largeur de lecture bornée. Tests adaptatifs de 320 à 2560 px.

- v4.0 (18 novembre, fd28793) : formes organiques dans css/cortex-organique.css, paysage découpé et surfaces en pétale. Ancien coffre remplacé par une géode statique générique decouverte-v40.webp ; aucune nouvelle animation, aucune modification du prototype volumétrique. Révélation directe de carte assumée en attendant le travail animation. Cartes et insignes conservés. Prompts et vérifications dans docs/cortex/direction-creative/PUBLICATION-V40.md.

- Recherche du 18 novembre (cced95a) : utilisateur demande une composition unifiée plutôt que des bulles et valide un seul accueil complet avant déclinaison. Aperçu isolé apercu-accueil-scene.html, activation double apercu=1&accueil=scene, données fictives uniquement. Style normal v4.0 conservé, autres écrans non redessinés. Voir docs/cortex/accueil-scene/README.md. Attendre le retour sur cette piste avant extension.

## Retours visuels pendant les questions (v4.1, 27 novembre 2026) — à préserver

Fichier dédié : `css/cortex-v2-retours.css`, chargé en DERNIER dans `index.html` (juste après `css/cortex-v2-global.css`) et listé dans `sw.js`. Ne pas le supprimer ni l'écraser par une règle `!important` plus tardive.

- Choix de QCM : `.opt.good` en vert avec ✓, `.opt.bad` en rouge avec ✕, autres choix estompés après réponse. Cause du bug corrigé : `cortex-v2-global.css` force `background:#fff !important` sur `.opts button`, ce qui effaçait le vert / rouge. Toute nouvelle règle sur les boutons de réponse doit garder ces deux états.
- Champ `#fillin` coloré vert / rouge après correction (via `#app:has(.fb.good)` / `.fb.bad`).
- Points gagnés / perdus (`.floaty.up` / `.floaty.down`, créés par `floatText` dans `js/ui.js`) : pastille blanche, texte vert ou rouge. Éclair d'écran `body.flash-good` / `flash-bad` vert ou rouge.
- Bulle d'explication `.fb` : affichage en flux normal (pas de flex en colonne, sinon « Réponse : » et la réponse se séparent), en-tête « Bien joué ! / Raté » + points, puis `.tr` (traduction), `.xo` (explication de chaque choix, ton choix marqué) et `.xc` (contraste pour les questions à écrire) dans des blocs blancs distincts.
- État « pressé » (`:active`) sur boutons et cartes : léger tassement ; `js/brand.js` ajoute un écouteur `touchstart` vide pour l'activer sur iPhone. Contour `:focus-visible` au clavier.
- Couleurs utilisées (variables du fichier) : vert `--rt-ok` #1f8a4c, rouge `--rt-ko` #c63c3c, fonds #e3f6ea / #fdeaea.

Lors d'une refonte de l'interface, intégrer ces états (bonne / mauvaise réponse, explication, pression au clic) dans le nouveau design plutôt que de les perdre ; si le fichier devient inutile, le retirer seulement après avoir reproduit ces comportements.

## Contenu pédagogique (27 novembre 2026) — à préserver lors de la refonte

- Matière « Commerce » (ex-« UCD 31 Commerce », identifiants `ucd-` conservés) : questions dans `js/banque-commerce-1.js` à `-3.js` (128 questions, 13 notions dont `ucd-marketing`, `ucd-calculs`, `ucd-equipe`). Les anciennes questions `ucd-` de `banque-cours.js` ont été retirées.
- Leçons détaillées dans `js/lecons-commerce.js`, `js/lecons-anglais.js`, `js/lecons-francais.js`, `js/lecons-cours.js`, chargés après `js/lecons.js` (qu'ils remplacent). Format d'une leçon : `i` (idée), `c` (parties du cours : `{t, p:[paragraphes], l:[liste]}`), `e` (exemples), `p` (pièges), `m` (astuce pour retenir), `r` (l'essentiel). Le rendu est dans `lecon()` (`index.html`) et les styles `.lec-cours`, `.lec-part`, `.lec-num`, `.lec-astuce` dans `css/cortex-v2-retours.css`. Toute nouvelle mise en page de la leçon doit afficher ces six champs.
- Questions : champs `xo` (explication de chaque choix, même ordre que `o`) et `xc` (contraste pour les questions à écrire), affichés par `explications(q)`. `tools/verif_qcm.py` vérifie qu'aucune bonne réponse ne se repère à sa longueur ou à sa forme : le lancer après tout ajout de questions.
