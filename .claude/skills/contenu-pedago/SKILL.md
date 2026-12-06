---
name: contenu-pedago
description: Format et règles du contenu pédagogique de Cervonaute : questions des fichiers js/banque-*.js (QCM « mc » et questions à écrire « fill »), notions, niveaux de difficulté 1 à 3, explications xo/xc, univers « vie » / « pro », leçons js/lecons-*.js, et vérification obligatoire avec tools/verif_qcm.py. Utiliser dès qu'il faut écrire, corriger, relire, compter ou réorganiser des questions ou des leçons de Cervonaute (anglais, français, commerce), ajouter une notion ou une matière, ou quand un QCM paraît trop facile, même si le fichier n'est pas nommé.
---

# Contenu pédagogique de Cervonaute

Les questions sont le cœur de l'appli : Tom révise vraiment avec. Une question fausse, ambiguë ou dont la réponse se devine à sa forme fait plus de tort qu'une question absente. La progression (points de maîtrise par notion, arènes) se calcule à partir des réponses : un QCM trop facile fausse toute la progression.

## Où vit le contenu

- `js/banque.js` crée `window.BANQUE = [...]` ; chaque autre `js/banque-*.js` fait `window.BANQUE.push(...)`. Un fichier = un thème, environ 40 à 130 questions.
- Matières (`MODS` dans `index.html`) déduites du préfixe de notion : `fr-` Français, `ucd-` Commerce, `eu-` UC A2 Europe, `a3-` UC A3 Interculturel ; sans préfixe = Anglais.
- Leçons : `js/lecons-anglais.js`, `-francais.js`, `-commerce.js`, `-cours.js` (une leçon par notion).
- Nouveau fichier : l'ajouter en balise `<script>` dans `index.html` (avec les autres banques, avant `js/banque-plus.js`) et dans `FILES` de `sw.js`.

## Format d'une question

Une question tient sur une ligne, chaînes entre apostrophes simples (échapper `\'`).

```js
{n:'fr-ces-ses',d:1,t:'mc',q:'___ documents sont à toi ?',o:['Ces','Ses','C\'est','S\'est'],a:0,
 xo:['on montre des documents → ces, démonstratif.','ses = les siens ; ici on demande s\'ils sont à toi.','c\'est = cela est ; il faut un déterminant.','s\'est = verbe pronominal ; impossible devant un nom.'],
 x:'Ces = ces … -là.',tr:null},
{n:'fr-ces-ses',d:2,t:'fill',q:'Complète : "La réunion ___ terminée plus tôt." (se terminer)',a:['s\'est','s’est'],
 xc:'Pourquoi pas « c\'est » ? Le verbe est « se terminer » : elle s\'est terminée.',x:'Se terminer → s\'est.',tr:null}
```

| Champ | Rôle |
|---|---|
| `n` | Identifiant de notion (minuscules, tirets, préfixe de matière). Réutiliser une notion existante plutôt que d'en créer une proche. |
| `d` | Difficulté : 1 reconnaître la règle dans un cas net, 2 l'appliquer avec un piège classique, 3 cas limite ou phrase longue et réaliste. Viser environ 40 % / 40 % / 20 % par notion. |
| `t` | `'mc'` (choix multiple) ou `'fill'` (réponse à écrire). |
| `q` | Énoncé ; `___` marque le trou. Phrase naturelle, contexte de travail ou de vie courante. |
| `o`, `a` (mc) | 4 options ; `a` = index de la bonne. Varier la position de la bonne réponse (pas toujours 0). |
| `a` (fill) | Tableau des réponses acceptées : prévoir les variantes réellement correctes (apostrophe droite `'` et typographique `’`, avec ou sans majuscule si l'appli ne le gère pas). |
| `xo` (mc) | Une explication par option, même ordre que `o` : pourquoi la bonne est juste, pourquoi chaque autre est fausse. |
| `xc` (fill) | « Pourquoi pas … ? » : le contraste avec l'erreur la plus probable. |
| `x` | Règle en une ligne, affichée après la réponse. |
| `tr` | Traduction française de la phrase (questions d'anglais), sinon `null`. |
| `u` | Univers : `'vie'` pour la vie courante ; sinon absent (travail). Les fichiers `*-vie-*.js` le posent tous d'un coup en fin de fichier (`__vieDebut`). |

## Écrire de bonnes questions

- **Distracteurs plausibles** : chaque mauvaise option correspond à une vraie erreur d'apprenant (confusion de temps, homophone, faux ami), pas à une absurdité.
- **Rien ne doit trahir la bonne réponse** : même longueur à peu près pour toutes les options ; pas de « / », de parenthèse ou de « ou » seulement dans la bonne ; pas de précision en plus seulement dans la bonne. C'est ce que contrôle `verif_qcm.py`.
- **Une seule bonne réponse défendable**. Si deux options passent selon le contexte, réécrire l'énoncé pour lever l'ambiguïté.
- Explications courtes, sur le ton d'un prof bienveillant, en français même pour l'anglais.
- Textes de l'interface sans « (s) » : accorder selon le nombre.

## Leçons

Une leçon par notion, avec six champs : `i` (idée en une phrase), `c` (parties du cours : `{t, p:[paragraphes], l:[liste]}`), `e` (exemples), `p` (pièges), `m` (astuce pour retenir), `r` (l'essentiel). Toute question d'une notion doit pouvoir se résoudre avec sa leçon.

## Vérifier avant de rendre la main

1. Syntaxe, depuis la racine du projet : `node -e "global.window={BANQUE:[]};require('./js/banque.js');require('./js/[fichier].js');console.log(window.BANQUE.length)"` doit afficher un nombre, sans erreur. Si `node` n'est pas trouvé, utiliser `"C:\Program Files\nodejs\node.exe"`.
2. Indices : `py -I tools/verif_qcm.py` doit finir sur « 0 avec un indice » ; `--detail` liste les QCM à corriger. Le pourcentage « la bonne réponse est la plus longue » doit rester sous 25 %.
3. Relire un échantillon dans l'appli (aperçu local) : affichage de l'énoncé, des explications et de la traduction.
4. Donner à Tom le nombre de questions ajoutées par notion et par niveau.
