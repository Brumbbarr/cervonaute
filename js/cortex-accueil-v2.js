(function(root){
 const U=root.CortexUI,E=root.CortexCards.escape,I=U.icon,header=U.header;
 const scene=n=>'assets/cortex-ui/creatif/region-'+n+(n===1?'':'-v2')+'.webp';
 const pad=n=>String(n).padStart(2,'0');
 const serie=()=>{try{return root.stats().serie||0}catch(_){return 0}};

 U.header=c=>c.screen!=='lobby'?header(c):'';
 // Navigation flottante V2 sur tous les écrans (bouton central = accueil).
 const cur=(screen,id)=>screen===id||(screen==='lecon'&&id==='salle')||(screen==='collection'&&id==='profil');
 const tab=(screen,id,ic,label)=>`<button data-act="${id}"${cur(screen,id)?' aria-current="page"':''}>${I(ic,22)}<span>${label}</span></button>`;
 U.nav=screen=>`<nav class="cx2-nav" aria-label="Navigation principale">
  ${tab(screen,'salle','book','Étudier')}${tab(screen,'labo','lab','Le labo')}
  <button class="cx2-nav-center" data-act="lobby"${screen==='lobby'?' aria-current="page"':''} aria-label="Accueil">${I('compass',26)}</button>
  ${tab(screen,'jouer','crystal','Explorer')}${tab(screen,'profil','user','Carnet')}
 </nav>`;
 document.body.classList.add('cx-v2');
 document.addEventListener('DOMContentLoaded',()=>document.body.classList.add('cx-v2'));

 U.accueil=c=>{
  const q=c.quest,n=c.region.n,next=c.nextRegion;
  const progress=next?Math.round(100*Math.max(0,Math.min(1,(c.points-c.region.min)/Math.max(1,next.min-c.region.min)))):100;
  const left=next?Math.max(0,Math.ceil(next.min-c.points)):0,days=serie();
  const reward=q.claimed?'<span class="cx2-claimed">Récompense récupérée</span>'
   :q.done>=q.goal?'<button class="cx2-reward" data-act="claim">Récupérer ma récompense</button>':'';
  return `<main class="cx2-home">
   <header class="cx2-top">
    <div class="cx2-brand"><img src="assets/cortex-ui/logo-cervonaute.svg" alt="" width="36" height="36">Cervonaute</div>
    <button class="cx2-profile" data-act="profil"><img src="assets/cortex-ui/monogramme-cervonaute.svg" alt="" width="36" height="36"><span><strong>Salut ${E(c.name)}</strong><small>${E(c.rankLabel)} · ${c.points} pts</small></span></button>
    ${days?`<span class="cx2-streak" aria-label="Série de ${days} jours">${flame()}${days} j</span>`:''}
   </header>
   ${c.error?`<p class="cortex-notice" role="status">${E(c.error)}</p>`:''}${!c.ready?'<p class="cortex-notice" role="status">Chargement de ta progression…</p>':''}
   <section class="cx2-hero" aria-labelledby="cx2-region">
    <img class="cx2-landscape" src="${scene(n)}" alt="" width="1400" height="788" fetchpriority="high">
    <div class="cx2-hero-copy">
     <span class="cx2-eyebrow">Région ${n} du Cortex</span>
     <h1 id="cx2-region">${E(c.region.nom)}</h1>
     <div class="cx2-route">
      <progress aria-label="Progression dans cette région" value="${progress}" max="100"></progress>
      <p>${next?`Encore <b>${left} pts</b> avant ${E(next.nom)}`:'Toutes les régions sont ouvertes'}</p>
     </div>
     <div class="cx2-hero-actions">
      <button class="cx2-explore" data-act="jouer">Explorer ${I('arrow',20)}</button>
      <button class="cx2-atlas" data-v2-map>${I('compass',20)} Carte du Cortex</button>
     </div>
    </div>
   </section>
   <section class="cx2-board" aria-label="Activités du jour">
    <div class="cx2-activity cx2-mission">
     <button data-notion="${E(q.id)}">${I('compass',22)}<span><small>Mission du jour · ${q.done}/${q.goal}</small><strong>${E(c.questName||'Notion du jour')}</strong></span>${I('arrow',18)}</button>
     ${reward}
    </div>
    <div class="cx2-activity cx2-daily"><button data-mode="warm">${I('star',22)}<span><small>Objectif du jour · ${c.today}/${c.goal}</small><strong>Révision express</strong></span>${I('arrow',18)}</button></div>
    <div class="cx2-activity cx2-lab"><button data-act="labo">${I('lab',22)}<span><small>${c.ownedCount}/24 artefacts</small><strong>Le labo</strong></span>${I('arrow',18)}</button></div>
   </section>
   <footer class="cx2-foot">
    <button data-act="salle">${I('book',18)} Salle d’étude</button>
    <button data-act="professeur">Professeur B</button>
    ${c.palier?`<button data-act="serie" data-palier="${c.palier}">${I('star',18)} Récompense de série · ${c.palier} jours</button>`:''}
   </footer>
  </main>`;};

 function flame(){return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3-3z"/></svg>';}

 function carte(){const c=root.cortexContext(),cur=c.regionIndex;const align=['flex-start','center','flex-end','center'];
  return `<dialog class="cx2-map" aria-labelledby="cx2-map-title"><div class="cx2-map-head"><div><span class="cx2-eyebrow">Carte du Cortex</span><h2 id="cx2-map-title">9 régions à explorer</h2></div><button class="cx2-round" data-close-dialog aria-label="Fermer la carte">${I('close',18)}</button></div>
  <ol class="cx2-path">${root.ARENES.map((a,i)=>{const st=i<cur?'done':i===cur?'here':'locked';return `<li class="cx2-step is-${st}" style="align-self:${align[i%4]}"><span class="cx2-step-img"><img src="${scene(i+1)}" alt="" width="1400" height="788" loading="lazy">${st==='locked'?`<i class="cx2-lock">${lock()}</i>`:''}<em>${st==='here'?'Tu es ici':st==='done'?'Explorée':'Région '+pad(i+1)}</em></span><strong>${E(a.nom)}</strong><small>${a.min} pts</small></li>`;}).join('')}</ol></dialog>`;}
 function lock(){return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';}

 document.addEventListener('click',e=>{const b=e.target.closest('[data-v2-map]');if(!b||typeof root.ouvrirDialogue!=='function')return;root.ouvrirDialogue(carte(),b);const here=document.querySelector('.cx2-map .is-here');if(here)here.scrollIntoView({block:'center'});});
})(window);
