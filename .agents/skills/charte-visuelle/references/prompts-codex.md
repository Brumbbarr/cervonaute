# Prompts types pour Codex

Remplacer ce qui est entre crochets. Garder le paragraphe de style commun tel quel : c'est lui qui rend les séries cohérentes.

## Style commun (à coller dans chaque prompt)

> Style Cervonaute : peinture numérique façon diorama 3D, volumes doux, lumière chaude venant d'en haut à gauche, contours nets sans trait noir, couleurs vives mais jamais fluo, ambiance lumineuse (jamais sombre). Vue de trois quarts légèrement plongeante, identique pour toute la série. Aucun texte, aucune lettre, aucun visage humain. Fond 100 % transparent, pas d'ombre portée au sol sauf demande.

## Icône d'interface

> Crée `assets/ui/[nom].png`, 1024×1024, [description de l'objet], qui sert d'icône pour [usage dans l'appli]. L'objet occupe environ 80 % du cadre, centré, lisible même affiché à 48 px. [Style commun]. Ne modifie aucun autre fichier. Donne-moi la liste des fichiers créés.

## Artefact (objet de collection)

> Crée `assets/cartes/v2/[slug].png`, 1024×1024 : [nom de l'objet], [famille : minéral / instrument / vestige / spécimen], [description visuelle courte]. Même angle, même taille apparente et même éclairage que les artefacts déjà présents dans `assets/cartes/v2/` (compare avec [slug existant]). Pas de socle, pas de halo : la rareté est ajoutée par le code. [Style commun].

## Décor d'arène

> Pour l'arène [N] « [nom] » (thème : [mots-clés]), crée trois fichiers dans `assets/arenes/` : `0[N]-[nom]-decor-ordinateur.png` (1920×1080), `0[N]-[nom]-decor-telephone.png` (1080×1920, même scène recadrée en hauteur, pas étirée) et `0[N]-[nom]-ile-transparente.png` (1024×1024, l'île seule sur fond transparent). Les zones du centre et du bas restent calmes : des panneaux d'interface s'y posent. [Style commun, sauf fond transparent pour les deux décors].

## Pièces détachées pour une animation

> Pour animer [objet] ([fichier d'origine]), crée dans `[dossier]` des PNG transparents sur EXACTEMENT le même canevas et à la même position que l'image d'origine : [liste des pièces, une par ligne, avec ce qu'elle contient]. Superposées, [pièces de l'état fermé] doivent redonner l'image d'origine au pixel près. La lueur est en blanc/gris pur (le code la teinte). Même style, même angle, même lumière que l'original. Ne modifie aucun autre fichier. Donne-moi la liste des fichiers créés.

## Après la livraison

1. Regarder chaque image (transparence, cadrage, cohérence avec la série).
2. Convertir en WebP (commande dans SKILL.md) et ajouter les fichiers utilisés à `sw.js`.
3. Montrer le résultat à Tom dans une page de `design/` avant de l'intégrer.
