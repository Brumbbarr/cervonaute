// Cervonaute — interface « jeu premium » (validée le 4 décembre 2026, maquettes dans design/).
// Écrans : accueil (lobby), parcours, matière (jouer), question (match), leçons (salle/lecon), progrès, profil.
// Les écrans connexion, intro de boss, résultats et collection gardent l'ancienne interface.
(function(){
'use strict';
// --- Les 9 arènes : noms, rangs et images (les seuils de points restent ceux de recompenses.js)
const NOMS=[['Clairière des Premiers Pas','Apprenti','01-clairiere'],['Village des Moulins','Éclaireur','02-village'],['Gorges du Torrent','Aventurier','03-gorges'],['Bastion des Sommets','Gardien','04-bastion'],['Temple de Cristal','Érudit','05-temple'],['Îles Flottantes','Voyageur céleste','06-iles'],['Citadelle d\'Aurore','Maître','07-citadelle'],['Observatoire Céleste','Astronome','08-observatoire'],['Sanctuaire Cosmique','Cervonaute','09-sanctuaire']];
(window.ARENES||[]).forEach((a,i)=>{if(NOMS[i]){a.nom=NOMS[i][0];a.rang=NOMS[i][1];a.img=NOMS[i][2]}});
const IMG='assets/arenes/web/',UI='assets/ui/web/';
const ile=a=>IMG+a.img+'-ile.webp',pc=a=>IMG+a.img+'-pc.webp',tel=a=>IMG+a.img+'-tel.webp';
const ic=(n,c='ico',st='')=>`<img class="${c}" src="${UI}${n}.webp" alt=""${st?` style="${st}"`:''}>`;
const STAR='<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/>';
const star=c=>`<svg class="s${c}" viewBox="0 0 24 24">${STAR}</svg>`;
const etoiles=n=>[0,1,2].map(k=>star(k<n?(n===3?3:2):0)).join('');
const e=s=>esc(s==null?'':s);
const fmt=n=>Number(n).toLocaleString('fr-FR');

// --- préférences : univers (mélange / vie courante / pro) et type de questions
let pref={univers:'mix',type:'all'};try{Object.assign(pref,JSON.parse(localStorage.getItem('cv-pref')||'{}'))}catch(_){}
const savePref=()=>{if(!window.CORTEX_APERCU)try{localStorage.setItem('cv-pref',JSON.stringify(pref))}catch(_){}};
const typeQ=q=>q.t==='mc'?'qcm':/^\s*Traduis/i.test(q.q)?'trad':'trous';
const estPro=q=>q.gen||/^lx-|mail-pro|^fr-pro/.test(q.n);
// Poids ajouté au tirage des questions (utilisé par pick() dans index.html)
window.cvPoids=q=>{let w=1;
 if(pref.univers==='vie')w*=q.u==='vie'?4:estPro(q)?.25:1;
 else if(pref.univers==='pro')w*=estPro(q)?4:q.u==='vie'?.3:1;
 if(pref.type!=='all')w*=typeQ(q)===pref.type?6:.5;
 return w};

// --- données
function etat(){const all=allAnswers(),st=elo(all),pts=globalMmr(st),a=arene(pts),i=ARENES.indexOf(a),nx=ARENES[i+1];
 const pct=nx?Math.max(2,Math.min(100,100*(pts-a.min)/(nx.min-a.min))):100;return {all,st,pts,a,i,nx,pct}}
function nbEtoiles(s){if(!s||s.n<3)return 0;const t=rang(s.R).i;return t>=6?3:t>=4?2:t>=2?1:0}
let typeMap=null;
function typeDe(rep){if(!typeMap){typeMap=new Map();BANQUE.forEach(q=>typeMap.set(qkey(q).slice(0,240),typeQ(q)))}return typeMap.get(rep.question)||null}
function parType(answers){const r={qcm:[0,0],trous:[0,0],trad:[0,0]};answers.forEach(x=>{const t=typeDe(x);if(t){r[t][1]++;if(x.correct)r[t][0]++}});return r}
const pc100=([ok,n])=>n?Math.round(100*ok/n):null;
const joursAvant=k=>{const d=new Date();d.setDate(d.getDate()-k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function reussite(all,jours){const lim=joursAvant(jours-1);const xs=all.filter(x=>x.date>=lim);return xs.length?Math.round(100*xs.filter(x=>x.correct).length/xs.length):null}
const court=id=>String(NOTIONS_NOMS[id]||id).replace(/\s*\(.*\)$/,'').replace(/^[^:]{0,22}:\s*/,'');
const notionsDe=mod=>Object.keys(NOTIONS_NOMS).filter(id=>MODS[mod].test(id));

// --- morceaux communs
const abs=u=>new URL(u,location.href).href;
function fond(a,cls='soft'){return `<div class="cv-bg ${cls}" style="--pc:url('${abs(pc(a))}');--tel:url('${abs(tel(a))}')"></div><div class="cv-vign"></div>`}
function nav(on){const it=[['lobby','carte-parcours','Accueil'],['jouer','quete-session','Matières'],['salle','quete-lecon','Leçons'],['progres','quete-cible','Progrès'],['profil','piece-etoile','Profil']];
 return `<nav class="nav fr" aria-label="Navigation"><div class="in">${it.map(([k,i,l])=>`<button data-act="${k}" class="${on===k||(on==='lecon'&&k==='salle')?'on':''}">${ic(i)}${l}</button>`).join('')}</div></nav>`}
function pill(icon,txt,act){return `<${act?'button':'div'} class="fr"${act?` data-act="${act}"`:''}><div class="in">${ic(icon)}${txt}</div></${act?'button':'div'}>`}
function notice(){return window.CORTEX_APERCU?'<p class="notice">Aperçu · données fictives</p>':(saveErr?`<p class="notice">${e(saveErr)}</p>`:'')}

// ============ ACCUEIL ============
function accueil(){const E=etat(),{a,i,nx,pts,pct,all,st}=E,s=stats(),q=questDuJour(),qn=NOTIONS_NOMS[q.id]||q.id;
 const today=todayAnswers().length,lu=LUS.includes(q.id)&&!!LECONS[q.id];
 const qOk=q.done>=q.goal,qClaim=qOk&&!q.claimed;
 const boss=BOSSES.filter(b=>(b.mod||'en')===MOD).find(b=>!bossWins[b.id])||BOSSES.find(b=>(b.mod||'en')===MOD);
 const palier=serieDispo(),prochain=PALIERS.find(p=>p>s.serie);
 const etoilees=Object.values(st).filter(x=>nbEtoiles(x)===3).length,r7=reussite(all,7);
 return `${fond(a,'')}<div class="cv-home">${notice()}
 <div class="top"><div class="fr me"><div class="in"><div class="av"><div>${e((prenom()||'?')[0].toUpperCase())}</div></div><div><b>${e(prenom())}</b><span>${ic('flamme','ico','width:20px;height:20px')}${s.serie} jour${s.serie>1?'s':''} de série</span></div></div></div>
 <div class="res">${pill('piece-etoile',fmt(pts))}${pill('carte-parcours','Parcours','parcours')}</div></div>
 <div class="ban"><div class="rib"><span class="tail l"></span><span class="tail r"></span>
  <div class="fr gem"><div class="in"><small>Arène ${i+1} · ${e(a.nom)}</small><div class="rank metal">${e(a.rang)}</div></div></div>
  <div class="emb"><div>${i+1}</div></div></div>
  <div class="xp"><div class="tr"><i style="width:${pct}%"></i><span>${nx?fmt(pts)+' / '+fmt(nx.min):'Rang maximum'}</span></div></div>
  <div class="next">${nx?'Prochaine arène : '+e(nx.nom):'Tu as atteint le sommet de Cervonaute'}</div></div>
 <img class="ile" src="${ile(a)}" alt="${e(a.nom)}" data-act="parcours">
 <span class="sp" style="left:36%;top:40%"></span><span class="sp" style="left:63%;top:33%;animation-delay:-1.5s"></span><span class="sp" style="left:58%;top:70%;animation-delay:-3s"></span>
 <div class="side l fr gem"><div class="in">
  <div class="hd"><h3 class="t3">Quêtes du jour</h3><span class="cnt">${[qOk,today>=OBJECTIF,lu].filter(Boolean).length} / 3</span></div>
  <button class="q ${qOk?'done':''}" ${qClaim?'data-act="claim"':`data-notion="${e(q.id)}"`}>${ic(qOk?'coche':'quete-cible')}<span class="t">${qClaim?'Quête réussie : ouvre ton coffre !':'6 bonnes réponses en '+e(qn)}<div class="bar"><i style="width:${100*q.done/q.goal}%"></i></div></span><span class="rw">${ic('coffre-jour')}</span></button>
  <button class="q ${today>=OBJECTIF?'done':''}" data-mode="warm">${ic(today>=OBJECTIF?'coche':'quete-session')}<span class="t">Répondre à ${OBJECTIF} questions<div class="bar"><i style="width:${Math.min(100,100*today/OBJECTIF)}%"></i></div></span><span class="rw">${Math.min(today,OBJECTIF)}/${OBJECTIF}</span></button>
  ${LECONS[q.id]?`<button class="q ${lu?'done':''}" data-lecon="${e(q.id)}">${ic(lu?'coche':'quete-lecon')}<span class="t">Lire la leçon : ${e(qn)}<small>${lu?'Lue':'5 minutes'}</small></span></button>`:''}
 </div></div>
 <div class="side r fr gem"><div class="in">
  <div class="hd"><h3 class="t3">Défi du jour</h3><span class="cnt">Boss</span></div>
  ${boss?`<button class="q" data-boss="${e(boss.id)}">${ic('boss')}<span class="t">${e(boss.nom)}<small>${e(boss.sub)}</small></span><span class="rw">${bossWins[boss.id]?ic('coche'):ic('coffre-boss')}</span></button>`:''}
  <button class="q" data-act="progres">${ic('coche')}<span class="t">${etoilees} notion${etoilees>1?'s':''} à 3 étoiles<small>Voir mes progrès</small></span></button>
  <button class="q" data-act="progres">${ic('quete-cible')}<span class="t">${r7==null?'Pas encore de réponses cette semaine':r7+' % de réussite sur 7 jours'}</span></button>
 </div></div>
 <div class="dock">
  <button class="slot ${qClaim?'ready':''}" ${qClaim?'data-act="claim"':`data-notion="${e(q.id)}"`}><div class="fr"><div class="in">${ic('coffre-jour')}<b>Coffre du jour</b><span>${q.claimed?'Déjà ouvert':qClaim?'Prêt à ouvrir !':q.done+' / '+q.goal}</span></div></div></button>
  <button class="slot ${palier?'ready':''}" ${palier?`data-act="serie" data-palier="${palier}"`:'data-act="profil"'}><div class="fr"><div class="in">${ic('coffre-serie')}<b>Coffre série</b><span>${palier?'Prêt à ouvrir !':prochain?'À '+prochain+' jours':'Tout ouvert'}</span></div></div></button>
  <button class="play" data-mode="ranked"><div class="in2"><b>Jouer</b><small>${e(MODS[MOD].nom)} · Exploration</small></div></button>
  <button class="slot" ${boss?`data-boss="${e(boss.id)}"`:'data-act="jouer"'}><div class="fr"><div class="in">${ic('coffre-boss')}<b>Coffre boss</b><span>Bats le boss</span></div></div></button>
  <button class="slot empty" data-act="jouer"><div class="fr"><div class="in">${ic('coffre-vide')}<b>Matières</b><span>Changer</span></div></div></button>
 </div></div>${nav('lobby')}`}

// ============ PARCOURS ============
const POS=[[14,86],[36,84],[58,80],[76,64],[56,52],[32,50],[14,34],[36,20],[62,14]],POS_TEL=[[28,94],[72,84],[28,74],[72,64],[34,53],[72,42],[28,31],[72,20],[36,8]];
function parcours(){const {a,i,nx,pts,pct}=etat();setTimeout(()=>{const c=document.querySelector('.cv-map-page .isle.cur');if(c&&matchMedia('(max-width:760px)').matches)window.scrollTo({top:c.getBoundingClientRect().top+scrollY-innerHeight/2+100,behavior:'instant'})},250);const tel=matchMedia('(max-width:760px)').matches,P=tel?POS_TEL:POS;
 const isles=ARENES.map((x,k)=>{const st=k<i?'done':k===i?'cur':'lock';const [l,t]=P[k];
  return `<div class="isle ${st}" style="left:${l}%;top:${t}%">${st==='cur'?'<div class="fr pin"><div class="in">Tu es ici</div></div>':''}<img src="${ile(x)}" alt="">${st==='done'?`<span class="dn st">${star(3)}</span>`:''}${st==='lock'?'<div class="lk"><div>🔒</div></div>':''}<div class="fr plq${st==='cur'?' gem':''}"><div class="in"><b>${e(x.nom)}</b><small>${st==='lock'?'dès '+fmt(x.min)+' pts':st==='cur'?e(x.rang)+' · '+fmt(pts)+(nx?' / '+fmt(nx.min):''):e(x.rang)}</small></div></div></div>`}).join('');
 return `<div class="cv-map-page"><div class="stars"></div>
 <div class="head"><div class="top"><button class="fr back" data-act="lobby"><div class="in">‹ Accueil</div></button><div class="ttl metal" style="margin-left:8px">Parcours des arènes</div><div class="res">${pill('piece-etoile',fmt(pts))}</div></div></div>
 <div class="map"><svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${POS.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-dasharray="2 14" opacity=".95"/></svg>${isles}</div>
 <div class="side"><div class="fr gem"><div class="in">
  <div class="big"><img src="${ile(a)}" alt=""><div><p>Arène ${i+1}</p><h2 class="metal">${e(a.nom)}</h2><p>Rang : ${e(a.rang)}</p></div></div>
  ${nx?`<div class="row"><span>Vers ${e(nx.nom)}</span><span>${fmt(pts)} / ${fmt(nx.min)}</span></div><div class="bar gold"><i style="width:${pct}%"></i></div>
  <p style="margin-top:12px;color:var(--mute);font-weight:800;font-size:13px;line-height:1.4">Tes points montent quand tu réussis des questions, surtout sur tes notions faibles et en traduction.</p>`:'<div class="row"><span>Tu as atteint le sommet !</span></div>'}
 </div></div>
 <div class="fr" style="flex:1"><div class="in" style="padding:20px"><h3 class="t3" style="margin-bottom:8px">Les 9 rangs</h3>
  ${ARENES.map((x,k)=>`<div class="rk ${k===i?'on':k>i?'off':''}"><span class="n">${k+1}</span>${e(x.rang)}<em>${k<i?'✓':k===i?'en cours':fmt(x.min)}</em></div>`).join('')}</div></div></div>
 </div>${nav('parcours')}`}

// ============ MATIÈRE ============
function matiere(){const {a,all,st}=etat();const ids=notionsDe(MOD);
 if(!ids.includes(S.cvSel)){const q=questDuJour();S.cvSel=ids.includes(q.id)?q.id:ids[0]}
 const sel=S.cvSel,ss=st[sel]||{R:100,n:0};
 const answersMod=all.filter(x=>MODS[MOD].test(x.notion)),pt=parType(answersMod),pn=parType(all.filter(x=>x.notion===sel));
 const gl=answersMod.length?Math.round(100*answersMod.filter(x=>x.correct).length/answersMod.length):0;
 const v=k=>(pc100(pt[k])??0)/100;const R=40;
 const tri=[[50,50-R*v('qcm')],[50+R*.866*v('trous'),50+R*.5*v('trous')],[50-R*.866*v('trad'),50+R*.5*v('trad')]].map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ');
 const N=ids.length,nodes=ids.map((id,k)=>{const an=-Math.PI/2+k*2*Math.PI/N,x=50+41*Math.cos(an),y=50+41*Math.sin(an),n=nbEtoiles(st[id]);
  return `<button class="node m${st[id]&&st[id].n?n:0}${id===sel?' sel':''}" style="left:${x}%;top:${y}%" data-cvsel="${e(id)}" title="${e(NOTIONS_NOMS[id])}"><div class="gemn"><div><span>${k+1}</span></div></div><b>${e(court(id))}</b><span class="st">${etoiles(n)}</span></button>`}).join('');
 const faible=['qcm','trous','trad'].filter(k=>pt[k][1]>=5).sort((x,y)=>pc100(pt[x])-pc100(pt[y]))[0];
 const TN={qcm:'QCM',trous:'Textes à trous',trad:'Traduction'};
 const bosses=BOSSES.filter(b=>(b.mod||'en')===MOD);const boss=bosses.find(b=>!bossWins[b.id])||bosses[0];
 const ligne=k=>{const p=pc100(pn[k]);return `<div class="type"><div class="h"><span>${TN[k]}</span><em>${p==null?'pas encore joué':p+' %'}</em></div><div class="bar ${p!=null&&p<50?'gold':''}"><i style="width:${p||0}%"></i></div></div>`};
 return `${fond(a)}<div class="cv-mat">${notice()}
 <div class="top"><div class="ttl metal">${e(MODS[MOD].nom)}</div>
  <div class="tabs">${Object.keys(MODS).map(k=>`<button class="tab ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div>
  <div class="res">${pill('piece-etoile',fmt(etat().pts))}</div></div>
 <div class="wrap">
  <div class="col l">
   <div class="fr gem"><div class="in p"><h3 class="t3">Univers des questions</h3>
    ${[['mix','carte-parcours','Tout mélanger','Vie courante + monde pro'],['vie','flamme','Vie courante','Voyages, sport, loisirs, quotidien'],['pro','quete-session','Mode pro','Bureau, clients, e-mails']].map(([k,i,t,s])=>`<button class="opt ${pref.univers===k?'on':''}" data-cvuniv="${k}">${ic(i)}<span>${t}<small>${s}</small></span></button>`).join('')}
   </div></div>
   <div class="fr"><div class="in p"><h3 class="t3">Type de questions</h3>
    <div class="chips">${[['all','Tous'],['qcm','QCM'],['trous','Textes à trous'],['trad','Traduction']].map(([k,t])=>`<button class="chip ${pref.type===k?'on':''}" data-cvtype="${k}">${t}</button>`).join('')}</div>
    <div class="tip">${faible&&pc100(pt[faible])<75?`💡 Ton point faible ici : <b>${TN[faible]}</b> (${pc100(pt[faible])} %). Choisis-le ci-dessus pour en avoir plus.`:'💡 Ces choix orientent toutes tes prochaines sessions. Ils sont gardés sur cet appareil.'}</div>
   </div></div>
  </div>
  <div class="ringbox"><div class="orbit"></div><div class="core"><div>
   <svg viewBox="0 0 100 100"><g fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".6"><polygon points="50,10 84.6,70 15.4,70"/><polygon points="50,30 67.3,60 32.7,60"/></g>
   <polygon points="${tri}" fill="rgba(94,231,255,.28)" stroke="#5ee7ff" stroke-width="1.4"/>
   <g font-family="Nunito" font-weight="900" font-size="5.2" fill="#e8e0ff" text-anchor="middle"><text x="50" y="7">QCM</text><text x="88" y="78">Trous</text><text x="12" y="78">Traduction</text></g></svg>
   <div class="pct"><b class="metal">${gl} %</b><span>réussite dans la matière</span></div></div></div>${nodes}</div>
  <div class="col r">
   <div class="fr gem"><div class="in p det"><small style="color:var(--mute);font-weight:900">Notion sélectionnée</small>
    <h2 class="metal">${e(NOTIONS_NOMS[sel])}</h2><span class="st" style="margin-top:4px">${etoiles(nbEtoiles(ss))}</span>
    ${ligne('qcm')}${ligne('trous')}${ligne('trad')}
    <div class="acts"><button class="btn green" data-notion="${e(sel)}"><span>S'entraîner</span></button>${LECONS[sel]?`<button class="btn" data-lecon="${e(sel)}"><span>Leçon</span></button>`:''}</div>
   </div></div>
   ${boss?`<div class="fr"><div class="in p mini">${ic('boss','ico','width:60px;height:60px')}<div style="flex:1"><b class="lil" style="font-size:19px">${e(boss.nom)}</b><div style="color:var(--mute);font-weight:800;font-size:13px">${e(boss.sub)}</div></div><button class="btn" data-boss="${e(boss.id)}"><span>Défier</span></button></div></div>`:''}
   <div class="fr"><div class="in p"><h3 class="t3">Sessions</h3>
    ${MODES.map(m=>`<button class="opt" data-mode="${m.id}">${ic(m.id==='warm'?'flamme':m.id==='ranked'?'quete-cible':'carte-parcours')}<span>${e(m.nom)}<small>${e(m.sub)} · ${e(m.t)}</small></span></button>`).join('')}
   </div></div>
  </div>
 </div></div>${nav('jouer')}`}

// ============ QUESTION ============
function question(){const m=S.m,q=m.qs[S.idx],boss=m.kind==='boss',{a}=etat();
 const segs=m.qs.map((_,k)=>k<S.answers.length?(S.answers[k].correct?'ok':'ko'):k===S.idx?'cur':'').map(c=>`<i class="${c}"></i>`).join('');
 const gain=S.answers.reduce((x,y,k)=>x,0);
 let h=`${fond(a,'flou')}<div class="cv-q"><div class="hud"><button class="fr x" data-act="quit" title="Abandonner (Échap)"><div class="in">✕</div></button><div class="prog">${segs}</div>
 ${S.combo>=2?`<div class="fr combo"><div class="in">${ic('flamme')}×${S.combo}</div></div>`:''}</div><div class="stage">`;
 if(boss){const hp=100*(1-S.answers.filter(x=>x.correct).length/m.qs.length);h+=`<div class="fr boss gem"><div class="in"><div class="row"><span>${ic('boss','ico','width:30px;height:30px;vertical-align:middle;margin-right:6px')}${e(m.boss.nom)}</span><span>${'❤️'.repeat(Math.max(0,S.lives))}${'🖤'.repeat(Math.max(0,m.boss.lives-Math.max(0,S.lives)))}</span></div><div class="bar red" style="margin-top:8px"><i style="width:${hp}%"></i></div><div class="row" style="font:13px Nunito;font-weight:900;margin-top:6px;color:var(--mute)"><span>PV du boss</span><span id="timer"></span></div></div></div>`}
 const tq={qcm:'QCM',trous:'Texte à trous',trad:'Traduction'}[typeQ(q)];
 h+=`<div class="tagq"><span>${e(MODS[modOf(q.n)].nom)} · ${e(NOTIONS_NOMS[q.n]||q.n)}</span><span>${tq}</span><span>${'★'.repeat(q.d||1)}</span></div>
 <div class="fr light card gem"><div class="in"><p class="ctx">Question ${S.idx+1} sur ${m.qs.length}</p><h2>${e(q.q)}</h2></div></div>`;
 if(q.t==='mc')h+=`<div class="opts">${q.o.map((o,k)=>{let c='';if(S.answered){c=k===q.a?' ok':k===S.last.given?' ko':' dim'}return `<button class="o${c}" data-opt="${k}" ${S.answered?'disabled':''}><div><kbd>${k+1}</kbd>${e(o)}${S.answered&&k===q.a?ic('coche'):''}</div></button>`}).join('')}</div>`;
 else h+=`<form class="fill" id="fillf"><input id="fillin" class="${S.answered?(S.last.ok?'ok':'ko'):''}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris ta réponse" ${S.answered?'disabled':''} value="${S.answered?e(S.last.given):''}" aria-label="Ta réponse">${S.answered?'':'<button class="btn green" type="submit"><span>Valider</span></button>'}</form>`;
 if(S.answered){const ok=S.last.ok;h+=`<div class="fr fb ${ok?'':'bad'} gem"><div class="in">${ic(ok?'coche':'quete-lecon','ico')}<div style="flex:1;min-width:0"><h4>${ok?'Bien joué !':'Raté'}<em>${S.last.delta>=0?'+':''}${S.last.delta} pts${ok&&S.combo>=2?' · combo ×'+S.combo:''}</em></h4>
  ${!ok?`<p>Réponse : <b>${e(q.t==='mc'?q.o[q.a]:q.a[0])}</b></p>`:''}<p>${e(q.x)}</p>${q.tr?`<span class="trd">${e(q.tr)}</span>`:''}${explications(q)}</div></div></div>
  <div class="nextb"><button class="btn green" data-act="next"><span>${S.idx+1>=m.qs.length||(boss&&S.lives<=0)?'Voir le résultat':'Suivant'}</span></button></div>`}
 h+=`<p class="keys">Clavier : ${q.t==='mc'?'1 à '+q.o.length+' pour répondre · ':''}Entrée pour valider ou continuer · Échap pour abandonner</p></div></div>`;
 return h}

// ============ LEÇONS ============
function lecons(reading){const {a,st}=etat();const ids=notionsDe(MOD).filter(id=>LECONS[id]);
 const sel=(S.lecon&&LECONS[S.lecon]&&MODS[MOD].test(S.lecon))?S.lecon:ids[0];const L=sel&&LECONS[sel];
 const liste=ids.map(id=>`<button class="li ${id===sel?'on':''}" data-lecon="${e(id)}">${ic('quete-lecon')}<span>${e(NOTIONS_NOMS[id])}<small>${LUS.includes(id)?'Lue':'Pas encore lue'}</small></span><span class="st">${star(Math.min(3,nbEtoiles(st[id])))}</span></button>`).join('');
 let book='';
 if(L){book=`<h1>${e(NOTIONS_NOMS[sel])}</h1><div class="sub">${e(MODS[modOf(sel)].nom)} · leçon</div>${L.i?`<div class="idea">💡 ${e(L.i)}</div>`:''}`;
  (L.c||[]).forEach((c,k)=>{book+=`<div class="part"><h4><span>${k+1}</span>${e(c.t)}</h4>${(c.p||[]).map(t=>`<p>${e(t)}</p>`).join('')}${c.l&&c.l.length?`<ul>${c.l.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}</div>`});
  if(L.e&&L.e.length)book+=`<div class="part"><h4><span>✓</span>Exemples</h4>${L.e.map(([x,y])=>`<div class="ex">${e(x)}<em>${e(y)}</em></div>`).join('')}</div>`;
  if(L.p&&L.p.length)book+=`<div class="part"><h4><span>!</span>Pièges</h4>${L.p.map(x=>`<div class="trap">${e(x)}</div>`).join('')}</div>`;
  if(L.m)book+=`<div class="part"><h4><span>★</span>Pour retenir</h4><div class="memo">${e(L.m)}</div></div>`;
  if(L.r&&L.r.length)book+=`<div class="part"><h4><span>✎</span>${L.c&&L.c.length?'L’essentiel':'À retenir'}</h4><ul>${L.r.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`;
  book+=`<div class="bk"><button class="btn green" data-notion="${e(sel)}"><span>S'entraîner sur cette notion</span></button><button class="btn" data-act="salle"><span>‹ Toutes les leçons</span></button></div>`}
 else book='<h1>Leçons</h1><p class="empty">Pas encore de leçon dans cette matière.</p>';
 return `${fond(a)}<div class="cv-lec ${reading?'reading':''}">${notice()}<div class="top"><div class="ttl metal">Leçons</div><div class="res">${pill('quete-lecon',ids.length+' leçon'+(ids.length>1?'s':''))}</div></div>
 <div class="wrap"><div class="fr gem"><div class="in p"><div class="chips" style="margin:0 0 6px">${Object.keys(MODS).map(k=>`<button class="chip ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div><div class="list">${liste}</div></div></div>
 <div class="fr light book gem"><div class="in">${book}</div></div></div></div>${nav(reading?'lecon':'salle')}`}

// ============ PROGRÈS ============
function progres(){const {a,all,st,pts}=etat(),s=stats();const r7=reussite(all,7);
 const ids=notionsDe(MOD),tot=Object.keys(NOTIONS_NOMS).length,etoilees=Object.keys(NOTIONS_NOMS).filter(id=>nbEtoiles(st[id])===3).length;
 const jours=[...Array(14)].map((_,k)=>{const d=joursAvant(13-k);const xs=all.filter(x=>x.date===d);return {d,ok:xs.filter(x=>x.correct).length,n:xs.length}});
 const mx=Math.max(5,...jours.map(j=>j.ok)),W=700,H=190,pts14=jours.map((j,k)=>[k*W/13,H-12-(H-40)*j.ok/mx]);
 const line=pts14.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ');
 const semaine=jours.slice(7).reduce((x,j)=>x+j.ok,0);
 const pt=parType(all.filter(x=>MODS[MOD].test(x.notion))),TN={qcm:'QCM',trous:'Textes à trous',trad:'Traduction'};
 const faible=['qcm','trous','trad'].filter(k=>pt[k][1]>=5).sort((x,y)=>pc100(pt[x])-pc100(pt[y]))[0],fort=['qcm','trous','trad'].filter(k=>pt[k][1]>=5).sort((x,y)=>pc100(pt[y])-pc100(pt[x]))[0];
 const cls=p=>p==null?'c0':p>=90?'c4':p>=75?'c3':p>=55?'c2':'c1';
 const rows=ids.map(id=>{const pn=parType(all.filter(x=>x.notion===id)),n=nbEtoiles(st[id]);
  return `<tr><td class="n" title="${e(NOTIONS_NOMS[id])}">${e(court(id))}</td>${['qcm','trous','trad'].map(k=>{const p=pc100(pn[k]);return `<td class="${cls(p)}"><button data-cvcell="${e(id)}|${k}" title="S'entraîner : ${e(TN[k])}">${p==null?'—':p+' %'}</button></td>`}).join('')}<td class="${n===3?'c4':n?'c2':'c0'}"><span class="st">${etoiles(n)}</span></td></tr>`}).join('');
 return `${fond(a)}<div class="cv-prog">${notice()}<div class="top"><div class="ttl metal">Mes progrès</div><div class="res">${pill('flamme',s.serie+' j')}${pill('piece-etoile',fmt(pts))}</div></div>
 <div class="wrap">
  <div class="fr gem"><div class="in p k">${ic('piece-etoile')}<div><b>${fmt(semaine)}</b><span>bonnes réponses sur 7 jours</span></div></div></div>
  <div class="fr"><div class="in p k">${ic('quete-cible')}<div><b>${r7==null?'—':r7+' %'}</b><span>de réussite sur 7 jours</span></div></div></div>
  <div class="fr"><div class="in p k">${ic('coche')}<div><b>${etoilees} / ${tot}</b><span>notions à 3 étoiles</span></div></div></div>
  <div class="fr chart"><div class="in p"><div style="display:flex;justify-content:space-between;gap:10px"><h3 class="t3">Bonnes réponses sur 14 jours</h3><span class="cnt">Toutes matières</span></div>
   <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="cvA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c45a" stop-opacity=".55"/><stop offset="1" stop-color="#f3c45a" stop-opacity="0"/></linearGradient></defs>
   <g stroke="rgba(255,255,255,.08)"><line x1="0" y1="40" x2="${W}" y2="40"/><line x1="0" y1="90" x2="${W}" y2="90"/><line x1="0" y1="140" x2="${W}" y2="140"/></g>
   <path d="M${line.replace(/ /g,' L')} L${W},${H} L0,${H}Z" fill="url(#cvA)"/><polyline points="${line}" fill="none" stroke="#ffe28a" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></div></div>
  <div class="fr"><div class="in p"><h3 class="t3">Ton point faible</h3>
   ${faible&&fort&&faible!==fort?`<div style="font-weight:800;margin-top:8px;line-height:1.5">En ${e(MODS[MOD].nom.toLowerCase())}, <b style="color:#ffe28a">${TN[faible].toLowerCase()}</b> : ${pc100(pt[faible])} % de réussite, contre ${pc100(pt[fort])} % en ${TN[fort].toLowerCase()}.</div>
   <div class="tip2">${ic('boss','ico','width:44px;height:44px')}<span style="flex:1">Session ciblée sur ce type de question</span><button class="btn green" data-cvtrain="${faible}"><span>Go</span></button></div>`:'<div style="font-weight:800;margin-top:8px;line-height:1.5;color:var(--mute)">Joue encore quelques sessions dans cette matière : ton point faible apparaîtra ici.</div>'}
  </div></div>
  <div class="fr grid gem"><div class="in p"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 class="t3">Notions × types de questions</h3>
   <div class="chips" style="margin:0">${Object.keys(MODS).map(k=>`<button class="chip ${k===MOD?'on':''}" data-mod="${k}">${e(MODS[k].nom)}</button>`).join('')}</div></div>
   <table><tr><th>Notion</th><th>QCM</th><th>Textes à trous</th><th>Traduction</th><th>Étoiles</th></tr>${rows}</table>
   <div class="leg"><span><i style="background:linear-gradient(#ffe8a0,#f3b32e)"></i>90 % et plus</span><span><i style="background:rgba(60,187,74,.55)"></i>solide</span><span><i style="background:rgba(60,187,74,.28)"></i>en cours</span><span><i style="background:rgba(226,71,79,.45)"></i>à travailler</span><span><i style="background:rgba(255,255,255,.1)"></i>pas encore joué</span><span>· Touche une case pour t'entraîner exactement là-dessus.</span></div>
  </div></div>
 </div></div>${nav('progres')}`}

// ============ PROFIL ============
const ICS=['coche','coche','flamme','flamme','boss','quete-lecon','quete-cible','gemme','coffre-boss','carte-parcours','piece-etoile','quete-session'];
function profil(){const {a,i,all,st,pts}=etat(),s=stats(),ok=succesOk();const r=all.length?Math.round(100*all.filter(x=>x.correct).length/all.length):0;
 const wins=Object.values(bossWins).reduce((x,y)=>x+y,0),etoilees=Object.keys(NOTIONS_NOMS).filter(id=>nbEtoiles(st[id])===3).length;
 return `${fond(a)}<div class="cv-prof">${notice()}<div class="top"><div class="ttl metal">Profil</div><div class="res">${pill('carte-parcours','Parcours','parcours')}</div></div>
 <div class="wrap"><div class="fr gem"><div class="in p id">
  <div class="bigav"><div>${e((prenom()||'?')[0].toUpperCase())}</div></div><h2>${e(prenom())}</h2>
  <div class="rkb"><img src="${ile(a)}" alt="">${e(a.rang)}</div>
  <div class="nums"><div class="nb"><b>${fmt(pts)}</b><span>points</span></div><div class="nb"><b>${s.serie}</b><span>jours de série</span></div><div class="nb"><b>${fmt(all.length)}</b><span>réponses</span></div>
  <div class="nb"><b>${r} %</b><span>réussite</span></div><div class="nb"><b>${etoilees}</b><span>notions ★★★</span></div><div class="nb"><b>${wins}</b><span>boss battus</span></div></div>
  <div class="links"><button data-act="prenom">✎ Prénom</button><button data-act="son">${window.SFX&&SFX.on===false?'🔇':'🔊'} Son</button><button data-act="labo">🃏 Collection</button><a href="progression.html">📈 Détails</a><button data-act="logout">Se déconnecter</button></div>
  <p class="ver">${e(BRAND.appName)} · version ${e(BRAND.versionLabel)}</p>
 </div></div>
 <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
  <div class="fr"><div class="in p"><div style="display:flex;justify-content:space-between"><h3 class="t3">Mes arènes</h3><span class="cnt">${i+1} / 9</span></div>
   <div class="isles">${ARENES.map((x,k)=>`<div class="${k===i?'cur':k>i?'lock':''}"><img src="${ile(x)}" alt="">${k<=i?e(x.rang):'?'}</div>`).join('')}</div></div></div>
  <div class="fr gem"><div class="in p"><div style="display:flex;justify-content:space-between"><h3 class="t3">Succès</h3><span class="cnt">${ok.length} / ${SUCCES.length}</span></div>
   <div class="ach">${SUCCES.map((x,k)=>`<div class="a ${ok.includes(x.id)?'':'off'}">${ic(ICS[k%ICS.length])}<b>${e(x.nom)}</b><span>${e(x.desc)}</span></div>`).join('')}</div></div></div>
 </div></div></div>${nav('profil')}`}


// ============ RÉSULTATS ============
function resultats(){const m=S.m,boss=m.kind==='boss',ok=S.answers.filter(x=>x.correct).length,tot=S.answers.length,{a}=etat();
 const coffre=(titre)=>`<div class="fr gem chestbox"><div class="in p">${S.chestOpen?`<h3 class="t3">${e(titre)}</h3><div class="cv-keep">${carteHtml(S.carte,S.carteNeuve)}</div>`:`<button class="chest" data-act="chest" aria-label="Révéler la découverte">${ic('coffre-boss','ico','width:120px;height:120px')}<b class="lil">Ouvrir le coffre</b><small>Une découverte t'attend</small></button>`}</div></div>`;
 if(m.kind==='quete')return `${fond(a)}<div class="cv-res"><div class="fr gem head"><div class="in p"><p class="lbl">Quête du jour accomplie</p><h1 class="metal">Bien joué !</h1></div></div>${coffre('Découverte de mission')}<p class="save">${e(S.saving||'')}</p><div class="bk"><button class="btn green" data-act="lobby"><span>Retour à l'accueil</span></button></div></div>`;
 const before=S.before,after=elo(allAnswers().concat(S.answers)),gB=globalMmr(before),gA=globalMmr(after),aB=arene(gB),aA=arene(gA);
 const touched=[...new Set(S.answers.map(x=>x.notion))].map(id=>({id,b:before[id]||{R:100,n:0},a:after[id]||{R:100,n:0}}));
 const titre=boss?(S.won?'Victoire !':'Défaite'):ok/tot>=.8?'Excellent !':ok/tot>=.6?'Bien joué !':'Session terminée';
 const pct=tot?Math.round(100*ok/tot):0;
 let h=`${fond(a)}<div class="cv-res">
 <div class="fr gem head"><div class="in p"><p class="lbl">${e(m.titre)}</p><h1 class="metal">${titre}</h1>
  <div class="score"><div><b>${ok}/${tot}</b><span>bonnes réponses</span></div><div><b>${pct} %</b><span>réussite</span></div><div><b>×${S.best||0}</b><span>meilleur combo</span></div><div><b class="${gA-gB>=0?'up':'down'}">${gA-gB>=0?'+':''}${gA-gB}</b><span>points de rang</span></div></div></div></div>
 ${aA.n>aB.n?`<div class="fr gem up-arena"><div class="in p"><img src="${ile(aA)}" alt=""><div><p class="lbl">Nouvelle arène débloquée</p><h2 class="metal">${e(aA.nom)}</h2><p>Tu deviens <b>${e(aA.rang)}</b>. Les questions deviennent plus difficiles.</p></div></div></div>`:''}
 <div class="fr"><div class="in p"><h3 class="t3">Tes notions</h3>${touched.map(t=>{const d=Math.round(t.a.R-t.b.R),n0=nbEtoiles(t.b),n1=nbEtoiles(t.a);return `<div class="nt"><span class="st">${etoiles(n1)}</span><span class="nn">${e(NOTIONS_NOMS[t.id]||t.id)}${n1>n0?' <em>★ nouvelle étoile !</em>':''}${t.a.n<3?` <small>placement ${t.a.n}/3</small>`:''}</span><b class="${d>=0?'up':'down'}">${d>=0?'+':''}${d}</b></div>`}).join('')}</div></div>`;
 if(S.carte)h+=coffre('Butin de la session');
 else if(S.sansButin)h+=`<div class="fr"><div class="in p"><h3 class="t3">Pas de coffre cette fois</h3><p class="note">${boss?'Bats le boss pour gagner un coffre.':'Il faut au moins 80 % de bonnes réponses pour gagner un coffre. Tu as fait '+pct+' %.'} Retente ta chance !</p></div></div>`;
 else if(tot&&tot<5)h+='<p class="note c">Réponds à 5 questions ou plus pour gagner un coffre.</p>';
 (S.succesNew||[]).forEach(id=>{const x=SUCCES.find(z=>z.id===id);if(x)h+=`<div class="fr gem"><div class="in p succ">${ic('piece-etoile','ico','width:54px;height:54px')}<div><p class="lbl">Succès débloqué</p><b class="lil">${e(x.nom)}</b><p class="note">${e(x.desc)} · nouveau titre : « ${e(x.titre)} »</p></div></div></div>`});
 if(S.answers.some(x=>!x.correct))h+=`<div class="fr"><div class="in p"><h3 class="t3">Tes erreurs</h3>${S.answers.map((x,k)=>x.correct?'':`<div class="err"><p>${e(m.qs[k].q)}</p><small>Toi : <s>${e(x.given||'—')}</s> · Réponse : <b>${e(x.attendu)}</b></small><small>${e(m.qs[k].x)}</small>${m.qs[k].tr?`<small class="trd">${e(m.qs[k].tr)}</small>`:''}</div>`).join('')}</div></div>`;
 h+=`<p class="save">${e(S.saving||'')}</p><div class="bk"><button class="btn green" data-act="lobby"><span>Retour à l'accueil</span></button><button class="btn" data-act="jouer"><span>Rejouer</span></button></div></div>`;
 if(S.showArena)h+=`<div class="ov"><div class="fr gem"><div class="in p"><p class="lbl">Nouvelle arène</p><img src="${ile(aA)}" alt=""><h2 class="metal">${e(aA.nom)}</h2><p>Tu es maintenant <b>${e(aA.rang)}</b> !</p><button class="btn" data-act="closeov"><span>Continuer</span></button></div></div></div>`;
 return h}
// --- aiguillage : quels écrans passent par la nouvelle interface
const ECRANS={results:resultats,lobby:accueil,parcours,jouer:matiere,match:question,salle:()=>lecons(false),lecon:()=>lecons(true),progres,profil};
// l'ancienne interface remet sa classe cx-v2 sur <body> : on la retire tant que la nouvelle est affichée
new MutationObserver(()=>{const c=document.body.classList;if(c.contains('cv-on')&&(c.contains('cx-v2')||c.contains('v8')||c.contains('cortex-app')))c.remove('cx-v2','v8','cortex-app')}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
window.CV={ecrans:ECRANS,gere:s=>!!ECRANS[s],rendre:s=>ECRANS[s](),pref};

// --- actions propres à la nouvelle interface (capturées avant le gestionnaire principal)
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act="parcours"],[data-act="progres"],[data-cvsel],[data-cvuniv],[data-cvtype],[data-cvtrain],[data-cvcell]');if(!b)return;
 ev.stopPropagation();ev.preventDefault();const d=b.dataset;
 if(d.act==='parcours'){S.screen='parcours';render()}
 else if(d.act==='progres'){S.screen='progres';render()}
 else if(d.cvsel){S.cvSel=d.cvsel;render({preserveScroll:true})}
 else if(d.cvuniv){pref.univers=d.cvuniv;savePref();render({preserveScroll:true})}
 else if(d.cvtype){pref.type=d.cvtype;savePref();render({preserveScroll:true})}
 else if(d.cvtrain){pref.type=d.cvtrain;savePref();startMode(MODES.find(m=>m.id==='ranked'))}
 else if(d.cvcell){const [id,t]=d.cvcell.split('|');pref.type=t;savePref();startNotion(id)}
},true);
})();
