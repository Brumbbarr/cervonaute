---
name: charte-visuelle
description: Charte visuelle de Cervonaute (style peint « diorama 3D », palette par arène, formats d'image, conversion WebP) et prompts types pour faire dessiner Codex. Utiliser dès qu'il faut créer, demander, retoucher ou intégrer une image ou une illustration pour Cervonaute (arène, décor, coffre, icône, boss, artefact, succès, pièces détachées à animer), écrire un prompt d'image pour Codex/ChatGPT, ou choisir couleurs, polices et cadres d'un nouvel écran, même si le mot « charte » n'est pas prononcé.
---

# Charte visuelle de Cervonaute

Cervonaute ressemble à un jeu mobile premium (l'esprit Clash Royale, sans en copier aucun élément) : des scènes peintes, lumineuses et lisibles, au service d'une appli de révision. Tom a rejeté à plusieurs reprises les designs chargés : quand on hésite, enlever plutôt qu'ajouter.

## Style des illustrations

- **Rendu** : peinture numérique façon diorama 3D, volumes doux, lumière chaude venant d'en haut à gauche, contours nets sans trait noir, saturation vive mais jamais fluo.
- **Angle** : vue de trois quarts légèrement plongeante, la même pour tous les objets d'une série (coffres, artefacts, îles). Une série incohérente se voit tout de suite côte à côte.
- **Jamais sombre** : les 9 arènes montent de la terre vers le ciel (Clairière, Village des Moulins, Gorges, Bastion, Temple de Cristal, Îles flottantes, Citadelle d'Aurore, Observatoire, Sanctuaire cosmique). Même le cosmos reste lumineux.
- **Pas de visage humain** pour les boss : ce sont des blasons et emblèmes (choix de Tom).
- **Pas de texte** dans les images : le texte est ajouté en HTML (traduisible, net à toutes les tailles).
- **Fonds de cartes simples** ; pas de cadres « MMORPG » surchargés, pas de rayures sur les panneaux, pas de motifs répétés en fond.

## Base de design (source unique)

- **`css/cv-tokens.css`** contient toutes les valeurs de l'interface actuelle (relevé de la v5.9) : polices, or, contour, panneaux, gemmes, vert d'action, carte de question, réponses, raretés, rayons, ombres, durées, et les couleurs des 9 arènes (`data-cv-arene="1…9"`). Rien n'est figé : pour changer de style, on change ces valeurs, pas les noms. Ne jamais coder une couleur en dur dans un nouveau fichier : utiliser `var(--cv-…)`.
- **`design/charte.html`** affiche toute la base (couleurs, typographie, boutons, question, raretés, arènes, icônes) à partir des jetons. La regarder avant de concevoir quoi que ce soit, et la mettre à jour quand un jeton est ajouté.
- En résumé : panneaux émaillés à la couleur de l'arène, cadres et titres dorés (`Lilita One`), liseré brun sombre, gemmes bleu glacier aux angles, boutons en relief (or pour l'action principale, vert pour combattre/valider), texte `Nunito` gras, légendes violet doux. Pendant une question : carte crème et réponses lavande.
- Les documents de novembre (fond bleu-pétrole, carte ivoire, Cortex « labo du professeur B ») décrivent une direction abandonnée : ne pas s'en inspirer.
- État : `css/cv.css` n'utilise pas encore ces jetons (il a ses propres valeurs, identiques). La bascule se fera sur la page de test après accord de Tom.

## Style des images actuel

- Esprit jeu mobile premium, lumineux : icônes peintes en relief (coffre, flamme, gemme, parchemin, cible) avec or, émail et reflets francs ; îles d'arène en diorama flottant ; ciel nuageux en fond.
- Couleurs saturées et chaudes, lumière de jour, contours nets sans trait noir.
- Un objet doit se lire à 48 px sur un panneau bleu ou violet : silhouette claire, contraste fort avec le panneau.

## Formats et fichiers

| Usage | Source (PNG) | Taille | Copie web |
|---|---|---|---|
| Décor d'arène | `assets/arenes/0N-nom-decor-ordinateur.png` / `-telephone.png` | 1920×1080 / 1080×1920 | `assets/arenes/web/0N-nom-pc.webp` / `-tel.webp` |
| Île d'arène | `assets/arenes/0N-nom-ile-transparente.png` | 1024 carré, fond transparent | `…-ile.webp` |
| Icônes, coffres | `assets/ui/*.png` | 1024 carré, transparent | `assets/ui/web/*.webp` |
| Boss, succès | `assets/ui/boss/`, `assets/ui/succes/` | 1024 carré, transparent | sous-dossier `web/` |
| Artefacts | `assets/cartes/v2/*.png` | 1024 carré, transparent | `assets/cartes/v2/web/*.webp` |
| Pièces à animer | `assets/ui/coffres/*.png` | même canevas que l'objet entier | à convertir de la même façon |

- Noms en minuscules, sans accent, mots séparés par des tirets.
- Le site charge seulement les `.webp`. Conversion (qualité 85, transparence conservée) :
  `py -I -c "from PIL import Image;import sys;[Image.open(f).save(f.rsplit('/',1)[0]+'/web/'+f.rsplit('/',1)[1][:-4]+'.webp','WEBP',quality=85,method=6) for f in sys.argv[1:]]" assets/ui/x.png`
- Tout nouveau `.webp` affiché par l'appli doit être ajouté à `FILES` dans `sw.js`.
- Vérifier la transparence et le cadrage dans le navigateur (aperçu local), pas seulement dans la visionneuse.

## Objets destinés à s'animer

Une image entière ne peut que trembler ou briller. Si l'objet doit bouger (coffre qui s'ouvre, boss qui réagit), le demander d'emblée en **pièces séparées sur le même canevas** : base, partie mobile (dans chaque position utile), intérieur, lueur en blanc pur (teintée par le code), éléments qui volent (éclats, pièces). Les pièces superposées doivent redonner l'objet entier au pixel près. Le détail est dans AGENTS.md (« concevoir pour l'animation dès le départ »).

## Faire dessiner Codex

Claude conçoit, Codex dessine et écrit les fichiers dans le dépôt. Un bon prompt donne : le but dans l'appli, le style commun, la liste exacte des fichiers (chemin, taille, transparence), ce qu'il ne faut pas faire, et demande la liste des fichiers créés à la fin. Envoyer un seul message par demande, dans la conversation Codex « Illustrer les 9 arènes ».

Prompts types : voir `references/prompts-codex.md` (icône, artefact, décor d'arène, pièces détachées).
