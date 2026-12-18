// Générateurs d'anglais (suite) : notions qui n'en avaient pas. S'ajoutent à window.GEN.
// Chaque question porte d (ancienne échelle 1-3) et v (difficulté sur 5).
(function () {
  const R = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const D = (v) => (v <= 2 ? 1 : v === 3 ? 2 : 3);
  const mc = (n, v, q, opts, good, x, tr, ex) => { const o = shuffle(opts); const r = { n, d: D(v), v, t: 'mc', q, o, a: o.indexOf(good), x, tr, gen: true, k: n + '|' + q + '|' + good }; if (ex) r.xo = o.map((w) => ex[w] || ''); return r; };
  const fill = (n, v, q, ans, x, tr, xc) => ({ n, d: D(v), v, t: 'fill', q, a: ans, x, tr, xc, gen: true, k: n + '|' + q });
  const G = window.GEN = window.GEN || {};

  // ---------- Be et have got
  const SUJ = [['I', 'Je', 'am', 'have', 'j\''], ['You', 'Tu', 'are', 'have', 'tu '], ['He', 'Il', 'is', 'has', 'il '], ['She', 'Elle', 'is', 'has', 'elle '], ['We', 'Nous', 'are', 'have', 'nous '], ['They', 'Ils', 'are', 'have', 'ils '], ['My boss', 'Mon chef', 'is', 'has', 'mon chef '], ['Our clients', 'Nos clients', 'are', 'have', 'nos clients ']];
  const ETAT = [['hungry', 'avoir faim'], ['thirsty', 'avoir soif'], ['cold', 'avoir froid'], ['hot', 'avoir chaud'], ['right', 'avoir raison'], ['wrong', 'avoir tort'], ['afraid', 'avoir peur'], ['late', 'être en retard'], ['tired', 'être fatigué']];
  const BIEN = [['a car', 'une voiture'], ['two children', 'deux enfants'], ['a big office', 'un grand bureau'], ['a meeting at 3', 'une réunion à 15 h'], ['a new laptop', 'un nouvel ordinateur'], ['blue eyes', 'les yeux bleus']];
  G['be-have'] = () => {
    const [s, sfr, be, hv] = R(SUJ), k = R(['be', 'have', 'etat', 'neg', 'age']);
    const exBe = { am: 'am va seulement avec I.', is: 'is va avec he, she, it ou un nom singulier.', are: 'are va avec you, we, they ou un pluriel.' };
    if (k === 'be') { const [e] = R(ETAT.slice(6)); return mc('be-have', 1, `${s} ___ ${e}.`, ['am', 'is', 'are'], be, `${s} → ${be}.`, `${sfr} : ${e}.`, exBe); }
    if (k === 'have') { const [b, bfr] = R(BIEN); return mc('be-have', 2, `${s} ___ got ${b}.`, ['have', 'has', 'is'], hv, `${s} → ${hv} got.`, `${sfr} : ${bfr}.`, { have: 'have got avec I, you, we, they ou un pluriel.', has: 'has got avec he, she, it ou un nom singulier.', is: 'be ne sert pas à posséder.' }); }
    if (k === 'etat') { const [e, efr] = R(ETAT.slice(0, 7)); return mc('be-have', 3, `Comment dit-on « ${efr} » avec ${s} ?`, [`${s} ${be} ${e}.`, `${s} ${hv} ${e}.`, `${s} ${hv} got ${e}.`], `${s} ${be} ${e}.`, `${efr} se dit avec be : be ${e}.`, `${s} ${be} ${e}.`, { [`${s} ${be} ${e}.`]: `be ${e} : en anglais on « est » ${e}.`, [`${s} ${hv} ${e}.`]: 'calque du français : avoir ≠ have ici.', [`${s} ${hv} got ${e}.`]: 'have got = posséder, pas un état.' }); }
    if (k === 'neg') { const neg = { am: '\'m not', is: 'isn\'t', are: 'aren\'t' }[be]; const [e] = R(ETAT); return fill('be-have', 3, `Mets à la forme négative (contractée) : "${s} ${be} ${e}." → "${s} ___ ${e}."`, [neg, be + ' not'], `Négation de be : ${be} not.`, `${sfr} : négatif.`, 'Pourquoi pas « don\'t / doesn\'t » ? Avec be, on ajoute simplement not.'); }
    const age = 18 + Math.floor(Math.random() * 40);
    const AV = { 'Je': 'J\'ai', 'Tu': 'Tu as', 'Il': 'Il a', 'Elle': 'Elle a', 'Nous': 'Nous avons', 'Ils': 'Ils ont', 'Mon chef': 'Mon chef a', 'Nos clients': 'Nos clients ont' };
    return fill('be-have', 4, `Traduis : « ${AV[sfr]} ${age} ans. »`, [`${s} ${be} ${age}`, `${s} ${be} ${age} years old`, `${s} ${be} ${age}.`, `${s} ${be} ${age} years old.`], 'L\'âge se dit avec be.', `${s} ${be} ${age}.`, 'Pourquoi pas « have … years » ? L\'âge se dit avec be.');
  };

  // ---------- Pronoms et possessifs
  const PERS = [['I', 'me', 'my', 'mine', 'myself', 'je', 'moi', 'mon'], ['you', 'you', 'your', 'yours', 'yourself', 'tu', 'toi', 'ton'], ['he', 'him', 'his', 'his', 'himself', 'il', 'lui', 'son (à lui)'], ['she', 'her', 'her', 'hers', 'herself', 'elle', 'elle', 'son (à elle)'], ['we', 'us', 'our', 'ours', 'ourselves', 'nous', 'nous', 'notre'], ['they', 'them', 'their', 'theirs', 'themselves', 'ils', 'eux', 'leur']];
  const OBJ = [['phone', 'téléphone'], ['car', 'voiture'], ['laptop', 'ordinateur'], ['office', 'bureau'], ['bag', 'sac'], ['keys', 'clés']];
  G['pronoms'] = () => {
    const p = R(PERS), [o, ofr] = R(OBJ), k = R(['comp', 'poss', 'pron', 'refl']);
    const uniq = (l) => l.filter((x, i) => l.indexOf(x) === i);
    if (k === 'comp') return mc('pronoms', 2, `Can you call ___ tomorrow? (${p[6]})`, uniq([p[1], p[0], p[2], p[3]]), p[1], 'Après un verbe → pronom complément.', `Tu peux appeler ${p[6]} demain ?`, { [p[1]]: 'complément après call.', [p[0]]: 'pronom sujet, pas complément.', [p[2]]: 'possessif : il faut un nom après.', [p[3]]: 'pronom possessif (le mien…).' });
    if (k === 'poss') return mc('pronoms', 2, `This is ___ ${o}. (${p[7]})`, uniq([p[2], p[1], p[3], p[0]]), p[2], 'Devant un nom → adjectif possessif.', `C'est ${p[7]} ${ofr}.`, { [p[2]]: 'possessif + nom.', [p[1]]: 'pronom complément, pas possessif.', [p[3]]: 'pronom possessif : jamais suivi d\'un nom.', [p[0]]: 'pronom sujet.' });
    if (k === 'pron') return fill('pronoms', 3, `Complète avec un pronom possessif : "This ${o} belongs to ${p[1]}. It's ___."`, [p[3]], `Sans nom après → ${p[3]}.`, `Ce ${ofr} est à ${p[6]}.`, `Pourquoi pas « ${p[2]} » ? Sans nom après, on emploie le pronom possessif.`);
    return fill('pronoms', 4, `Complète avec un pronom réfléchi : "${p[0][0].toUpperCase() + p[0].slice(1)} hurt ___ at work."`, [p[4]], `Action sur soi-même → ${p[4]}.`, ({ je: 'Je me suis blessé', tu: 'Tu t\'es blessé', il: 'Il s\'est blessé', elle: 'Elle s\'est blessée', nous: 'Nous nous sommes blessés', ils: 'Ils se sont blessés' })[p[5]] + ' au travail.', `Le « se » français devient ${p[4]}.`);
  };

  // ---------- Démonstratifs
  const DEM = [['book', 'books', 'livre', 'livres'], ['client', 'clients', 'client', 'clients'], ['file', 'files', 'dossier', 'dossiers'], ['shoe', 'shoes', 'chaussure', 'chaussures'], ['report', 'reports', 'rapport', 'rapports'], ['chair', 'chairs', 'chaise', 'chaises']];
  G['demonstratifs'] = () => {
    const [s, pl, fs, fp] = R(DEM), pres = R([true, false]), plur = R([true, false]);
    const good = pres ? (plur ? 'these' : 'this') : (plur ? 'those' : 'that');
    const ex = { this: 'singulier, proche.', these: 'pluriel, proche.', that: 'singulier, loin.', those: 'pluriel, loin.' };
    return mc('demonstratifs', plur ? 2 : 1, (pres ? `Look at ___ ${plur ? pl : s} here.` : `Can you see ___ ${plur ? pl : s} over there?`), ['this', 'these', 'that', 'those'], good, `${plur ? 'Pluriel' : 'Singulier'} et ${pres ? 'proche (here)' : 'loin (over there)'} → ${good}.`, `${pres ? 'Regarde' : 'Tu vois'} ${plur ? 'ces ' + fp : 'ce ' + fs} ${pres ? 'ici' : 'là-bas'} ?`, ex);
  };

  // ---------- Verbes d'état
  const ETATV = [['know', 'knows', 'the answer', 'connaître la réponse'], ['like', 'likes', 'this idea', 'aimer cette idée'], ['need', 'needs', 'more time', 'avoir besoin de plus de temps'], ['understand', 'understands', 'the problem', 'comprendre le problème'], ['want', 'wants', 'a discount', 'vouloir une remise'], ['believe', 'believes', 'you', 'te croire'], ['own', 'owns', 'two shops', 'posséder deux magasins']];
  G['verbes-etat'] = () => {
    const [b, s, o, fr] = R(ETATV), [su, p3] = R([['I', false], ['She', true], ['We', false], ['My boss', true]]);
    const good = p3 ? s : b;
    return mc('verbes-etat', R([2, 3]), `${su} ___ ${o} right now.`, [good, `${p3 ? 'is' : su === 'I' ? 'am' : 'are'} ${b}ing`, p3 ? b : s], good, `${b} est un verbe d'état : présent simple, même avec « right now ».`, `${su} : ${fr} (en ce moment).`, { [good]: 'verbe d\'état → présent simple.', [`${p3 ? 'is' : su === 'I' ? 'am' : 'are'} ${b}ing`]: 'les verbes d\'état ne se mettent pas au continu.', [p3 ? b : s]: p3 ? 'il manque le -s de la 3e personne.' : 'pas de -s ici.' });
  };

  // ---------- Plus-que-parfait
  const PQP = [['leave', 'left', 'partir', 'parti'], ['finish', 'finished', 'finir', 'fini'], ['send', 'sent', 'envoyer', 'envoyé'], ['eat', 'eaten', 'manger', 'mangé'], ['sign', 'signed', 'signer', 'signé'], ['see', 'seen', 'voir', 'vu'], ['start', 'started', 'commencer', 'commencé']];
  G['plu-perfect'] = () => {
    const [b, pp, , ppfr] = R(PQP), k = R(['mc', 'fill', 'neg']);
    if (k === 'mc') return mc('plu-perfect', 3, `When I arrived, they ___ already ___.`, [`had / ${pp}`, `have / ${pp}`, `were / ${b}ing`], `had / ${pp}`, 'Action antérieure à une autre action passée → had + participe passé.', `Quand je suis arrivé, ils avaient déjà ${ppfr}.`, { [`had / ${pp}`]: 'antériorité dans le passé → had + participe.', [`have / ${pp}`]: 'present perfect : lien avec le présent, pas avec un passé.', [`were / ${b}ing`]: 'prétérit continu = action en cours, pas terminée avant.' });
    if (k === 'fill') return fill('plu-perfect', 4, `Conjugue : "By the time the meeting started, she ___ (${b}) the report."`, [`had ${pp}`, `'d ${pp}`], `Had + ${pp}.`, `Quand la réunion a commencé, elle avait ${ppfr} le rapport.`, 'Action finie avant une autre action passée → had + participe passé.');
    return fill('plu-perfect', 5, `Conjugue à la forme négative : "We ___ (never / ${b}) anything like that before."`, [`had never ${pp}`, `'d never ${pp}`], `Had never + ${pp}.`, `Nous n'avions jamais rien ${ppfr} de tel auparavant.`, 'Never se place entre had et le participe passé.');
  };

  // ---------- Anglais pro : lexique
  const LX = {
    'lx-client': [['customer', 'client'], ['complaint', 'réclamation'], ['refund', 'remboursement'], ['follow up', 'relancer'], ['appointment', 'rendez-vous'], ['satisfaction survey', 'enquête de satisfaction'], ['loyal customer', 'client fidèle'], ['to deal with', 'traiter, gérer'], ['to call back', 'rappeler']],
    'lx-produit': [['quote', 'devis'], ['lead time', 'délai de livraison'], ['warranty', 'garantie'], ['delivery', 'livraison'], ['stock', 'stock'], ['invoice', 'facture'], ['purchase order', 'bon de commande'], ['discount', 'remise'], ['features', 'caractéristiques']],
    'lx-arguments': [['reliable', 'fiable'], ['cost-effective', 'rentable'], ['user-friendly', 'facile à utiliser'], ['durable', 'résistant, durable'], ['to save money', 'faire des économies'], ['competitive price', 'prix compétitif'], ['to meet your needs', 'répondre à vos besoins'], ['hassle-free', 'sans tracas'], ['tailor-made', 'sur mesure']]
  };
  const PIEGES = { 'devis': 'device', 'délai de livraison': 'delay', 'relancer': 'relaunch', 'facture': 'facture', 'remise': 'remittance', 'rentable': 'rentable', 'résistant, durable': 'resistant' };
  Object.keys(LX).forEach((n) => {
    G[n] = () => {
      const L = LX[n], [en, fr] = R(L), k = R(['enfr', 'fren', 'fill']);
      const autres = shuffle(L.filter((x) => x[0] !== en)).slice(0, 3);
      if (k === 'enfr') return mc(n, 2, `Que veut dire « ${en} » ?`, [fr, ...autres.map((x) => x[1])], fr, `${en} = ${fr}.`, `${en} = ${fr}`);
      if (k === 'fren') { const opts = [en, ...autres.slice(0, 2).map((x) => x[0])]; if (PIEGES[fr] && !opts.includes(PIEGES[fr])) opts.push(PIEGES[fr]); else opts.push(autres[2][0]); return mc(n, PIEGES[fr] ? 4 : 3, `Comment dit-on « ${fr} » en anglais pro ?`, opts, en, `${fr} = ${en}.` + (PIEGES[fr] ? ` Attention au faux ami « ${PIEGES[fr]} ».` : ''), `${fr} = ${en}`); }
      return fill(n, 4, `Traduis en anglais : « ${fr} »`, [en, en.replace(/^to /, '')], `${fr} = ${en}.`, `${fr} = ${en}`, PIEGES[fr] ? `Faux ami : « ${PIEGES[fr]} » ne veut pas dire ${fr}.` : '');
    };
  });
})();
