// Cervonaute — artefacts du Cortex : bonus unique de chaque objet et niveaux.
// Affichage seulement pour l'instant : les effets en session seront branchés après validation des statistiques.
(function(){
'use strict';
// Familles : chaque famille a un type de pouvoir, chaque objet sa variante.
window.CV_FAMILLES={
 mineraux:{nom:'Minéraux',pouvoir:'Défense',ic:'💎',desc:'Protège tes vies, ton combo ou tes points.'},
 instruments:{nom:'Instruments',pouvoir:'Aide',ic:'🧭',desc:'Élimine des mauvaises réponses ou donne du temps.'},
 vestiges:{nom:'Vestiges',pouvoir:'Seconde chance',ic:'🗝️',desc:'Permet de réessayer une question ratée.'},
 specimens:{nom:'Spécimens',pouvoir:'Butin',ic:'🌱',desc:'Améliore tes chances de coffre et de rareté.'}};
// Bonus unique : texte avec {n} remplacé par la valeur du niveau (index 0 = niveau 1).
window.CV_BONUS={
 'fer-de-faille':{t:'Bouclier : {n} erreur(s) pardonnée(s) par combat de boss, sans perdre de vie.',v:[1,1,1,2,2]},
 'quartz-sourd':{t:'Bouclier QCM : {n} erreur(s) en QCM ne cassent pas ton combo, par session.',v:[1,1,2,2,3]},
 'verre-de-faille':{t:'Bouclier traduction : {n} erreur(s) en traduction ne cassent pas ton combo, par session.',v:[1,2,2,3,3]},
 'vesperite':{t:'Double bouclier : {n} erreurs pardonnées par combat de boss.',v:[2,2,3,3,4]},
 'coeur-de-braise':{t:'Bouclier ardent : {n} erreurs pardonnées par boss, vie ET combo conservés.',v:[2,3,3,4,5]},
 'nacre-de-nuit':{t:'Annulation : {n} perte(s) de points annulée(s) par session.',v:[1,1,1,2,2]},
 'compas-decentre':{t:'Retire une mauvaise réponse dans un QCM, {n} fois par session.',v:[1,1,2,2,3]},
 'pince-d-equilibre':{t:'Retire une mauvaise réponse dans un QCM, {n} fois par session.',v:[2,2,3,3,4]},
 'diapason-muet':{t:'+{n} secondes par question pendant les boss.',v:[5,6,8,10,12]},
 'lentille-des-echos':{t:'Indice : révèle la première lettre de la réponse écrite, {n} fois par session.',v:[1,2,2,3,4]},
 'aiguille-de-derive':{t:'Retire DEUX mauvaises réponses dans un QCM, {n} fois par session.',v:[1,2,2,3,3]},
 'astrolabe-des-marees':{t:'Retire deux mauvaises réponses {n} fois par session, et double le temps en boss.',v:[2,2,3,4,5]},
 'sceau-fendu':{t:'Seconde chance : réessaie {n} question(s) ratée(s) par session (50 % des points si juste).',v:[1,1,1,2,2]},
 'jeton-sans-face':{t:'Seconde chance en traduction : {n} essai(s) supplémentaire(s) par session.',v:[1,2,2,3,3]},
 'disque-des-passages':{t:'Seconde chance : réessaie {n} questions ratées par session.',v:[2,2,3,3,4]},
 'cle-bifide':{t:'Seconde chance renforcée : {n} essais, 75 % des points si juste.',v:[2,2,3,3,4]},
 'cle-des-seuils':{t:'Seconde chance : {n} essais par session, valable aussi contre les boss.',v:[3,3,4,5,6]},
 'sceau-du-neant':{t:'Seconde chance : {n} essais par session ; une erreur contre un boss ne coûte jamais de vie.',v:[3,4,5,6,8]},
 'coquille-inverse':{t:'+{n} % de chance de gagner un coffre en fin de session.',v:[3,4,5,6,8]},
 'graine-de-brume':{t:'+{n} % de chance de gagner un coffre en fin de session.',v:[5,6,8,10,12]},
 'spore-de-verre':{t:'+{n} % de chance que le coffre soit d\'une rareté supérieure.',v:[5,6,8,10,12]},
 'graine-d-orage':{t:'Orage : chaque combo de 5 ajoute +{n} % de chance de coffre.',v:[2,3,3,4,5]},
 'cocon-d-aurore':{t:'+{n} % de chance de coffre, et les fragments gagnés comptent double.',v:[10,12,15,18,20]},
 'fleur-de-veille':{t:'+{n} % de rareté supérieure, et un coffre garanti chaque jour.',v:[10,12,15,18,22]}};
// Niveaux : nombre total d'exemplaires nécessaires pour atteindre les niveaux 2 à 5, selon la rareté.
window.CV_PALIERS={commune:[3,6,10,16],peu_commune:[3,5,8,12],rare:[2,4,7,10],epique:[2,4,6,9],legendaire:[2,3,5,7],mythique:[2,3,4,6]};
window.CV_RARETES={commune:['Commune',1,'#b8bcc6'],peu_commune:['Peu commune',2,'#5fd38a'],rare:['Rare',3,'#5b9cff'],epique:['Épique',4,'#c07bff'],legendaire:['Légendaire',5,'#ffcf5a'],mythique:['Mythique',6,'#ff8fd8']};
window.cvNiveau=(rarete,exemplaires)=>{const p=CV_PALIERS[rarete]||[3,6,10,16];return 1+p.filter(x=>exemplaires>=x).length};
window.cvBonusTexte=(slug,niv)=>{const b=CV_BONUS[slug];if(!b)return '';return b.t.replace('{n}',b.v[Math.max(0,Math.min(4,niv-1))])};
})();
