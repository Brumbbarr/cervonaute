// Cervonaute — artefacts du Cortex : bonus unique de chaque objet et niveaux.
// Affichage seulement pour l'instant : les effets en session seront branchés après validation des statistiques.
// Chaque bonus a une valeur principale {n} (et parfois une seconde {p}) qui progresse à CHAQUE niveau.
// {s} s'accorde avec {n} (pluriel), {x} donne « x » si n>1 (ex. « fois »), pour éviter les « (s) ».
(function(){
'use strict';
window.CV_FAMILLES={
 mineraux:{nom:'Minéraux',pouvoir:'Défense',ic:'💎',desc:'Protège tes vies, ton combo ou tes points.'},
 instruments:{nom:'Instruments',pouvoir:'Aide',ic:'🧭',desc:'Élimine des mauvaises réponses ou donne du temps.'},
 vestiges:{nom:'Vestiges',pouvoir:'Seconde chance',ic:'🗝️',desc:'Permet de réessayer une question ratée.'},
 specimens:{nom:'Spécimens',pouvoir:'Butin',ic:'🌱',desc:'Améliore tes chances de coffre et de rareté.'}};
window.CV_BONUS={
 // Minéraux : défense
 'fer-de-faille':{t:'Bouclier : {n} erreur{s} pardonnée{s} par combat de boss, sans perdre de vie, et +{p} % de points sur la question suivante.',v:[1,1,2,2,3],p:[0,5,5,10,10]},
 'quartz-sourd':{t:'Bouclier QCM : {n} erreur{s} en QCM ne casse{nt} pas ton combo pendant une session.',v:[1,2,3,4,5]},
 'verre-de-faille':{t:'Bouclier traduction : {n} erreur{s} en traduction ne casse{nt} pas ton combo pendant une session.',v:[1,2,3,4,5]},
 'vesperite':{t:'Double bouclier : {n} erreurs pardonnées par combat de boss.',v:[2,3,4,5,6]},
 'coeur-de-braise':{t:'Bouclier ardent : {n} erreurs pardonnées par boss, ta vie et ton combo sont conservés.',v:[2,3,4,5,6]},
 'nacre-de-nuit':{t:'Annulation : {n} perte{s} de points annulée{s} par session, et les autres pertes réduites de {p} %.',v:[1,1,2,2,3],p:[10,20,20,30,40]},
 // Instruments : aide
 'compas-decentre':{t:'Retire une mauvaise réponse dans un QCM, {n} fois par session.',v:[1,2,3,4,5]},
 'pince-d-equilibre':{t:'Retire une mauvaise réponse dans un QCM, {n} fois par session.',v:[2,3,4,5,6]},
 'diapason-muet':{t:'+{n} secondes par question pendant les boss.',v:[5,6,8,10,12]},
 'lentille-des-echos':{t:'Indice : révèle la première lettre de la réponse écrite, {n} fois par session.',v:[1,2,3,4,5]},
 'aiguille-de-derive':{t:'Retire DEUX mauvaises réponses dans un QCM, {n} fois par session.',v:[1,2,3,4,5]},
 'astrolabe-des-marees':{t:'Retire deux mauvaises réponses {n} fois par session, et ajoute +{p} % de temps en boss.',v:[2,3,3,4,5],p:[50,60,80,90,100]},
 // Vestiges : seconde chance
 'sceau-fendu':{t:'Seconde chance : réessaie {n} question{s} ratée{s} par session ({p} % des points si tu trouves).',v:[1,1,2,2,3],p:[50,55,55,60,60]},
 'jeton-sans-face':{t:'Seconde chance en traduction : {n} essai{s} supplémentaire{s} par session ({p} % des points si tu trouves).',v:[1,2,2,3,3],p:[50,50,55,55,60]},
 'disque-des-passages':{t:'Seconde chance : réessaie {n} questions ratées par session ({p} % des points si tu trouves).',v:[2,2,3,3,4],p:[50,55,55,60,65]},
 'cle-bifide':{t:'Seconde chance renforcée : {n} essais par session ({p} % des points si tu trouves).',v:[2,3,3,4,4],p:[65,65,70,70,75]},
 'cle-des-seuils':{t:'Seconde chance : {n} essais par session, valable aussi contre les boss ({p} % des points si tu trouves).',v:[3,3,4,5,6],p:[60,65,65,70,75]},
 'sceau-du-neant':{t:'Seconde chance : {n} essais par session ({p} % des points si tu trouves) ; une erreur contre un boss ne coûte jamais de vie.',v:[3,4,5,6,8],p:[60,65,70,75,80]},
 // Spécimens : butin
 'coquille-inverse':{t:'+{n} % de chance de gagner un coffre en fin de session.',v:[3,4,5,6,8]},
 'graine-de-brume':{t:'+{n} % de chance de gagner un coffre en fin de session.',v:[5,6,8,10,12]},
 'spore-de-verre':{t:'+{n} % de chance que le coffre soit d\'une rareté supérieure.',v:[5,6,8,10,12]},
 'graine-d-orage':{t:'Orage : chaque combo de 5 ajoute +{n} % de chance de coffre.',v:[2,3,4,5,6]},
 'cocon-d-aurore':{t:'+{n} % de chance de coffre, et les doublons gagnés comptent double.',v:[10,12,15,18,20]},
 'fleur-de-veille':{t:'+{n} % de rareté supérieure, et un coffre garanti chaque jour.',v:[10,12,15,18,22]}};
window.CV_PALIERS={commune:[3,6,10,16],peu_commune:[3,5,8,12],rare:[2,4,7,10],epique:[2,4,6,9],legendaire:[2,3,5,7],mythique:[2,3,4,6]};
window.CV_RARETES={commune:['Commune',1,'#b8bcc6'],peu_commune:['Peu commune',2,'#5fd38a'],rare:['Rare',3,'#5b9cff'],epique:['Épique',4,'#c07bff'],legendaire:['Légendaire',5,'#ffcf5a'],mythique:['Mythique',6,'#ff8fd8']};
window.cvNiveau=(rarete,exemplaires)=>{const p=CV_PALIERS[rarete]||[3,6,10,16];return 1+p.filter(x=>exemplaires>=x).length};
window.cvBonusTexte=(slug,niv)=>{const b=CV_BONUS[slug];if(!b)return '';const k=Math.max(0,Math.min(4,niv-1)),n=b.v[k],p=b.p?b.p[k]:0;
 let t=b.t.replace(/\{n\}/g,n).replace(/\{p\}/g,p).replace(/\{s\}/g,n>1?'s':'').replace(/\{nt\}/g,n>1?'nt':'');
 if(b.p&&!p)t=t.replace(/,? et \+0 % de points sur la question suivante/,'');
 return t};
})();
