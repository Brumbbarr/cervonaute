@AGENTS.md

## Spécifique à Claude Code

- Les consignes communes (projet, structure, règles) sont dans AGENTS.md, importé ci-dessus : c'est la seule source à tenir à jour, pour que Codex et Claude suivent les mêmes règles.
- Skills du projet dans `.claude/skills/` : `charte-visuelle` et `contenu-pedago` (mêmes fichiers que `.agents/skills/` pour Codex), plus les skills d'animation (`gsap-web`, `motion-design`…), `frontend-design`, `webapp-testing` et `supabase-postgres-best-practices`.
- Codex sert à produire les images : Claude conçoit et écrit le prompt (skill `charte-visuelle`), Codex dessine et enregistre les fichiers dans le dépôt. Dans l'appli Codex, utiliser la conversation « Illustrer les 9 arènes » ; ne jamais écrire dans une autre conversation.
- Aperçu local : `py -I -m http.server 8765 --bind 127.0.0.1` depuis la racine, puis http://127.0.0.1:8765/.
- Python : toujours `py -I` (le dossier contient des fichiers d'autres agents). Exception : les scripts Playwright (skill `webapp-testing`) se lancent avec `py` sans `-I`, depuis un dossier hors du projet, car Playwright est installé dans le dossier utilisateur de Python.
- Node.js est installé (`C:\Program Files\nodejs\node.exe`) pour les vérifications de syntaxe et les outils `tools/*.cjs`.
- Commits : message en français, terminé par la ligne Co-Authored-By demandée par l'environnement.
