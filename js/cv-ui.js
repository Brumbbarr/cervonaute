// Cervonaute — interface « jeu premium » (maquettes dans design/).
// Écrans : accueil, parcours, matière, intro de boss, question, résultats, leçons, progrès, profil.
// Restent dans l'ancienne interface : connexion et collection de cartes.
// Progression (validée le 4 décembre 2026) : les ÉTOILES des notions débloquent le BOSS D'ARÈNE,
// et c'est en battant ce boss qu'on passe à l'arène suivante. Une arène gagnée reste acquise.
(function(){
'use strict';
// ---------------------------------------------------------------- arènes
const NOMS=[['Clairière des Premiers Pas','Apprenti','01-clairiere'],['Village des Moulins','Éclaireur','02-village'],['Gorges du Torrent','Aventurier','03-gorges'],['Bastion des Sommets','Gardien','04-bastion'],['Temple de Cristal','Érudit','05-temple'],['Îles Flottantes','Voyageur céleste','06-iles'],['Citadelle d\'Aurore','Maître','07-citadelle'],['Observatoire Céleste','Astronome','08-observatoire'],['Sanctuaire Cosmique','Cervonaute','09-sanctuaire']];
// Étoiles nécessaires pour débloquer le boss de l'arène k (qui ouvre l'arène k+1)
// Points de maîtrise : chaque notion vaut de 0 à 720 (= points gagnés/perdus aux questions). Arène selon le total.
const SEUILS=[0,2150,4700,7550,10800,14050,17300,20500,23750];
const ELITE=[[26650,'Élite I'],[29500,'Élite II'],[32400,'Élite III'],[35300,'Légende du Cortex']];
const MARGE=900,MAXN=720;
const GARDIENS=['Le Gardien de la Clairière','Le Gardien du Village','Le Gardien des Gorges','Le Gardien du Bastion','Le Gardien du Temple','Le Gardien des Îles','Le Gardien de la Citadelle',"Le Gardien de l'Observatoire"];
// Couleurs des panneaux par arène (le cadre doré reste le même)
const THEMES=[['#5e6737','#474d29','#2d311a'],['#9a5a2a','#6e3e1c','#432410'],['#1f7f86','#155c63','#0c3a40'],['#3d6fa8','#2b4f7c','#1a3150'],['#4b3a8f','#33275f','#221a44'],['#2f86c4','#1f5f93','#123d63'],['#b0586e','#7e3a4e','#4e2232'],['#3a3d9a','#262873','#161848'],['#5a2a8a','#3b1a62','#220d3d']];
const pre=window.ARENES||[];pre.forEach((a,i)=>{if(NOMS[i]){a.nom=NOMS[i][0];a.rang=NOMS[i][1];a.img=NOMS[i][2];a.th=THEMES[i]}});
const legacyArene=window.arene;
const IMG='assets/arenes/web/',UI='assets/ui/web/';
const ile=a=>IMG+a.img+'-ile.webp',pc=a=>IMG+a.img+'-pc.webp',tel=a=>IMG+a.img+'-tel.webp';
const ic=(n,c='ico',st='')=>`<img class="${c}" src="${UI}${n}.webp" alt=""${st?` style="${st}"`:''}>`;
const STAR='<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/>';
const star=c=>`<svg class="s${c}" viewBox="0 0 24 24">${STAR}</svg>`;
const bigStar=(cls='ico')=>`<svg class="${cls} gstar" viewBox="0 0 24 24"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c4"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#e08a12"/></linearGradient></defs><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="url(#gs)" stroke="#7a4a10" stroke-width="1"/></svg>`;
const portrait=(b,c)=>`<img class="${c} bp" src="${UI}boss/${b.id}.webp" alt="" onerror="this.onerror=null;this.src='${UI}boss.webp'">`;
const etoiles=n=>[0,1,2].map(k=>star(k<n?(n===3?3:2):0)).join('');
const e=s=>esc(s==null?'':s);
const fmt=n=>Number(n).toLocaleString('fr-FR');
const abs=u=>new URL(u,location.href).href;
const mobile=()=>matchMedia('(max-width:760px)').matches;

// ---------------------------------------------------------------- types de questions
let pref={type:'all'};try{Object.assign(pref,JSON.parse(localStorage.getItem('cv-pref')||'{}'))}catch(_){}
const savePref=()=>{if(!window.CORTEX_APERCU)try{localStorage.setItem('cv-pref',JSON.stringify(pref))}catch(_){}};
const typeQ=q=>q.t==='mc'?'qcm':/^\s*Traduis/i.test(q.q)?'trad':'trous';
const TN={qcm:'QCM',trous:'Textes à trous',trad:'Traduction'};
window.cvPoids=q=>pref.type==='all'?1:(typeQ(q)===pref.type?8:.4);
function typesDispo(ids){const s=new Set();BANQUE.forEach(q=>{if(ids.includes(q.n))s.add(typeQ(q))});return ['qcm','trous','trad'].filter(t=>s.has(t))}

// ---------------------------------------------------------------- boss
// Final = toute la matière ; chapitre = un groupe de notions ; arène = toutes les matières.
const CHAP={
 en:[['bases','Les bases',['be-have','pronoms','pluriels','there-is','questions-neg','prepositions','nombres-dates','ordre-mots']],['a2','Niveau A2',['preterit-continu','irreguliers','comparatifs','quantite','modaux-1','gerondif-infinitif','adj-adv']],['b1','Niveau B1',['pp-continu','conditionnels','passif','relatives','modaux-2','phrasal-verbs','used-to','connecteurs']],['b2','Niveau B2',['cond-3','discours-indirect','modaux-passe','wish','causatif','inversion','collocations']],['present','Les présents',['present-simple-continu','3e-personne-does','verbes-etat']],['passe','Le passé',['preterit','present-perfect','plu-perfect']],['petitsmots','Les petits mots',['articles','some-any-no','demonstratifs']],['futur','Le futur',['futur']],['pro','Anglais professionnel',['lx-produit','lx-arguments','lx-client']]],
 fr:[['homophones','Les homophones',['fr-a-a','fr-et-est','fr-son-sont','fr-ces-ses','fr-e-er']],['accords','Les accords',['fr-pp-accord','fr-accord-verbe']],['ecrit','Conjugaison et écrit pro',['fr-futur-cond','fr-mail-pro']]],
 ucd:[['strat','Stratégie et marketing',['ucd-strategie','ucd-marketing','ucd-analyse','ucd-audit']],['pilotage','Pilotage commercial',['ucd-objectifs','ucd-kpi','ucd-calculs','ucd-amelioration']],['clients','Clients, vente et droit',['ucd-clients','ucd-relation','ucd-droit']],['equipe','Management d\'équipe',['ucd-management','ucd-equipe']]]};
const FINALS={en:['Le Gardien des Temps','🕰️','#8fd8ff'],fr:['Le Correcteur impitoyable','🖋️','#ff8a8a'],ucd:['Le Directeur commercial','🕴️','#8ff0e0'],eu:['Le Gardien de Bruxelles','🏛️','#a9c4ff'],a3:['Le Diplomate','🎩','#e3a6ff']};
function construireBoss(){const L=[];
 Object.keys(MODS).forEach(m=>{const f=FINALS[m]||['Boss final','👑','#ffd23f'];L.push({id:'final-'+m,mod:m,kind:'final',nom:f[0],sub:'Évaluation de toute la matière '+MODS[m].nom,notions:null,n:20,lives:3,time:30,dmin:2});
  window.BOSS_LOOK['final-'+m]={emoji:f[1],col:f[2],line:'« Toute la matière y passe. Prouve que tu la maîtrises. »'};
  (CHAP[m]||[]).forEach(([k,nom,ns])=>{const ok=ns.filter(id=>NOTIONS_NOMS[id]);if(!ok.length)return;L.push({id:'chap-'+m+'-'+k,mod:m,kind:'chap',nom:'Boss : '+nom,sub:ok.map(id=>court(id)).join(', '),notions:ok,n:12,lives:3,time:35,dmin:1});
   window.BOSS_LOOK['chap-'+m+'-'+k]={emoji:'⚔️',col:'#ffb35a',line:'« '+nom+' : montre-moi ce que tu as retenu. »'}})});
 for(let k=0;k<8;k++){L.push({id:'arene-'+(k+1),mod:'tout',kind:'arene',arene:k,nom:GARDIENS[k],sub:'Toutes les matières mélangées · ouvre '+NOMS[k+1][0],notions:null,n:20,lives:3,time:30,dmin:Math.min(3,1+Math.floor(k/3))});
  window.BOSS_LOOK['arene-'+(k+1)]={emoji:'🐲',col:'#ffd23f',line:'« Pour atteindre '+NOMS[k+1][0]+', il faudra me vaincre. »'}}
 BOSSES.length=0;L.forEach(b=>BOSSES.push(b))}

// ---------------------------------------------------------------- progression
const JOUR=864e5;
let derniers=null,derniersN=-1;
function dernierJour(all){if(derniersN===all.length&&derniers)return derniers;derniers={};all.forEach(x=>{if(!derniers[x.notion]||x.date>derniers[x.notion])derniers[x.notion]=x.date});derniersN=all.length;return derniers}
// points de maîtrise d'une notion : R - 100, borné à 0..720, moins l'oubli (au-delà de 14 jours sans pratique)
function ptsNotion(id,st,all){const s=st[id];if(!s||!s.n)return 0;let p=Math.max(0,Math.min(MAXN,Math.round(s.R-100)));
 const d=dernierJour(all||allAnswers())[id];if(d){const j=Math.floor((Date.now()-new Date(d))/JOUR);if(j>14)p=Math.max(0,p-Math.round((j-14)*6))}return p}
function nbEtoiles(s,id){if(!s||!s.n)return 0;const p=id?ptsNotion(id,elo(allAnswers()),null):Math.max(0,Math.min(MAXN,s.R-100));return p>=650?3:p>=470?2:p>=250?1:0}
const victoires=id=>(sessions||[]).some(s=>s.boss===id&&s.victoire);
const totalPts=(st,all)=>Object.keys(NOTIONS_NOMS).reduce((x,id)=>x+ptsNotion(id,st,all),0);
const totalEtoiles=st=>Object.keys(NOTIONS_NOMS).reduce((x,id)=>x+nbEtoiles(st[id]),0);
const maxEtoiles=()=>3*Object.keys(NOTIONS_NOMS).length;
const maxPts=()=>MAXN*Object.keys(NOTIONS_NOMS).length;
// arène avec marge : on monte dès le palier, on ne redescend qu'à MARGE points sous le palier de son arène
function indexArene(total){if(total==null){const all=allAnswers();total=totalPts(elo(all),all)}
 let cible=0;SEUILS.forEach((t,k)=>{if(total>=t)cible=k});
 let cur=cible;try{const v=localStorage.getItem('cv-arene');if(v!=null){const c=+v||0;cur=cible>c?cible:(total<SEUILS[c]-MARGE?cible:c)}if(ready&&!window.CORTEX_APERCU)localStorage.setItem('cv-arene',String(cur))}catch(_){}
 return cur}
window.arene=()=>pre[indexArene()]||pre[0];
function rangElite(total){let r=null;ELITE.forEach(([t,n])=>{if(total>=t)r=n});return r}
function etat(){const all=allAnswers(),st=elo(all),et=totalPts(st,all),i=indexArene(et),a=pre[i],nx=pre[i+1];
 const elite=i===8?rangElite(et):null,nxE=i===8?ELITE.find(([t])=>et<t):null;
 const seuil=nx?SEUILS[i+1]:(nxE?nxE[0]:maxPts()),bas=nx?SEUILS[i]:(elite?ELITE.find(([,n])=>n===elite)[0]:SEUILS[8]);
 const pct=Math.max(2,Math.min(100,100*(et-bas)/Math.max(1,seuil-bas))),danger=et<SEUILS[i];
 return {all,st,i,a,nx,et,seuil,bossOk:!!nx,pct,danger,elite,nxE,pts:globalMmr(st)}}

// ---------------------------------------------------------------- utilitaires
let typeMap=null;
function typeDe(rep){if(!typeMap){typeMap=new Map();BANQUE.forEach(q=>typeMap.set(qkey(q).slice(0,240),typeQ(q)))}return typeMap.get(rep.question)||null}
function parType(answers){const r={qcm:[0,0],trous:[0,0],trad:[0,0]};answers.forEach(x=>{const t=typeDe(x);if(t){r[t][1]++;if(x.correct)r[t][0]++}});return r}
const pc100=([ok,n])=>n?Math.round(100*ok/n):null;
const joursAvant=k=>{const d=new Date();d.setDate(d.getDate()-k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function reussite(all,jours){const lim=joursAvant(jours-1);const xs=all.filter(x=>x.date>=lim);return xs.length?Math.round(100*xs.filter(x=>x.correct).length/xs.length):null}
const court=id=>{const t=String(NOTIONS_NOMS[id]||id).replace(/\s*\(.*\)$/,'');return t.replace(/^Anglais pro\s*:\s*/,'Pro : ')};
const notionsDe=mod=>Object.keys(NOTIONS_NOMS).filter(id=>MODS[mod].test(id));
function themer(a){const t=(a&&a.th)||THEMES[4];const b=document.body.style;b.setProperty('--p1',t[0]);b.setProperty('--p2',t[1]);b.setProperty('--p3',t[2])}

// ---------------------------------------------------------------- morceaux communs
function fond(a,cls='soft'){return `<div class="cv-bg ${cls}" style="--pc:url('${abs(pc(a))}');--tel:url('${abs(tel(a))}')"></div><div class="cv-vign"></div>`}
function nav(on){const it=[['jouer','quete-session','Matières'],['salle','quete-lecon','Leçons'],['lobby','carte-parcours','Accueil'],['progres','quete-cible','Progrès'],['profil','','Profil']];
 return `<nav class="nav fr" aria-label="Navigation"><div class="in">${it.map(([k,i,l])=>`<button data-act="${k}" class="${k==='lobby'?'home ':''}${on===k||(on==='lecon'&&k==='salle')?'on':''}">${i?ic(i):`<span class="avn">${e((prenom()||'?')[0].toUpperCase())}</span>`}${l}</button>`).join('')}</div></nav>`}
const pillEtoiles=(et)=>`<div class="fr" title="Points de maîtrise"><div class="in">${ic('succes/maitre')}${fmt(et)}</div></div>`;
function pill(icon,txt,act){return `<${act?'button':'div'} class="fr"${act?` data-act="${act}"`:''}><div class="in">${ic(icon)}${txt}</div></${act?'button':'div'}>`}
function notice(){return window.CORTEX_APERCU?'<p class="notice">Aperçu · données fictives</p>':(saveErr?`<p class="notice">${e(saveErr)}</p>`:'')}
const retour=(act,txt)=>`<button class="fr back" data-act="${act}"><div class="in">‹ ${txt}</div></button>`;

// ================================================================ ACCUEIL
function accueil(){const E=etat(),{a,i,nx,et,seuil,bossOk,pct,all}=E,s=stats(),q=questDuJour(),qn=NOTIONS_NOMS[q.id]||q.id;
 const today=todayAnswers().length,lu=LUS.includes(q.id)&&!!LECONS[q.id],qOk=q.done>=q.goal,qClaim=qOk&&!q.claimed;
 const palier=serieDispo(),prochain=PALIERS.find(p=>p>s.serie),fin=BOSSES.find(b=>b.id==='final-'+MOD),r7=reussite(all,7);
 const ba=nx?BOSSES.find(b=>b.id==='arene-'+(i+1)):null;
 return `${fond(a,'')}<div class="cv-home">${notice()}
 <div class="top"><div class="fr me"><div class="in"><div class="av"><div>${e((prenom()||'?')[0].toUpperCase())}</div></div><div><b>${e(prenom())}</b><span>${ic('flamme','ico','width:20px;height:20px')}${s.serie} jour${s.serie>1?'s':''} de série</span></div></div></div>
 <div class="res">${pillEtoiles(et)}${pill('carte-parcours','Parcours','parcours')}</div></div>
 <div class="ban"><div class="rib"><span class="tail l"></span><span class="tail r"></span>
  <div class="fr gem"><div class="in"><small>Arène ${i+1} · ${e(a.nom)}</small><div class="rank metal">${e(E.elite||a.rang)}</div></div></div>
  <div class="emb"><div>${i+1}</div></div></div>
  <div class="xp"><div class="tr"><i style="width:${pct}%"></i><span>${fmt(et)} / ${fmt(seuil)}</span></div></div>
  <div class="next ${E.danger?'danger':''}">${E.danger?'⚠ Zone de danger : rejoue pour garder ton arène !':nx?'Encore '+fmt(seuil-et)+' points pour '+e(nx.nom):E.nxE?(E.elite?e(E.elite)+' · ':'')+'Encore '+fmt(seuil-et)+' points pour '+e(E.nxE[1]):'Légende du Cortex !'}</div></div>
 <img class="ile" src="${ile(a)}" alt="${e(a.nom)}" data-act="parcours">
 <span class="sp" style="left:36%;top:40%"></span><span class="sp" style="left:63%;top:33%;animation-delay:-1.5s"></span><span class="sp" style="left:58%;top:70%;animation-delay:-3s"></span>
 <div class="side l fr gem"><div class="in">
  <div class="hd"><h3 class="t3">Quêtes du jour</h3><span class="cnt">${[qOk,today>=OBJECTIF,lu].filter(Boolean).length} / 3</span></div>
  <button class="q ${qOk?'done':''}" ${qClaim?'data-act="claim"':`data-notion="${e(q.id)}"`}>${ic(qOk?'coche':'quete-cible')}<span class="t">${qClaim?'Quête réussie : ouvre ton coffre !':'6 bonnes réponses en '+e(court(q.id))}<div class="bar"><i style="width:${100*q.done/q.goal}%"></i></div></span></button>
  <button class="q ${today>=OBJECTIF?'done':''}" data-mode="warm">${ic(today>=OBJECTIF?'coche':'quete-session')}<span class="t">Répondre à ${OBJECTIF} questions<div class="bar"><i style="width:${Math.min(100,100*today/OBJECTIF)}%"></i></div></span><span class="rw">${Math.min(today,OBJECTIF)}/${OBJECTIF}</span></button>
  ${LECONS[q.id]?`<button class="q ${lu?'done':''}" data-lecon="${e(q.id)}" data-from="lobby">${ic(lu?'coche':'quete-lecon')}<span class="t">Lire la leçon : ${e(court(q.id))}<small>${lu?'Lue':'5 minutes'}</small></span></button>`:''}
 </div></div>
 <div class="side r fr gem"><div class="in">
  <div class="hd"><h3 class="t3">Défis</h3><span class="cnt">Boss</span></div>
  ${ba?`<button class="q ${bossOk?'':'lockd'}" ${bossOk?`data-boss="${ba.id}"`:'data-act="parcours"'}>${portrait(ba,'ico')}<span class="t">Boss d'arène<small>Épreuve facultative · gros coffre et titre de Conquérant</small></span><span class="rw">${victoires(ba.id)?ic('coche'):'⚔️'}</span></button>`:''}
  ${fin?`<button class="q" data-boss="${fin.id}">${portrait(fin,'ico')}<span class="t">${e(fin.nom)}<small>Boss final · ${e(MODS[MOD].nom)}</small></span><span class="rw">${victoires(fin.id)?ic('coche'):''}</span></button>`:''}
  <button class="q" data-act="progres">${ic('quete-cible')}<span class="t">${r7==null?'Pas encore de réponses cette semaine':r7+' % de réussite sur 7 jours'}<small>Voir mes progrès</small></span></button>
 </div></div>
 <div class="dock">
  <button class="slot ${qClaim?'ready':''}" ${qClaim?'data-act="claim"':'data-act="cvpop" data-pop="quete"'}><div class="fr"><div class="in">${ic('quete-cible')}<b>Quête du jour</b><span>${q.claimed?'Déjà ouvert':qClaim?'Prêt à ouvrir !':q.done+' / '+q.goal}</span></div></div></button>
  <button class="slot ${palier?'ready':''}" ${palier?`data-act="serie" data-palier="${palier}"`:'data-act="cvpop" data-pop="serie"'}><div class="fr"><div class="in">${ic('flamme')}<b>Série</b><span>${palier?'Prêt à ouvrir !':prochain?'À '+prochain+' jours':'Tout ouvert'}</span></div></div></button>
  <button class="play" data-mode="ranked"><div class="in2"><b>Jouer</b><small>${e(MODS[MOD].nom)} · Exploration</small></div></button>
  <button class="slot ${ba&&bossOk?'ready':''}" ${ba?(bossOk?`data-boss="${ba.id}"`:'data-act="parcours"'):'data-act="parcours"'}><div class="fr"><div class="in">${ba?portrait(ba,'ico'):ic('boss')}<b>Boss d'arène</b><span>${!ba?'Sommet':victoires(ba.id)?'Vaincu':'Épreuve'}</span></div></div></button>
  <button class="slot" ${fin?`data-boss="${fin.id}"`:'data-act="jouer"'}><div class="fr"><div class="in">${fin?portrait(fin,'ico'):ic('boss')}<b>Boss final</b><span>${e(MODS[MOD].nom)}</span></div></div></button>
 </div></div>${popAccueil(S.cvPop,{s,q,qn,qOk,qClaim,palier,prochain})}${nav('lobby')}`}
// petites fenêtres Série / Quête du jour (le coffre à gagner ne se montre qu'ici)
const COFFRE_SERIE={3:'argent',7:'or',14:'or',30:'cristal',60:'cristal',100:'cosmique'},NOM_COFFRE={bois:'Coffre en bois',argent:'Coffre en argent',or:'Coffre en or',cristal:'Coffre de cristal',cosmique:'Coffre cosmique'};
const imgCoffre=k=>`<img class="pop-coffre" src="assets/ui/coffres-niveaux/${k}.webp" alt="${NOM_COFFRE[k]}">`;
function popAccueil(t,{s,q,qn,qOk,qClaim,palier,prochain}){if(!t)return '';
 const fermer='<button class="pop-x" aria-label="Fermer">✕</button>';let c='';
 if(t==='serie'){const pris=new Set(CAT.recompenses.filter(r=>r.type==='serie').map(r=>r.ref)),cible=prochain,k=cible?COFFRE_SERIE[cible]:null;
  c=`<p class="lbl">Série</p><h2 class="metal">${ic('flamme','ico','width:34px;height:34px;vertical-align:-6px')} ${s.serie} jour${s.serie>1?'s':''}</h2>
  ${cible?`<p>Prochain palier : <b>${cible} jours</b></p><div class="pop-bar"><i style="width:${Math.min(100,100*s.serie/cible)}%"></i><span>${s.serie} / ${cible}</span></div>${imgCoffre(k)}<p class="pop-gain">À gagner : <b>${NOM_COFFRE[k]}</b></p>`:'<p>Tous les paliers sont obtenus. Bravo !</p>'}
  <div class="pop-paliers">${PALIERS.map(p=>`<span class="${pris.has(String(p))?'ok':s.serie>=p?'dispo':''}">${pris.has(String(p))?'✓ ':''}${p} j</span>`).join('')}</div>
  <p class="pop-note">Révise chaque jour pour faire monter ta série. Un jour sans réponse la remet à zéro.</p>`}
 else if(t==='quete'){c=`<p class="lbl">Quête du jour</p><h2 class="metal">${e(qn)}</h2>
  <p>${q.claimed?'Quête terminée, coffre déjà ouvert. Nouvelle quête demain !':`Donne <b>${q.goal} bonnes réponses</b> dans cette notion aujourd'hui.`}</p>
  <div class="pop-bar"><i style="width:${Math.min(100,100*q.done/q.goal)}%"></i><span>${Math.min(q.done,q.goal)} / ${q.goal}</span></div>
  ${imgCoffre('or')}<p class="pop-gain">À gagner : <b>${NOM_COFFRE.or}</b></p>
  ${q.claimed?'':qClaim?'<button class="btn green" data-act="claim"><span>Ouvrir le coffre</span></button>':`<button class="btn green" data-notion="${e(q.id)}"><span>S'entraîner sur cette notion</span></button>`}`}
 return `<div class="ov pop" data-act="cvpopx"><div class="fr gem"><div class="in p">${fermer}${c}</div></div></div>`}

// ================================================================ PARCOURS
const POS=[[14,86],[36,84],[58,80],[76,64],[56,52],[32,50],[14,34],[36,20],[62,14]],POS_TEL=[[28,94],[72,84],[28,74],[72,64],[34,53],[72,42],[28,31],[72,20],[36,8]];
function parcours(){const E2=etat(),{a,i,nx,et,seuil,bossOk,pct}=E2;
 setTimeout(()=>{const c=document.querySelector('.cv-map-page .isle.cur');if(c&&mobile())window.scrollTo({top:c.getBoundingClientRect().top+scrollY-innerHeight/2+100,behavior:'instant'})},250);
 const P=mobile()?POS_TEL:POS;
 const isles=pre.map((x,k)=>{const st=k<i?'done':k===i?'cur':'lock';const [l,t]=P[k];
  return `<div class="isle ${st}" style="left:${l}%;top:${t}%">${st==='cur'?'<div class="fr pin"><div class="in">Tu es ici</div></div>':''}<img src="${ile(x)}" alt="">${st==='done'?`<span class="dn st">${star(3)}</span>`:''}${st==='lock'?'<div class="lk"><div>🔒</div></div>':''}<div class="fr plq${st==='cur'?' gem':''}"><div class="in"><b>${e(x.nom)}</b><small>${st==='lock'?fmt(SEUILS[k])+' pts':e(x.rang)}</small></div></div></div>`}).join('');
 const ba=nx?BOSSES.find(b=>b.id==='arene-'+(i+1)):null;
 return `<div class="cv-map-page"><div class="stars"></div>
 <div class="head"><div class="top">${retour('lobby','Accueil')}<div class="ttl metal" style="margin-left:8px">Parcours des arènes</div><div class="res">${pillEtoiles(et)}</div></div></div>
 <div class="map"><svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${POS.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-dasharray="2 14" opacity=".95"/></svg>${isles}</div>
 <div class="side"><div class="fr gem"><div class="in">
  <div class="big"><img src="${ile(a)}" alt=""><div><p>Arène ${i+1}</p><h2 class="metal">${e(a.nom)}</h2><p>Rang : ${e(a.rang)}</p></div></div>
  ${nx?`<div class="row"><span>Vers ${e(nx.nom)}</span><span>${fmt(et)} / ${fmt(seuil)}</span></div><div class="bar gold"><i style="width:${pct}%"></i></div><p class="expl">Chaque bonne réponse ajoute des points de maîtrise, chaque erreur en retire, et les notions délaissées s'oublient doucement. Ton arène suit ton total : elle monte quand tu progresses et peut redescendre si ton niveau baisse.</p>${ba?`<button class="btn" data-boss="${ba.id}" style="margin-top:12px;width:100%"><span>Épreuve : boss d'arène</span></button>`:''}`:`<div class="row"><span>${e(E2.elite||'Arène 9 atteinte')}</span><span>${fmt(et)}</span></div><p class="expl">Au-delà de l'arène 9 : Élite I, II, III puis Légende du Cortex.</p>`}
 </div></div>
 <div class="fr" style="flex:1"><div class="in" style="padding:20px"><h3 class="t3" style="margin-bottom:8px">Les 9 rangs</h3>
  ${pre.map((x,k)=>`<div class="rk ${k===i?'on':k>i?'off':''}"><span class="n">${k+1}</span>${e(x.rang)}<em>${k<i?'✓':k===i?'en cours':fmt(SEUILS[k])}</em></div>`).join('')}</div></div></div>
 </div>${nav('parcours')}`}

// ================================================================ MATIÈRE
function matiere(){const {a,all,st,et}=etat();const ids=notionsDe(MOD);
 if(!ids.includes(S.cvSel)){const q=questDuJour();S.cvSel=ids.includes(q.id)?q.id:ids[0]}
 const sel=S.cvSel,ss=st[sel]||{R:100,n:0},pn=parType(all.filter(x=>x.notion===sel));
 const types=typesDispo([sel]);if(pref.type!=='all'&&!types.includes(pref.type)){pref.type='all'}
 const cartes=ids.map(id=>{const s=st[id],n=nbEtoiles(s),xs=all.filter(x=>x.notion===id),p=xs.length?Math.round(100*xs.filter(x=>x.correct).length/xs.length):null;
  return `<button class="ncard ${id===sel?'sel':''} m${n}" data-cvsel="${e(id)}"><span class="nn">${e(court(id))}</span><span class="st">${etoiles(n)}</span><span class="np">${p==null?'Pas encore jouée':p+' % de réussite'}</span></button>`}).join('');
 const chaps=BOSSES.filter(b=>b.kind==='chap'&&b.mod===MOD),fin=BOSSES.find(b=>b.id==='final-'+MOD);
 const ligne=k=>{const p=pc100(pn[k]);return `<div class="type"><div class="h"><span>${TN[k]}</span><em>${p==null?'pas encore joué':p+' %'}</em></div><div class="bar ${p!=null&&p<50?'gold':''}"><i style="width:${p||0}%"></i></div></div>`};
 const faible=types.filter(k=>pn[k][1]>=4).sort((x,y)=>pc100(pn[x])-pc100(pn[y]))[0];
 const bossBtn=b=>`<button class="bossl" data-boss="${b.id}">${portrait(b,'ico')}<span><b>${e(b.kind==='final'?b.nom:b.nom.replace(/^Boss : /,''))}</b><small>${b.kind==='final'?'Boss final · toute la matière':e(b.sub)}</small></span>${victoires(b.id)?ic('coche','ico mini'):''}</button>`;
 return `${fond(a)}<div class="cv-mat">${notice()}
 <div class="top"><div class="ttl metal">${e(MODS[MOD].nom)}</div>
  <div class="tabs">${Object.keys(MODS).map(k=>`<button class="tab ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div>
  <div class="res">${pillEtoiles(et)}</div></div>
 <div class="wrap">
  <div class="col l"><div class="fr gem notions"><div class="in p"><div class="hd2"><h3 class="t3">Notions</h3><span class="cnt">${ids.reduce((x,id)=>x+nbEtoiles(st[id]),0)} / ${3*ids.length} ★</span></div><div class="grid">${cartes}</div></div></div>
   <div class="fr bosses"><div class="in p"><h3 class="t3">Boss de la matière</h3><div class="bgrid">${chaps.map(bossBtn).join('')}${fin?bossBtn(fin):''}</div></div></div></div>
  <div class="col r">
   <div class="fr gem"><div class="in p det"><small class="lbl">Notion sélectionnée</small>
    <h2 class="metal">${e(NOTIONS_NOMS[sel])}</h2><span class="st big">${etoiles(nbEtoiles(ss))}</span>
    ${types.map(ligne).join('')}
    ${types.length>1?`<div class="tq"><span class="lbl">Type de questions</span><div class="chips">${['all'].concat(types).map(k=>`<button class="chip ${pref.type===k?'on':''}" data-cvtype="${k}">${k==='all'?'Tous':TN[k]}</button>`).join('')}</div></div>`:''}
    ${faible&&pc100(pn[faible])<70?`<div class="tip">💡 Ton point faible ici : <b>${TN[faible]}</b> (${pc100(pn[faible])} %). Choisis-le pour t'entraîner dessus.</div>`:''}
    <div class="acts"><button class="btn green" data-notion="${e(sel)}"><span>S'entraîner${pref.type!=='all'?' · '+TN[pref.type]:''}</span></button>${LECONS[sel]?`<button class="btn" data-lecon="${e(sel)}" data-from="jouer"><span>Leçon</span></button>`:''}</div>
   </div></div>
  </div>
 </div></div>${nav('jouer')}`}

// ================================================================ INTRO DE BOSS
function bossIntro(){const b=S.pendingBoss,L=BOSS_LOOK[b.id]||{emoji:'☠',col:'#ffd23f',line:''},{a}=etat();
 const k=b.kind==='arene'?'Boss d\'arène':b.kind==='final'?'Boss final':'Boss de chapitre';
 return `${fond(a,'flou')}<div class="cv-boss"><div class="fr gem"><div class="in p">
  <div class="em" style="--bc:${L.col}">${portrait(b,'pt')}</div><p class="lbl">${k}</p><h1 class="metal">${e(b.nom)}</h1><p class="line">${e(L.line)}</p>
  <p class="sub">${e(b.sub)}</p>
  <div class="rules"><span>${b.n} questions</span><span>${'❤️'.repeat(b.lives)} ${b.lives} vies</span><span>⏱ ${b.time} s par question</span></div>
  ${b.kind==='arene'?'<p class="sub">Victoire = arène suivante débloquée pour toujours.</p>':''}
  <div class="bk"><button class="btn green" data-act="fight"><span>⚔️ Combattre</span></button><button class="btn" data-act="${b.kind==='arene'?'parcours':'jouer'}"><span>Fuir</span></button></div>
 </div></div></div>`}

// ================================================================ QUESTION
function question(){const m=S.m,q=m.qs[S.idx],boss=m.kind==='boss',{a}=etat();
 const segs=m.qs.map((_,k)=>k<S.answers.length?(S.answers[k].correct?'ok':'ko'):k===S.idx?'cur':'').map(c=>`<i class="${c}"></i>`).join('');
 let h=`${fond(a,'flou')}<div class="cv-q"><div class="hud"><button class="fr x" data-act="quit" title="Abandonner (Échap)"><div class="in">✕</div></button><div class="prog">${segs}</div>
 ${S.combo>=2?`<div class="fr combo"><div class="in">${ic('flamme')}×${S.combo}</div></div>`:''}</div><div class="stage">`;
 if(boss){const hp=100*(1-S.answers.filter(x=>x.correct).length/m.qs.length);h+=`<div class="fr boss gem"><div class="in"><div class="row"><span class="bn">${portrait(m.boss,'ico')}${e(m.boss.nom)}</span><span>${'❤️'.repeat(Math.max(0,S.lives))}${'🖤'.repeat(Math.max(0,m.boss.lives-Math.max(0,S.lives)))}</span></div><div class="bar red" style="margin-top:8px"><i style="width:${hp}%"></i></div><div class="row" style="font:13px Nunito;font-weight:900;margin-top:6px;color:var(--mute)"><span>PV du boss</span><span id="timer"></span></div></div></div>`}
 h+=`<div class="tagq"><span>${e(MODS[modOf(q.n)].nom)} · ${e(court(q.n))}</span><span>${{qcm:'QCM',trous:'Texte à trous',trad:'Traduction'}[typeQ(q)]}</span><span>${'★'.repeat(q.d||1)}</span></div>
 <div class="fr light card gem"><div class="in"><p class="ctx">Question ${S.idx+1} sur ${m.qs.length}</p><h2>${e(q.q)}</h2></div></div>`;
 if(q.t==='mc')h+=`<div class="opts">${q.o.map((o,k)=>{let c='';if(S.answered){c=k===q.a?' ok':k===S.last.given?' ko':' dim'}return `<button class="o${c}" data-opt="${k}" ${S.answered?'disabled':''}><div><kbd>${k+1}</kbd>${e(o)}${S.answered&&k===q.a?ic('coche'):''}</div></button>`}).join('')}</div>`;
 else h+=`<form class="fill" id="fillf"><input id="fillin" class="${S.answered?(S.last.ok?'ok':'ko'):''}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris ta réponse" ${S.answered?'disabled':''} value="${S.answered?e(S.last.given):''}" aria-label="Ta réponse">${S.answered?'':'<button class="btn green" type="submit"><span>Valider</span></button>'}</form>`;
 if(S.answered){const ok=S.last.ok;h+=`<div class="fr fb ${ok?'':'bad'} gem"><div class="in">${ic(ok?'coche':'quete-lecon','ico')}<div style="flex:1;min-width:0"><h4>${ok?'Bien joué !':'Raté'}${ok&&S.combo>=2?'<em>combo ×'+S.combo+'</em>':''}</h4>
  ${!ok?`<p>Réponse : <b>${e(q.t==='mc'?q.o[q.a]:q.a[0])}</b></p>`:''}<p>${e(q.x)}</p>${q.tr?`<span class="trd">${e(q.tr)}</span>`:''}${explications(q)}</div></div></div>
  <div class="nextb"><button class="btn green" data-act="next"><span>${S.idx+1>=m.qs.length||(boss&&S.lives<=0)?'Voir le résultat':'Suivant'}</span></button></div>`}
 h+=`<p class="keys">Clavier : ${q.t==='mc'?'1 à '+q.o.length+' pour répondre · ':''}Entrée pour valider ou continuer · Échap pour abandonner</p></div></div>`;
 return h}

// ================================================================ RÉSULTATS
function resultats(){const m=S.m,boss=m.kind==='boss',ok=S.answers.filter(x=>x.correct).length,tot=S.answers.length,{a}=etat();
 const coffre=(titre)=>`<div class="fr gem chestbox"><div class="in p">${S.chestOpen?`<h3 class="t3">${e(titre)}</h3>${(()=>{const x=cartesListe().find(y=>y.c.id===S.carte);return x?`<div class="gc-wrap">${grandeCarte(x)}</div>${S.carteNeuve?'<p class="neuf">Nouvel artefact !</p>':`<p class="neuf">Doublon : ${x.nb} exemplaires · niveau ${x.niv}</p>`}`:`<div class="cv-keep">${carteHtml(S.carte,S.carteNeuve)}</div>`})()}`:`<button class="chest" data-act="chest" aria-label="Révéler la découverte">${S.coffreNiv&&NOM_COFFRE[S.coffreNiv]?`<img class="ico" src="assets/ui/coffres-niveaux/${S.coffreNiv}.webp" alt="" style="width:150px;height:auto">`:ic('coffre-boss','ico','width:120px;height:120px')}<b class="lil">Ouvrir le coffre</b><small>${S.coffreNiv&&NOM_COFFRE[S.coffreNiv]?e(NOM_COFFRE[S.coffreNiv]):'Une découverte t\'attend'}</small></button>`}</div></div>`;
 if(m.kind==='quete')return `${fond(a)}<div class="cv-res"><div class="fr gem head"><div class="in p"><p class="lbl">${e(m.titre||'Coffre')}</p><h1 class="metal">Bien joué !</h1></div></div>${coffre('Ta découverte')}<p class="save">${e(S.saving||'')}</p><div class="bk"><button class="btn green" data-act="lobby"><span>Retour à l'accueil</span></button></div></div>`;
 const before=S.before,after=elo(allAnswers().concat(S.answers));
 const touched=[...new Set(S.answers.map(x=>x.notion))].map(id=>({id,b:before[id]||{R:100,n:0},a:after[id]||{R:100,n:0}}));
 const gagnees=touched.reduce((x,t)=>x+Math.max(0,nbEtoiles(t.a)-nbEtoiles(t.b)),0);
 const titre=boss?(S.won?'Victoire !':'Défaite'):ok/tot>=.8?'Excellent !':ok/tot>=.6?'Bien joué !':'Session terminée';
 const pct=tot?Math.round(100*ok/tot):0,arenaWin=boss&&S.won&&m.boss.kind==='arene';
 let h=`${fond(a)}<div class="cv-res">
 <div class="fr gem head"><div class="in p"><p class="lbl">${e(m.titre)}</p><h1 class="metal">${titre}</h1>
  <div class="score"><div><b>${ok}/${tot}</b><span>bonnes réponses</span></div><div><b>${pct} %</b><span>réussite</span></div><div><b>×${S.best||0}</b><span>meilleur combo</span></div><div><b class="${gagnees?'up':''}">+${gagnees} ★</b><span>étoiles gagnées</span></div></div></div></div>
 ${arenaWin?`<div class="fr gem up-arena"><div class="in p"><img src="${ile(pre[m.boss.arene+1])}" alt=""><div><p class="lbl">Nouvelle arène conquise</p><h2 class="metal">${e(pre[m.boss.arene+1].nom)}</h2><p>Tu deviens <b>${e(pre[m.boss.arene+1].rang)}</b>. Les questions deviennent plus difficiles.</p></div></div></div>`:''}
 <div class="fr"><div class="in p"><h3 class="t3">Tes notions</h3>${touched.map(t=>{const d=Math.round(t.a.R-t.b.R),n0=nbEtoiles(t.b),n1=nbEtoiles(t.a),w=Math.max(2,Math.min(100,(t.a.R-100)/6));return `<div class="nt"><span class="st">${etoiles(n1)}</span><span class="nn">${e(court(t.id))}${n1>n0?' <em>★ nouvelle étoile !</em>':''}${t.a.n<3?` <small>· encore ${3-t.a.n} réponse${3-t.a.n>1?'s':''} pour être évaluée</small>`:''}<div class="bar"><i style="width:${w}%"></i></div></span><b class="${d>=0?'up':'down'}">${d>=0?'▲':'▼'}</b></div>`}).join('')}</div></div>`;
 if(S.carte)h+=coffre('Butin de la session');
 else if(S.sansButin)h+=`<div class="fr"><div class="in p"><h3 class="t3">Pas de coffre cette fois</h3><p class="note">${boss?'Bats le boss pour gagner un coffre.':'Il faut au moins '+(Data.coffresV2?50:80)+' % de bonnes réponses pour gagner un coffre. Tu as fait '+pct+' %.'} Retente ta chance !</p></div></div>`;
 else if(tot&&tot<5)h+='<p class="note c">Réponds à 5 questions ou plus pour gagner un coffre.</p>';
 if(S.answers.some(x=>!x.correct))h+=`<div class="fr"><div class="in p"><h3 class="t3">Tes erreurs</h3>${S.answers.map((x,k)=>x.correct?'':`<div class="err"><p>${e(m.qs[k].q)}</p><small>Toi : <s>${e(x.given||'—')}</s> · Réponse : <b>${e(x.attendu)}</b></small><small>${e(m.qs[k].x)}</small>${m.qs[k].tr?`<small class="trd">${e(m.qs[k].tr)}</small>`:''}</div>`).join('')}</div></div>`;
 h+=`<p class="save">${e(S.saving||'')}</p><div class="bk"><button class="btn green" data-act="lobby"><span>Retour à l'accueil</span></button><button class="btn" data-act="jouer"><span>Rejouer</span></button></div></div>`;
 if(arenaWin&&S.cvOvFerme!==S.m){const na=pre[m.boss.arene+1];h+=`<div class="ov"><div class="fr gem"><div class="in p"><p class="lbl">Nouvelle arène</p><img src="${ile(na)}" alt=""><h2 class="metal">${e(na.nom)}</h2><p>Tu es maintenant <b>${e(na.rang)}</b> !</p><button class="btn" data-act="cvcloseov"><span>Continuer</span></button></div></div></div>`}
 return h}

// ================================================================ LEÇONS
function lecons(reading){const {a,st}=etat();const ids=notionsDe(MOD).filter(id=>LECONS[id]);
 const sel=(S.lecon&&LECONS[S.lecon]&&MODS[MOD].test(S.lecon))?S.lecon:ids[0];const L=sel&&LECONS[sel];
 const from=S.cvFrom&&S.cvFrom!=='salle'?S.cvFrom:'salle',nomFrom={jouer:'Matière',lobby:'Accueil',salle:'Toutes les leçons',progres:'Progrès'}[from]||'Retour';
 const liste=ids.map(id=>`<button class="li ${id===sel?'on':''}" data-lecon="${e(id)}">${ic('quete-lecon')}<span>${e(court(id))}<small>${LUS.includes(id)?'✓ Lue':'Pas encore lue'}</small></span><span class="st" title="Ta maîtrise de la notion">${etoiles(nbEtoiles(st[id]))}</span></button>`).join('');
 const actions=`<div class="bk"><button class="btn green" data-notion="${e(sel)}"><span>S'entraîner sur cette notion</span></button>${reading?`<button class="btn" data-act="${from}"><span>‹ ${nomFrom}</span></button>`:''}</div>`;
 let book='';
 if(L){book=`${reading?`<div class="bktop"><button class="btn" data-act="${from}"><span>‹ ${nomFrom}</span></button><span class="st" title="Ta maîtrise de la notion">${etoiles(nbEtoiles(st[sel]))}</span></div>`:''}<h1>${e(NOTIONS_NOMS[sel])}</h1><div class="sub">${e(MODS[modOf(sel)].nom)} · leçon${LUS.includes(sel)?' · ✓ lue':''}</div>${L.i?`<div class="idea">💡 ${e(L.i)}</div>`:''}`;
  (L.c||[]).forEach((c,k)=>{book+=`<div class="part"><h4><span>${k+1}</span>${e(c.t)}</h4>${(c.p||[]).map(t=>`<p>${e(t)}</p>`).join('')}${c.l&&c.l.length?`<ul>${c.l.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}</div>`});
  if(L.e&&L.e.length)book+=`<div class="part"><h4><span>✓</span>Exemples</h4>${L.e.map(([x,y])=>`<div class="ex">${e(x)}<em>${e(y)}</em></div>`).join('')}</div>`;
  if(L.p&&L.p.length)book+=`<div class="part"><h4><span>!</span>Pièges</h4>${L.p.map(x=>`<div class="trap">${e(x)}</div>`).join('')}</div>`;
  if(L.m)book+=`<div class="part"><h4><span>★</span>Pour retenir</h4><div class="memo">${e(L.m)}</div></div>`;
  if(L.r&&L.r.length)book+=`<div class="part"><h4><span>✎</span>${L.c&&L.c.length?'L’essentiel':'À retenir'}</h4><ul>${L.r.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`;
  book+=actions}
 else book='<h1>Leçons</h1><p class="empty">Pas encore de leçon dans cette matière.</p>';
 return `${fond(a)}<div class="cv-lec ${reading?'reading':''}">${notice()}<div class="top"><div class="ttl metal">Leçons</div><div class="res">${pill('quete-lecon',LUS.filter(x=>ids.includes(x)).length+' / '+ids.length+' lues')}</div></div>
 <div class="wrap"><div class="fr gem"><div class="in p"><div class="chips" style="margin:0 0 6px">${Object.keys(MODS).map(k=>`<button class="chip ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div><p class="leg2">Les étoiles montrent ta maîtrise de la notion.</p><div class="list">${liste}</div></div></div>
 <div class="fr light book gem"><div class="in">${book}</div></div></div></div>${nav(reading?'lecon':'salle')}`}

// ================================================================ PROGRÈS
function progres(){const {a,all,st,et}=etat(),s=stats();const r7=reussite(all,7);
 const ids=notionsDe(MOD),types=typesDispo(ids);
 const pt=parType(all.filter(x=>MODS[MOD].test(x.notion)));
 const faible=types.filter(k=>pt[k][1]>=5).sort((x,y)=>pc100(pt[x])-pc100(pt[y]))[0];
 const cls=p=>p==null?'c0':p>=90?'c4':p>=75?'c3':p>=55?'c2':'c1';
 const rows=ids.map(id=>{const pn=parType(all.filter(x=>x.notion===id)),n=nbEtoiles(st[id]);
  return `<tr><td class="n" title="${e(NOTIONS_NOMS[id])}">${e(court(id))}</td><td class="${n===3?'c4':n?'c2':'c0'}"><span class="st">${etoiles(n)}</span></td>${types.map(k=>{const p=pc100(pn[k]);return `<td class="${cls(p)}"><button data-cvcell="${e(id)}|${k}" title="S'entraîner : ${e(TN[k])}">${p==null?'—':p+' %'}</button></td>`}).join('')}</tr>`}).join('');
 return `${fond(a)}<div class="cv-prog">${notice()}<div class="top"><div class="ttl metal">Mes progrès</div><div class="res">${pill('flamme',s.serie+' j')}${pillEtoiles(et)}</div></div>
 <div class="wrap">
  <div class="fr gem"><div class="in p k">${bigStar()}<div><b>${fmt(et)}</b><span>points de maîtrise · ${totalEtoiles(st)} / ${maxEtoiles()} ★</span></div></div></div>
  <div class="fr"><div class="in p k">${ic('quete-cible')}<div><b>${r7==null?'—':r7+' %'}</b><span>de réussite sur 7 jours</span></div></div></div>
  <div class="fr"><div class="in p k">${ic('flamme')}<div><b>${s.serie} j</b><span>de série</span></div></div></div>
  <div class="fr grid gem"><div class="in p"><div class="gh"><h3 class="t3">Mes notions</h3>
   <div class="chips" style="margin:0">${Object.keys(MODS).map(k=>`<button class="chip ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div></div>
   ${faible&&pc100(pt[faible])<75?`<div class="tip2">💡 Ton point faible en ${e(MODS[MOD].nom.toLowerCase())} : <b>${TN[faible].toLowerCase()}</b> (${pc100(pt[faible])} %).<button class="btn green" data-cvtrain="${faible}"><span>S'entraîner</span></button></div>`:''}
   <table><tr><th>Notion</th><th>Maîtrise</th>${types.map(k=>`<th>${TN[k]}</th>`).join('')}</tr>${rows}</table>
   <p class="leg">Touche une case pour t'entraîner exactement sur cette notion et ce type de question.</p>
  </div></div>
 </div></div>${nav('progres')}`}

// ================================================================ PROFIL et SUCCÈS À PALIERS
function succes(){const s=stats(),{st,i}=etat();const et=totalEtoiles(st);
 const all=allAnswers(),ses=sessions||[];const parJour={};all.forEach(x=>{if(x.correct)parJour[x.date]=(parJour[x.date]||0)+1});
 const heure=x=>{const d=x.at?new Date(x.at):null;return d&&!isNaN(d)?d.getHours():null};
 const X={ok:m=>all.filter(x=>x.correct&&MODS[m]&&MODS[m].test(x.notion)).length,type:t=>all.filter(x=>x.correct&&typeDe(x)===t).length,
  jours:new Set(all.map(x=>x.date)).size,maxJour:Math.max(0,...Object.values(parJour)),
  precis:ses.filter(x=>(x.reponses||[]).length>=10&&x.reponses.filter(r=>r.correct).length/x.reponses.length>=.9).length,
  marathon:ses.filter(x=>(x.reponses||[]).length>=30).length,quetes:ses.filter(x=>x.mode==='quete').length+(CAT.recompenses||[]).filter(r=>r.type==='quete').length,
  n3:Object.keys(NOTIONS_NOMS).filter(id=>nbEtoiles(st[id])===3).length,evaluees:Object.keys(NOTIONS_NOMS).filter(id=>st[id]&&st[id].n>=3).length,
  chap:new Set(ses.filter(x=>x.victoire&&/^chap-/.test(x.boss||'')).map(x=>x.boss)).size,finals:new Set(ses.filter(x=>x.victoire&&/^final-/.test(x.boss||'')).map(x=>x.boss)).size,
  tot:ses.filter(x=>{const h=heure(x);return h!=null&&h<8}).length,nuit:ses.filter(x=>{const h=heure(x);return h!=null&&h>=22}).length,
  weekend:ses.filter(x=>{const d=new Date(x.date);return [0,6].includes(d.getDay())}).length,cartes:(typeof collection==='function'?collection().size:0)};
 const LIST=[
  ['combo','flamme','En feu','Bonnes réponses d\'affilée',s.combo,[3,10,25,50,100,250,500,1000]],
  ['questions','quete-session','Infatigable','Questions répondues',s.questions,[50,200,500,1000,2500,5000,10000,25000]],
  ['serie','flamme','Régulier','Jours d\'affilée',s.serie,[3,7,14,30,60,100,200,365]],
  ['sessions','quete-cible','Explorateur','Sessions jouées',s.sessions,[1,10,25,50,100,250,500,1000]],
  ['parfait','coche','Sans faute','Sessions parfaites (8 questions ou plus)',s.parfaites,[1,5,10,25,50,100,250]],
  ['etoiles','*','Étoilé','Points de maîtrise',totalPts(st,allAnswers()),[500,2000,5000,10000,17000,24000,30000,35000]],
  ['boss','boss','Chasseur de boss','Boss vaincus',s.boss,[1,5,10,25,50,100,250]],
  ['arenes','carte-parcours','Conquérant','Arènes atteintes',i+1,[2,3,4,5,6,7,8,9]],
  ['lecons','quete-lecon','Studieux','Leçons lues',LUS.length,[1,5,10,20,35,51]],
  ['en','quete-cible','Polyglotte','Bonnes réponses en anglais',X.ok('en'),[25,100,250,500,1000,2500,5000,10000]],
  ['fr','quete-lecon','Plume d\'or','Bonnes réponses en français',X.ok('fr'),[25,100,250,500,1000,2500,5000]],
  ['ucd','quete-lecon','Négociateur','Bonnes réponses en commerce',X.ok('ucd'),[25,100,250,500,1000,2500,5000]],
  ['eu','carte-parcours','Citoyen du monde','Bonnes réponses en Europe et interculturel',X.ok('eu')+X.ok('a3'),[10,50,150,300,600,1200]],
  ['trad','quete-session','Traducteur','Traductions réussies',X.type('trad'),[5,25,75,150,300,600,1200]],
  ['trous','quete-lecon','Mot juste','Textes à trous réussis',X.type('trous'),[10,50,150,300,600,1200,2500]],
  ['jours','flamme','Assidu','Jours joués au total',X.jours,[5,15,30,60,100,200,365,500]],
  ['journee','quete-cible','Grosse journée','Bonnes réponses en une seule journée',X.maxJour,[20,50,100,150,250,400]],
  ['precis','coche','Tireur d\'élite','Sessions à 90 % ou plus (10 questions ou plus)',X.precis,[1,5,15,30,60,100,200]],
  ['marathon','carte-parcours','Marathonien','Sessions de 30 questions ou plus',X.marathon,[1,3,10,25,50,100]],
  ['quetes','quete-cible','Fidèle au poste','Quêtes du jour réussies',X.quetes,[1,5,15,30,60,100,200,365]],
  ['maitre','*','Maître des notions','Notions à 3 étoiles',X.n3,[1,3,5,10,20,30,40,maxEtoiles()/3]],
  ['curieux','quete-session','Touche-à-tout','Notions évaluées (3 réponses ou plus)',X.evaluees,[3,10,20,30,40,Object.keys(NOTIONS_NOMS).length]],
  ['chap','boss','Conquérant de chapitres','Boss de chapitre différents vaincus',X.chap,[1,3,6,10,15]],
  ['finals','boss','Fléau des boss','Boss finaux de matière vaincus',X.finals,[1,2,3,4,5]],
  ['tot','flamme','Lève-tôt','Sessions commencées avant 8 h',X.tot,[1,5,15,40,100]],
  ['nuit','quete-cible','Oiseau de nuit','Sessions après 22 h',X.nuit,[1,5,15,40,100]],
  ['weekend','quete-session','Week-end studieux','Sessions le samedi ou le dimanche',X.weekend,[1,5,20,50,100,200]],
  ['cartes','gemme','Collectionneur','Cartes de la collection',X.cartes,[1,3,6,12,18,24]]];
 return LIST.map(([id,icn,nom,desc,v,pal])=>{const niv=pal.filter(p=>v>=p).length,nx=pal[niv],prev=niv?pal[niv-1]:0;
  return {id,icn,nom,desc,v,niv,max:pal.length,nx,pct:nx?Math.max(3,Math.min(100,100*(v-prev)/(nx-prev))):100}})}
function profil(){const {a,i,all,st,et}=etat(),s=stats();const r=all.length?Math.round(100*all.filter(x=>x.correct).length/all.length):0;
 const SU=succes(),niveaux=SU.reduce((x,y)=>x+y.niv,0),total=SU.reduce((x,y)=>x+y.max,0);
 return `${fond(a)}<div class="cv-prof">${notice()}<div class="top"><div class="ttl metal">Profil</div><div class="res">${pill('carte-parcours','Parcours','parcours')}</div></div>
 <div class="wrap"><div class="fr gem"><div class="in p id">
  <div class="bigav"><div>${e((prenom()||'?')[0].toUpperCase())}</div></div><h2>${e(prenom())}</h2>
  <div class="rkb"><img src="${ile(a)}" alt="">${e(a.rang)}</div>
  <div class="nums"><div class="nb"><b>${et}</b><span>étoiles</span></div><div class="nb"><b>${s.serie}</b><span>jours de série</span></div><div class="nb"><b>${fmt(all.length)}</b><span>réponses</span></div>
  <div class="nb"><b>${r} %</b><span>réussite</span></div><div class="nb"><b>${s.combo}</b><span>meilleur combo</span></div><div class="nb"><b>${s.boss}</b><span>boss battus</span></div></div>
  <div class="links"><button data-act="prenom">✎ Prénom</button><button data-act="son">🔊 Son</button><button data-act="labo">🃏 Collection</button><a href="progression.html">📈 Détails</a><button data-act="logout">Se déconnecter</button></div>
  <p class="ver">${e(BRAND.appName)} · version ${e(BRAND.versionLabel)}</p>
 </div></div>
 <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
  ${(()=>{const L=cartesListe(),own=L.filter(x=>x.own);return `<div class="fr"><div class="in p"><div class="gh"><h3 class="t3">Hall des artefacts</h3><span class="cnt">${own.length} / ${L.length}</span></div><div class="hall mini">${own.concat(L.filter(x=>!x.own)).slice(0,8).map(socle).join('')}</div><button class="btn" data-act="labo" style="margin-top:12px"><span>Ouvrir le Hall</span></button></div></div>`})()}
  <div class="fr"><div class="in p"><div class="gh"><h3 class="t3">Mes arènes</h3><span class="cnt">${i+1} / 9</span></div>
   <div class="isles">${pre.map((x,k)=>`<div class="${k===i?'cur':k>i?'lock':''}"><img src="${ile(x)}" alt="">${k<=i?e(x.rang):'?'}</div>`).join('')}</div></div></div>
  <div class="fr gem"><div class="in p"><div class="gh"><h3 class="t3">Succès</h3><span class="cnt">${niveaux} / ${total} niveaux</span></div>
   <div class="ach">${SU.map(x=>`<div class="a ${x.niv?'':'off'}">${ic('succes/'+x.id)}<b>${e(x.nom)}</b><span class="lv">${x.niv?'Niveau '+x.niv+(x.niv===x.max?' · max':''):'À débloquer'}</span><span>${e(x.desc)}</span><div class="bar gold"><i style="width:${x.pct}%"></i></div><small>${x.nx?fmt(x.v)+' / '+fmt(x.nx):'Terminé !'}</small></div>`).join('')}</div></div></div>
 </div></div></div>${nav('profil')}`}

// ================================================================ COLLECTION
const RORD=['commune','peu_commune','rare','epique','legendaire','mythique'];
const RAR=k=>(window.CV_RARETES||{})[k]||[k,1,'#ccc'];
let equipe='';try{equipe=localStorage.getItem('cv-equip')||''}catch(_){}
function cartesListe(){const E=window.CORTEX_EDITION_I||{cartes:[]};const own=typeof collection==='function'?collection():new Set();
 return (E.cartes||[]).map(c=>{const has=own.has(c.id),nb=has?(exemplaires(c.id)||1):0;return {c,own:has,nb,niv:has?cvNiveau(c.rarete,nb):0,img:'assets/cartes/v2/web/'+c.slug+'.webp',old:(E.assetBase||'')+c.slug+'-mini.webp'}})
  .sort((x,y)=>RORD.indexOf(x.c.rarete)-RORD.indexOf(y.c.rarete))}
const imgArt=(x,cls='')=>`<img class="${cls}" src="${e(x.img)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${e(x.old)}'">`;
const etoilesNiv=n=>[1,2,3,4,5].map(k=>`<span class="${k<=n?'on':''}">★</span>`).join('');
// socle du hall
const socle=x=>{const r=RAR(x.c.rarete);return `<button class="socle ${x.c.rarete} ${x.own?'':'non'} ${equipe===x.c.slug?'eq':''}" style="--rc:${r[2]}" data-cvart="${e(x.c.slug)}" title="${e(x.own?x.c.titre:'Artefact inconnu')}">
 <span class="halo"></span>${imgArt(x,'obj')}${x.own?`<span class="niv">Niv.${x.niv}</span>`:''}<span class="ped"></span>${x.own?`<span class="sn">${etoilesNiv(x.niv)}</span>`:'<span class="sn q">?</span>'}${equipe===x.c.slug?'<span class="eqb">Équipé</span>':''}</button>`};
// grande carte (fiche et ouverture de coffre)
function grandeCarte(x){const r=RAR(x.c.rarete),F=(window.CV_FAMILLES||{})[x.c.famille]||{nom:x.c.familleNom,ic:'✦'};const E=window.CORTEX_EDITION_I||{};
 return `<div class="gc ${x.c.rarete}"><div class="bd">
 <div class="hd"><span class="fam"><i>${F.ic}</i>${e(F.nom)}</span><span class="gems">${[1,2,3,4,5,6].map(k=>`<b class="${k<=r[1]?'on':''}"></b>`).join('')}</span></div>
 <div class="ob">${imgArt(x)}${r[1]>=5?'<span class="sp" style="left:22%;top:30%"></span><span class="sp" style="left:74%;top:22%;animation-delay:-1s"></span><span class="sp" style="left:64%;top:62%;animation-delay:-2s"></span>':''}</div>
 <div class="rb"><b>${e(x.c.titre)}</b><small>${e(r[0])}</small></div>
 <div class="nt">« ${e(x.c.note||x.c.description||'')} »</div>
 <div class="ft"><span>ÉDITION I · ${String(x.c.num).padStart(3,'0')}/${String((E.cartes||[]).length||24).padStart(3,'0')}</span><span class="lv">${etoilesNiv(x.niv||1)}</span></div></div></div>`}
function ficheArt(x){const F=(window.CV_FAMILLES||{})[x.c.famille]||{};const p=(window.CV_PALIERS||{})[x.c.rarete]||[];const nx=p[x.niv-1];
 return `<div class="ov art-ov" data-cvartclose="1"><div class="fiche" onclick="event.stopPropagation()">
 <div class="gauche">${grandeCarte(x)}</div>
 <div class="droite fr gem"><div class="in p">
  <p class="lbl">${e(F.pouvoir||'')} · ${e(F.nom||'')}</p><h2 class="metal">${e(x.c.titre)}</h2>
  <p class="desc">${e(x.c.description||'')}</p>
  <div class="boost"><b>Bonus de l'artefact</b><p>${e(cvBonusTexte(x.c.slug,x.niv))}</p>${x.niv<5?`<small>Niveau suivant : ${e(cvBonusTexte(x.c.slug,x.niv+1))}</small>`:'<small>Niveau maximum atteint.</small>'}</div>
  <div class="frag"><span>Niveau ${x.niv} / 5</span><div class="bar gold"><i style="width:${x.niv>=5?100:Math.min(100,100*x.nb/(nx||1))}%"></i></div><small>${x.niv>=5?'Niveau maximum':x.nb+' / '+nx+' exemplaires pour le niveau '+(x.niv+1)}</small></div>
  <div class="bk"><button class="btn ${equipe===x.c.slug?'':'green'}" data-cvequip="${e(x.c.slug)}"><span>${equipe===x.c.slug?'Retirer':'Équiper'}</span></button><button class="btn" data-cvartclose="1"><span>Fermer</span></button></div>
  <p class="note2">Les bonus seront actifs pendant les sessions et les boss dans une prochaine version.</p>
 </div></div></div></div>`}
function collectionEcran(){const {a}=etat(),L=cartesListe(),n=L.filter(x=>x.own).length;
 const fams=Object.keys(window.CV_FAMILLES||{}),eq=L.find(x=>x.c.slug===equipe&&x.own);
 const sel=S.cvArt&&L.find(x=>x.c.slug===S.cvArt&&x.own);
 return `${fond(a)}<div class="cv-col">${notice()}<div class="top">${retour('profil','Profil')}<div class="ttl metal" style="margin-left:8px">Hall des artefacts</div><div class="res">${pill('gemme',n+' / '+L.length)}</div></div>
 <div class="wrap">
  <div class="fr gem slotbar"><div class="in p"><div class="slot1">${eq?`<button class="socle mini ${eq.c.rarete}" style="--rc:${RAR(eq.c.rarete)[2]}" data-cvart="${e(eq.c.slug)}"><span class="halo"></span>${imgArt(eq,'obj')}</button>`:'<div class="vide">＋</div>'}</div>
   <div><p class="lbl">Artefact équipé</p><b class="lil">${eq?e(eq.c.titre):'Aucun'}</b><p class="small">${eq?e(cvBonusTexte(eq.c.slug,eq.niv)):'Touche un artefact obtenu puis « Équiper ». D\'autres emplacements se débloqueront avec les arènes.'}</p></div></div></div>
  ${fams.map(f=>{const F=CV_FAMILLES[f],xs=L.filter(x=>x.c.famille===f),ok=xs.filter(x=>x.own).length;return `<div class="fr fam-bloc"><div class="in p"><div class="gh"><div><h3 class="t3">${F.ic} ${e(F.nom)} · ${e(F.pouvoir)}</h3><p class="small">${e(F.desc)}</p></div><span class="cnt">${ok} / ${xs.length}${ok===xs.length?' · Ensemble complet !':''}</span></div><div class="hall">${xs.map(socle).join('')}</div></div></div>`}).join('')}
  <p class="note c">Gagne des artefacts en ouvrant des coffres. Les doublons font monter l'artefact de niveau. Compléter une famille donnera un bonus d'ensemble.</p>
 </div></div>${sel?ficheArt(sel):''}${nav('profil')}`}
// ---------------------------------------------------------------- aiguillage
const ECRANS={labo:collectionEcran,collection:collectionEcran,results:resultats,bossintro:bossIntro,lobby:accueil,parcours,jouer:matiere,match:question,salle:()=>lecons(false),lecon:()=>lecons(true),progres,profil};
let pret=false;
window.CV={ecrans:ECRANS,gere:s=>!!ECRANS[s],rendre:s=>{if(!pret&&typeof BOSSES!=='undefined'&&window.BOSS_LOOK){construireBoss();pret=true}themer(etat().a);return ECRANS[s]()},pref,etat,SEUILS};
// l'ancienne interface remet ses classes sur <body> : on les retire tant que la nouvelle est affichée
new MutationObserver(()=>{const c=document.body.classList;if(c.contains('cv-on')&&(c.contains('cx-v2')||c.contains('v8')||c.contains('cortex-app')))c.remove('cx-v2','v8','cortex-app')}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});

// ---------------------------------------------------------------- actions propres à la nouvelle interface
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cvart],[data-cvartclose],[data-cvequip],[data-act="cvcloseov"],[data-act="cvpop"],[data-act="cvpopx"],[data-act="parcours"],[data-act="progres"],[data-cvsel],[data-cvtype],[data-cvtrain],[data-cvcell],[data-lecon][data-from]');if(!b)return;
 const d=b.dataset;
 if(d.act==='cvpopx'&&ev.target!==b&&!ev.target.closest('.pop-x')){if(ev.target.closest('button'))S.cvPop=null;return} // boutons de la fenêtre : gestionnaire principal
 if(d.lecon&&d.from){S.cvFrom=d.from;return} // on laisse le gestionnaire principal ouvrir la leçon
 ev.stopPropagation();ev.preventDefault();
 if(d.cvartclose){if(ev.target.closest('[data-cvartclose]')===b){S.cvArt=null;render({preserveScroll:true})}}
 else if(d.cvart){const x=cartesListe().find(y=>y.c.slug===d.cvart);if(x&&x.own){if(S.screen!=='labo')S.screen='labo';S.cvArt=d.cvart;render({preserveScroll:S.screen==='labo'})}}
 else if(d.cvequip){equipe=equipe===d.cvequip?'':d.cvequip;try{localStorage.setItem('cv-equip',equipe)}catch(_){}render({preserveScroll:true})}
 else if(d.act==='cvpop'){S.cvPop=d.pop;render({preserveScroll:true})}
 else if(d.act==='cvpopx'){if(ev.target===b||ev.target.closest('.pop-x')){S.cvPop=null;render({preserveScroll:true})}}
 else if(d.act==='cvcloseov'){S.cvOvFerme=S.m;render({preserveScroll:true})}
 else if(d.act==='parcours'){S.screen='parcours';render()}
 else if(d.act==='progres'){S.screen='progres';render()}
 else if(d.cvsel){S.cvSel=d.cvsel;render(mobile()?{}:{preserveScroll:true})}
 else if(d.cvtype){pref.type=d.cvtype;savePref();render({preserveScroll:true})}
 else if(d.cvtrain){pref.type=d.cvtrain;savePref();startMode(MODES.find(m=>m.id==='ranked'))}
 else if(d.cvcell){const [id,t]=d.cvcell.split('|');pref.type=t;savePref();startNotion(id)}
},true);
// leçon ouverte depuis la liste des leçons : le retour ramène à la liste
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-lecon]');if(b&&!b.dataset.from&&S.screen==='salle')S.cvFrom='salle'},true);
})();
