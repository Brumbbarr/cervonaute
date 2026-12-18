// Générateurs d'anglais A2 → B2. S'ajoutent à window.GEN. Chaque question porte d (1-3) et v (1-5).
(function () {
  const R = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (l) => l.filter((x, i) => x && l.indexOf(x) === i);
  const D = (v) => (v <= 2 ? 1 : v === 3 ? 2 : 3);
  const mc = (n, v, q, opts, good, x, tr, ex) => { const o = shuffle(uniq(opts)); const r = { n, d: D(v), v, t: 'mc', q, o, a: o.indexOf(good), x, tr, gen: true, k: n + '|' + q + '|' + good }; if (ex) r.xo = o.map((w) => ex[w] || ''); return r; };
  const fill = (n, v, q, ans, x, tr, xc) => ({ n, d: D(v), v, t: 'fill', q, a: ans, x, tr, xc: xc || '', gen: true, k: n + '|' + q });
  const G = window.GEN = window.GEN || {};
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  // Verbes : base, prétérit, participe, -ing, français (infinitif), participe français, régulier ?
  const V = [
    ['go', 'went', 'gone', 'going', 'aller', 'allé', 0], ['buy', 'bought', 'bought', 'buying', 'acheter', 'acheté', 0], ['write', 'wrote', 'written', 'writing', 'écrire', 'écrit', 0],
    ['take', 'took', 'taken', 'taking', 'prendre', 'pris', 0], ['see', 'saw', 'seen', 'seeing', 'voir', 'vu', 0], ['eat', 'ate', 'eaten', 'eating', 'manger', 'mangé', 0],
    ['speak', 'spoke', 'spoken', 'speaking', 'parler', 'parlé', 0], ['break', 'broke', 'broken', 'breaking', 'casser', 'cassé', 0], ['choose', 'chose', 'chosen', 'choosing', 'choisir', 'choisi', 0],
    ['send', 'sent', 'sent', 'sending', 'envoyer', 'envoyé', 0], ['build', 'built', 'built', 'building', 'construire', 'construit', 0], ['bring', 'brought', 'brought', 'bringing', 'apporter', 'apporté', 0],
    ['teach', 'taught', 'taught', 'teaching', 'enseigner', 'enseigné', 0], ['think', 'thought', 'thought', 'thinking', 'penser', 'pensé', 0], ['forget', 'forgot', 'forgotten', 'forgetting', 'oublier', 'oublié', 0],
    ['steal', 'stole', 'stolen', 'stealing', 'voler', 'volé', 0], ['give', 'gave', 'given', 'giving', 'donner', 'donné', 0], ['drive', 'drove', 'driven', 'driving', 'conduire', 'conduit', 0],
    ['fly', 'flew', 'flown', 'flying', 'voler (en avion)', 'volé', 0], ['begin', 'began', 'begun', 'beginning', 'commencer', 'commencé', 0], ['find', 'found', 'found', 'finding', 'trouver', 'trouvé', 0],
    ['sell', 'sold', 'sold', 'selling', 'vendre', 'vendu', 0], ['pay', 'paid', 'paid', 'paying', 'payer', 'payé', 0], ['leave', 'left', 'left', 'leaving', 'partir', 'parti', 0],
    ['work', 'worked', 'worked', 'working', 'travailler', 'travaillé', 1], ['call', 'called', 'called', 'calling', 'appeler', 'appelé', 1], ['finish', 'finished', 'finished', 'finishing', 'finir', 'fini', 1],
    ['repair', 'repaired', 'repaired', 'repairing', 'réparer', 'réparé', 1], ['clean', 'cleaned', 'cleaned', 'cleaning', 'nettoyer', 'nettoyé', 1], ['deliver', 'delivered', 'delivered', 'delivering', 'livrer', 'livré', 1]
  ];
  const IRR = V.filter((v) => !v[6]);
  const TR = V.filter((v) => ['buy','write','take','see','eat','break','choose','send','build','bring','forget','steal','give','find','sell','pay','finish','repair','clean','deliver','call','teach'].includes(v[0]));
  const SU = [['I', 'was', 'have', 'je'], ['you', 'were', 'have', 'tu'], ['he', 'was', 'has', 'il'], ['she', 'was', 'has', 'elle'], ['we', 'were', 'have', 'nous'], ['they', 'were', 'have', 'ils']];

  // ---------- Verbes irréguliers
  G['irreguliers'] = () => {
    const [b, p, pp, , fr] = R(IRR), k = R(['pret', 'pp', 'fillp', 'fillpp']);
    const faux = b.endsWith('e') ? b + 'd' : b + 'ed';
    if (k === 'pret') return mc('irreguliers', 2, `Prétérit de « ${b} » (${fr}) :`, [p, faux, pp === p ? b + 's' : pp, b], p, `${b} – ${p} – ${pp}.`, fr, { [p]: `${b} – ${p} – ${pp}.`, [faux]: `${b} est irrégulier : pas de -ed.`, [pp]: 'c\'est le participe passé, pas le prétérit.', [b]: 'c\'est la base verbale.', [b + 's']: 'c\'est le présent (3e personne).' });
    if (k === 'pp') return mc('irreguliers', 3, `Participe passé de « ${b} » (${fr}) :`, [pp, faux, p === pp ? b + 'ing' : p, b], pp, `${b} – ${p} – ${pp}.`, fr, { [pp]: `${b} – ${p} – ${pp}.`, [faux]: 'verbe irrégulier.', [p]: 'c\'est le prétérit.', [b]: 'c\'est la base verbale.', [b + 'ing']: 'c\'est la forme en -ing.' });
    if (k === 'fillp') return fill('irreguliers', 3, `Écris le prétérit de « ${b} » (${fr}) :`, [p], `${b} – ${p} – ${pp}.`, fr, `${b} est irrégulier.`);
    return fill('irreguliers', 4, `Écris le participe passé de « ${b} » (${fr}) :`, [pp], `${b} – ${p} – ${pp}.`, fr, `${b} est irrégulier.`);
  };

  // ---------- Prétérit continu
  const LONG = [['cook', 'cooking', 'cuisinait'], ['watch TV', 'watching TV', 'regardait la télé'], ['sleep', 'sleeping', 'dormait'], ['drive home', 'driving home', 'rentrait en voiture'], ['work', 'working', 'travaillait'], ['have lunch', 'having lunch', 'déjeunait']];
  const COURT = [['the phone rang', 'le téléphone a sonné'], ['the boss arrived', 'le chef est arrivé'], ['the lights went out', 'les lumières se sont éteintes'], ['someone knocked', 'quelqu\'un a frappé']];
  G['preterit-continu'] = () => {
    const [s, be, , sfr] = R(SU), [base, ing, lfr] = R(LONG), [c, cfr] = R(COURT);
    const autre = be === 'was' ? 'were' : 'was', v1 = ing.split(' ')[0], rest = ing.split(' ').slice(1).join(' ');
    const tr = `${cap(sfr)} ${lfr} quand ${cfr}.`;
    if (R([true, false])) return mc('preterit-continu', 2, `${cap(s)} ___ ${rest} when ${c}.`.replace(/\s+/g, ' '), [`${be} ${v1}`, `${autre} ${v1}`, `${be} ${base.split(' ')[0]}`], `${be} ${v1}`, `Action longue interrompue → ${be} + -ing.`, tr, { [`${be} ${v1}`]: 'action en cours → prétérit continu.', [`${autre} ${v1}`]: `avec ${s} : ${be}.`, [`${be} ${base.split(' ')[0]}`]: 'il faut la forme en -ing.' });
    return fill('preterit-continu', 3, `Conjugue au prétérit continu : "${cap(s)} ___ (${base.split(' ')[0]}) ${rest} when ${c}."`.replace(/\s+/g, ' '), [`${be} ${v1}`], `${be} ${v1}.`, tr, 'Action longue interrompue → was / were + -ing.');
  };

  // ---------- Comparatifs
  const ADJ = [['cheap', 'cheaper', 'the cheapest', 'bon marché', 1], ['fast', 'faster', 'the fastest', 'rapide', 1], ['big', 'bigger', 'the biggest', 'grand', 1], ['hot', 'hotter', 'the hottest', 'chaud', 1], ['happy', 'happier', 'the happiest', 'heureux', 1], ['easy', 'easier', 'the easiest', 'facile', 1], ['good', 'better', 'the best', 'bon', 2], ['bad', 'worse', 'the worst', 'mauvais', 2], ['far', 'further', 'the furthest', 'loin', 2], ['expensive', 'more expensive', 'the most expensive', 'cher', 0], ['interesting', 'more interesting', 'the most interesting', 'intéressant', 0], ['difficult', 'more difficult', 'the most difficult', 'difficile', 0], ['comfortable', 'more comfortable', 'the most comfortable', 'confortable', 0]];
  const CHOSE = [['This hotel', 'the other one', 'Cet hôtel', 'l\'autre'], ['My new phone', 'my old one', 'Mon nouveau téléphone', 'l\'ancien'], ['This route', 'that one', 'Ce trajet', 'celui-là']];
  G['comparatifs'] = () => {
    const [a, c, s, fr, t] = R(ADJ), [x, y, xfr, yfr] = R(CHOSE), k = R(['comp', 'sup', 'fill']);
    const fauxC = t ? 'more ' + a : a + 'er', fauxS = t ? 'the most ' + a : 'the ' + a + 'est';
    if (k === 'comp') return mc('comparatifs', t === 2 ? 3 : 2, `${x} is ___ than ${y}.`, [c, fauxC, s.replace('the ', ''), a], c, `Comparatif de ${a} : ${c}.`, `${xfr} est plus ${fr} que ${yfr}.`, { [c]: t === 2 ? 'comparatif irrégulier.' : t ? 'adjectif court → -er.' : 'adjectif long → more.', [fauxC]: t === 2 ? 'comparatif irrégulier.' : t ? 'adjectif court : -er, pas more.' : 'adjectif long : more, pas -er.', [s.replace('the ', '')]: 'superlatif, pas comparatif.', [a]: 'il faut la forme comparative.' });
    if (k === 'sup') return mc('comparatifs', t === 2 ? 3 : 2, `It's ___ option of all.`, [s, fauxS, c, a], s, `Superlatif de ${a} : ${s}.`, `C'est l'option la plus ${fr} de toutes.`, { [s]: 'superlatif correct.', [fauxS]: t === 2 ? 'superlatif irrégulier.' : t ? 'adjectif court : -est.' : 'adjectif long : the most.', [c]: 'comparatif, pas superlatif.', [a]: 'il faut le superlatif.' });
    return fill('comparatifs', t === 0 ? 3 : 4, `Écris le comparatif de « ${a} » (${fr}) :`, [c], `${a} → ${c}.`, `plus ${fr}`, t === 2 ? 'Comparatif irrégulier.' : t ? 'Adjectif court : -er (doublement ou y → ier si besoin).' : 'Adjectif long : more + adjectif.');
  };

  // ---------- Quantité
  const DEN = [['people', 'gens'], ['chairs', 'chaises'], ['emails', 'mails'], ['customers', 'clients'], ['mistakes', 'erreurs']];
  const IND = [['time', 'temps'], ['money', 'argent'], ['water', 'eau'], ['information', 'informations'], ['work', 'travail'], ['advice', 'conseils']];
  G['quantite'] = () => {
    const k = R(['how', 'few', 'too']);
    if (k === 'how') { const d = R([true, false]), [w, fr] = d ? R(DEN) : R(IND); return mc('quantite', 2, `How ___ ${w} do you need?`, ['many', 'much', 'lot of', 'few'], d ? 'many' : 'much', d ? `${w} est dénombrable → many.` : `${w} est indénombrable → much.`, `De combien de ${fr} as-tu besoin ?`, { many: 'many + dénombrable pluriel.', much: 'much + indénombrable.', 'lot of': 'il faut a lot of, et pas après how.', few: 'few = peu.' }); }
    if (k === 'few') { const d = R([true, false]), [w, fr] = d ? R(DEN) : R(IND); return mc('quantite', 3, `There are only ___ ${w}, it's not enough. (peu de)`.replace('There are', d ? 'There are' : 'There is'), ['few', 'little', 'a few', 'a little'], d ? 'few' : 'little', d ? 'Peu (dénombrable, sens négatif) → few.' : 'Peu (indénombrable, sens négatif) → little.', `Il y a peu de ${fr}, ce n'est pas assez.`, { few: 'dénombrable, sens négatif.', little: 'indénombrable, sens négatif.', 'a few': 'sens positif (quelques).', 'a little': 'sens positif (un peu).' }); }
    const d = R([true, false]), [w, fr] = d ? R(DEN) : R(IND);
    return fill('quantite', 3, `Complète avec much ou many : "There's too ___ ${w}."`.replace("There's", d ? "There are" : "There's"), [d ? 'many' : 'much'], `Too ${d ? 'many' : 'much'} ${w}.`, `Il y a trop de ${fr}.`, d ? `${w} est dénombrable → many.` : `${w} est indénombrable → much.`);
  };

  // ---------- Modaux 1
  const OBL = [['wear a helmet', 'porter un casque', 'must'], ['smoke here', 'fumer ici', 'mustn\'t'], ['come tomorrow, it\'s a holiday', 'venir demain, c\'est férié', 'don\'t have to'], ['see a doctor, you look ill', 'voir un médecin, tu as l\'air malade', 'should']];
  G['modaux-1'] = () => {
    const [act, fr, good] = R(OBL), k = R(['mc', 'fill']);
    const ex = { must: 'obligation.', 'mustn\'t': 'interdiction.', 'don\'t have to': 'pas obligé.', should: 'conseil.' };
    if (k === 'mc') return mc('modaux-1', 3, `You ___ ${act}.`, ['must', 'mustn\'t', 'don\'t have to', 'should'], good, `${good} = ${ex[good]}`, `Tu ${good === 'must' ? 'dois' : good === 'mustn\'t' ? 'ne dois pas' : good === 'should' ? 'devrais' : 'n\'es pas obligé de'} ${fr}.`, ex);
    const [b, p, , , vfr] = R(TR);
    return fill('modaux-1', 4, `Mets au passé : "I must ${b} it." → "I ___ ${b} it."`, ['had to'], 'Must n\'a pas de passé : had to.', `J'ai dû ${vfr} ça.`, 'Passé de must → had to.');
  };

  // ---------- Gérondif ou infinitif
  const ING = [['enjoy', 'aimer'], ['finish', 'finir'], ['avoid', 'éviter'], ['mind', 'déranger'], ['suggest', 'proposer'], ['keep', 'continuer']];
  const TO = [['want', 'vouloir'], ['decide', 'décider'], ['hope', 'espérer'], ['need', 'avoir besoin'], ['plan', 'prévoir'], ['promise', 'promettre']];
  G['gerondif-infinitif'] = () => {
    const [b, , , ing, vfr] = R(TR), g = R([true, false]), [vb, fr] = g ? R(ING) : R(TO);
    const s = R(['I', 'We', 'They']);
    const good = g ? ing : 'to ' + b;
    return mc('gerondif-infinitif', R([2, 3]), `${s} ${vb} ___ it.`, [ing, 'to ' + b, b, 'to ' + ing], good, g ? `${vb} + -ing.` : `${vb} + to + base.`, `${vfr} (${fr})`, { [ing]: g ? `${vb} est suivi de -ing.` : `${vb} n'est pas suivi de -ing.`, ['to ' + b]: g ? `${vb} n'est pas suivi de to.` : `${vb} + to + base.`, [b]: 'il manque to ou -ing.', ['to ' + ing]: 'to + -ing ne va pas ici.' });
  };

  // ---------- Adjectifs et adverbes
  const AA = [['careful', 'carefully', 'prudent'], ['quick', 'quickly', 'rapide'], ['quiet', 'quietly', 'calme'], ['easy', 'easily', 'facile'], ['good', 'well', 'bon'], ['bad', 'badly', 'mauvais'], ['polite', 'politely', 'poli'], ['clear', 'clearly', 'clair']];
  G['adj-adv'] = () => {
    const [a, adv, fr] = R(AA), k = R(['adv', 'adj', 'fill']);
    if (k === 'adv') return mc('adj-adv', 2, `She speaks very ___.`, [adv, a, a + 'ness'], adv, `Décrit le verbe → adverbe : ${adv}.`, `Elle parle très ${fr === 'bon' ? 'bien' : fr + 'ment'}.`.replace('prudentment', 'prudemment').replace('mauvaisment', 'mal'), { [adv]: 'adverbe : décrit le verbe.', [a]: 'adjectif : décrit un nom.', [a + 'ness']: 'nom.' });
    if (k === 'adj') return mc('adj-adv', 2, `She is a very ___ person.`, [a, adv, a + 'ness'], a, `Décrit un nom → adjectif : ${a}.`, `C'est une personne très ${fr}.`, { [a]: 'adjectif : décrit person.', [adv]: 'adverbe : décrit un verbe.', [a + 'ness']: 'nom.' });
    return fill('adj-adv', a === 'good' || a === 'easy' ? 4 : 3, `Écris l'adverbe de « ${a} » :`, [adv], `${a} → ${adv}.`, `${fr} → adverbe`, a === 'good' ? 'Irrégulier : good → well.' : a === 'easy' ? 'y → ily.' : '+ ly.');
  };

  // ---------- Passif
  const PASS = [['write', 'wrote', 'written', 'the report', 'le rapport', 'écrit'], ['send', 'sent', 'sent', 'the email', 'le mail', 'envoyé'], ['build', 'built', 'built', 'the bridge', 'le pont', 'construit'], ['repair', 'repaired', 'repaired', 'the car', 'la voiture', 'réparée'], ['clean', 'cleaned', 'cleaned', 'the office', 'le bureau', 'nettoyé'], ['deliver', 'delivered', 'delivered', 'the order', 'la commande', 'livrée'], ['sell', 'sold', 'sold', 'the house', 'la maison', 'vendue'], ['pay', 'paid', 'paid', 'the bill', 'la facture', 'payée'], ['steal', 'stole', 'stolen', 'the bike', 'le vélo', 'volé'], ['check', 'checked', 'checked', 'the files', 'les dossiers', 'vérifiés']];
  G['passif'] = () => {
    const [b, p, pp, o, ofr, ppfr] = R(PASS), t = R(['the bike', 'the bridge', 'the house'].includes(o) ? ['past', 'fut', 'pp'].filter((x) => o !== 'the bike' || x !== 'fut') : ['pres', 'past', 'fut', 'pp']);
    const pl = o === 'the files';
    const forms = pl ? { pres: `are ${pp}`, past: `were ${pp}`, fut: `will be ${pp}`, pp: `have been ${pp}` } : { pres: `is ${pp}`, past: `was ${pp}`, fut: `will be ${pp}`, pp: `has been ${pp}` };
    const quand = { pres: 'every day', past: 'yesterday', fut: 'tomorrow', pp: 'already' };
    const good = forms[t];
    if (R([true, false])) return mc('passif', t === 'pp' ? 4 : 3, `${cap(o)} ___ ${quand[t]}.`.replace(`___ already`, '___') + (t === 'pp' ? ' (déjà fait)' : ''), [good, `${pl ? 'are' : 'is'} ${b.replace(/e$/, '')}ing`, t === 'past' ? `${pl ? 'are' : 'is'} ${pp}` : `${pl ? 'were' : 'was'} ${pp}`, p], good, `Passif : be + participe passé (${pp}).`, `${cap(ofr)} : ${ppfr} (passif).`, { [good]: 'be au bon temps + participe passé.', [p]: 'actif : la chose ne fait pas l\'action.' });
    if (t === 'pres') return fill('passif', 3, `Complète au passif présent : "${cap(o)} ___ (${b}) every day."`, [good], `${cap(o)} ${good}.`, `${ofr} : passif`, 'Is / are + participe passé.');
    const act = { past: p, fut: 'will ' + b, pp: 'have ' + pp }[t];
    return fill('passif', 4, `Mets au passif : "They ${act} ${o}." → "${cap(o)} ___."`, [good], `${cap(o)} ${good}.`, `${ofr} : passif`, 'Be (au même temps) + participe passé.');
  };

  // ---------- Present perfect continu
  const ACT = [['wait', 'waiting', 'attendre'], ['work', 'working', 'travailler'], ['study', 'studying', 'étudier'], ['rain', 'raining', 'pleuvoir'], ['learn English', 'learning English', 'apprendre l\'anglais']];
  G['pp-continu'] = () => {
    const [s, , hv, sfr] = R(SU), [, ing, fr] = R(ACT), durs = ([['for two hours', 'depuis deux heures', 'for'], ['since 9 o\'clock', 'depuis 9 h', 'since'], ['for three years', 'depuis trois ans', 'for'], ['since Monday', 'depuis lundi', 'since']]), dur = ing === 'raining' ? R([durs[0], durs[1]]) : R(durs);
    const sub = ing === 'raining' ? 'It' : cap(s), aux = ing === 'raining' ? 'has' : hv;
    if (R([true, false])) return mc('pp-continu', 3, `${sub} ___ ${ing.split(' ').slice(1).join(' ')} ${dur[0]}.`.replace(/\s+/g, ' '), [`${aux} been ${ing.split(' ')[0]}`, `${aux === 'has' ? 'is' : sub === 'I' ? 'am' : 'are'} ${ing.split(' ')[0]}`, `${aux} ${ing.split(' ')[0].replace('ing', 'ed')}`.replace('studyed', 'studied').replace('raied', 'rained'), ing.split(' ')[0].replace('ing', 's')], `${aux} been ${ing.split(' ')[0]}`, `Depuis + action qui dure → ${aux} been + -ing.`, `${sfr === 'je' ? 'J\'' : cap(sfr) + ' '}… ${fr} ${dur[1]}.`, { [`${aux} been ${ing.split(' ')[0]}`]: 'present perfect continu.', [`${aux === 'has' ? 'is' : sub === 'I' ? 'am' : 'are'} ${ing.split(' ')[0]}`]: 'présent : erreur classique avec « depuis ».' });
    return fill('pp-continu', 4, `Complète avec for ou since : "${sub} ${aux} been ${ing} ___ ${dur[0].replace(/^(for|since) /, '')}."`, [dur[2]], dur[2] === 'for' ? 'For + durée.' : 'Since + point de départ.', `… ${dur[1]}`, dur[2] === 'for' ? 'Une durée → for.' : 'Un point de départ → since.');
  };

  // ---------- Used to
  G['used-to'] = () => {
    const [b, , , ing, fr] = R(V), k = R(['used', 'be', 'q']);
    if (k === 'used') return mc('used-to', 3, `I ___ ${b} a lot, but I stopped.`, [`used to ${b}`, `am used to ${ing}`, `use to ${b}`, `used to ${ing}`], `used to ${b}`, 'Habitude passée terminée → used to + base.', `Avant, je pouvais ${fr} beaucoup, mais j'ai arrêté.`.replace('pouvais ', ''), { [`used to ${b}`]: 'avant, mais plus maintenant.', [`am used to ${ing}`]: 'être habitué (présent).', [`use to ${b}`]: 'à l\'affirmatif : used.', [`used to ${ing}`]: 'used to + base, pas -ing.' });
    if (k === 'be') return mc('used-to', 4, `I'm used to ___ every day now.`, [ing, b, 'to ' + b], ing, 'Be used to + -ing.', `J'ai l'habitude de ${fr} tous les jours.`, { [ing]: 'to est une préposition → -ing.', [b]: 'be used to + -ing.', ['to ' + b]: 'piège : to est déjà là, et c\'est une préposition.' });
    return fill('used-to', 3, `Question : "Did you ___ ${b} when you were young?"`, ['use to'], 'Did … use to (sans d).', `Est-ce que tu avais l'habitude de ${fr} quand tu étais jeune ?`, 'Après did : use to, sans d.');
  };

  // ---------- Conditionnels
  const SI = [['rain', 'rains', 'rained', 'stay at home', 'pleuvoir', 'rester à la maison'], ['have time', 'has time', 'had time', 'help you', 'avoir le temps', 't\'aider'], ['win the lottery', 'wins the lottery', 'won the lottery', 'buy a house', 'gagner au loto', 'acheter une maison'], ['be late', 'is late', 'were late', 'call you', 'être en retard', 't\'appeler'],
    ['snow', 'snows', 'snowed', 'go skiing', 'neiger', 'aller skier'], ['have money', 'has money', 'had money', 'travel', 'avoir de l\'argent', 'voyager'], ['finish early', 'finishes early', 'finished early', 'join you', 'finir tôt', 'te rejoindre'], ['get the job', 'gets the job', 'got the job', 'move to London', 'avoir le poste', 'déménager à Londres'], ['be hungry', 'is hungry', 'were hungry', 'order a pizza', 'avoir faim', 'commander une pizza'], ['need help', 'needs help', 'needed help', 'ask Tom', 'avoir besoin d\'aide', 'demander à Tom']];

  G['conditionnels'] = () => {
    const [, pr3, pret, res] = R(SI), t = R([1, 2]), k = R(['mc', 'fill']);
    const cond = `If it ${t === 1 ? pr3 : pret}`.replace('it has time', 'I have time').replace('it had time', 'I had time').replace('it wins', 'I win').replace('it won', 'I won').replace('it is late', 'I am late').replace('it were late', 'I were late').replace('it has money', 'I have money').replace('it had money', 'I had money').replace('it finishes', 'I finish').replace('it finished', 'I finished').replace('it gets', 'I get').replace('it got', 'I got').replace('it is hungry', 'I am hungry').replace('it were hungry', 'I were hungry').replace('it needs', 'I need').replace('it needed', 'I needed');
    const good = t === 1 ? `will ${res}` : `would ${res}`;
    if (k === 'mc') return mc('conditionnels', t === 1 ? 2 : 3, `${cond}, I ___.`, [`will ${res}`, `would ${res}`, `would to ${res}`, `${res}`], good, t === 1 ? 'If + présent → will (réel).' : 'If + prétérit → would (irréel).', t === 1 ? 'Type 1' : 'Type 2', { [`will ${res}`]: 'type 1 : réel.', [`would ${res}`]: 'type 2 : irréel.', [`would to ${res}`]: 'pas de to après would.', [res]: 'il manque will / would.' });
    return fill('conditionnels', 4, `Complète : "${cond}, I ___ ${res}."`, [t === 1 ? 'will' : 'would', t === 1 ? '\'ll' : '\'d'], t === 1 ? 'Type 1 → will.' : 'Type 2 → would.', t === 1 ? 'Type 1' : 'Type 2', t === 1 ? 'If + présent → will dans l\'autre partie.' : 'If + prétérit → would dans l\'autre partie.');
  };

  // ---------- Conditionnel 3
  G['cond-3'] = () => {
    const [b, , pp, , fr, ppfr] = R(TR), k = R(['mc', 'fill']);
    if (k === 'mc') return mc('cond-3', 4, `If I had known, I ___ it.`.replace('it.', `it.`), [`would have ${pp}`, `would ${b}`, `will have ${pp}`, `had ${pp}`], `would have ${pp}`, 'Type 3 : would have + participe passé.', `Si j'avais su, je l'aurais ${ppfr}.`, { [`would have ${pp}`]: 'regret / hypothèse passée.', [`would ${b}`]: 'type 2 (présent).', [`will have ${pp}`]: 'futur antérieur : hors sujet.', [`had ${pp}`]: 'il manque would.' });
    return fill('cond-3', 5, `Conjugue : "If she ___ (${b}) it, she would have told us." (type 3)`, [`had ${pp}`, `'d ${pp}`], `If + had + ${pp}.`, `Si elle l'avait ${ppfr}, elle nous l'aurait dit.`, 'Partie if du type 3 : plus-que-parfait.');
  };

  // ---------- Modaux au passé
  G['modaux-passe'] = () => {
    const [b, , pp, , fr, ppfr] = R(TR), k = R(['must', 'should', 'cant']);
    const opts = [`must have ${pp}`, `should have ${pp}`, `can't have ${pp}`, `must ${b}`];
    const ex = { [`must have ${pp}`]: 'déduction : a sûrement fait.', [`should have ${pp}`]: 'reproche : aurait dû.', [`can't have ${pp}`]: 'impossible que.', [`must ${b}`]: 'présent : il faut have + participe.' };
    if (k === 'must') return mc('modaux-passe', 4, `He's not here. He ___ already. (déduction : il a sûrement…)`, opts, `must have ${pp}`, 'Déduction sur le passé → must have + participe.', `Il a sûrement ${ppfr}.`, ex);
    if (k === 'should') return mc('modaux-passe', 4, `It was a mistake. You ___ it. (reproche : tu aurais dû)`, opts, `should have ${pp}`, 'Reproche → should have + participe.', `Tu aurais dû ${fr}.`, ex);
    return mc('modaux-passe', 5, `She was in London. She ___ it. (impossible)`, opts, `can't have ${pp}`, 'Impossibilité passée → can\'t have + participe.', `Elle ne peut pas l'avoir ${ppfr}.`, ex);
  };

  // ---------- Wish
  G['wish'] = () => {
    const [b, p, pp, , fr, ppfr] = R(TR), k = R(['pres', 'past', 'fill']);
    if (k === 'pres') return mc('wish', 3, `I wish I ___ more time. (maintenant)`, ['had', 'have', 'will have', 'would have'], 'had', 'Regret présent → wish + prétérit.', 'J\'aimerais avoir plus de temps.', { had: 'prétérit = regret présent.', have: 'présent impossible après wish.', 'will have': 'pas de will.', 'would have': 'would have = passé, et pas pour soi.' });
    if (k === 'past') return mc('wish', 4, `I wish I ___ that. (c'était hier)`, [`hadn't ${pp}`, `didn't ${b}`, `wouldn't ${b}`, `haven't ${pp}`], `hadn't ${pp}`, 'Regret passé → wish + had + participe.', `Je regrette d'avoir ${ppfr} ça.`, { [`hadn't ${pp}`]: 'regret passé.', [`didn't ${b}`]: 'regret présent.', [`wouldn't ${b}`]: 'agacement envers autrui.', [`haven't ${pp}`]: 'incorrect après wish.' });
    return fill('wish', 4, `Complète : "If only I ___ (not / ${b}) it yesterday!"`, [`hadn't ${pp}`, `had not ${pp}`], `If only + had + participe.`, `Si seulement je ne l'avais pas ${ppfr} hier !`, 'Regret passé → plus-que-parfait.');
  };

  // ---------- Causatif
  const SERV = [['my car', 'repair', 'repaired', 'faire réparer ma voiture'], ['my hair', 'cut', 'cut', 'me faire couper les cheveux'], ['the kitchen', 'paint', 'painted', 'faire repeindre la cuisine'], ['my phone', 'fix', 'fixed', 'faire réparer mon téléphone'], ['the windows', 'clean', 'cleaned', 'faire nettoyer les vitres'],
    ['my suit', 'clean', 'cleaned', 'faire nettoyer mon costume'], ['the roof', 'repair', 'repaired', 'faire réparer le toit'], ['my eyes', 'test', 'tested', 'me faire contrôler la vue'], ['the documents', 'translate', 'translated', 'faire traduire les documents'], ['a new kitchen', 'install', 'installed', 'faire installer une nouvelle cuisine'],
    ['the contract', 'check', 'checked', 'faire vérifier le contrat'], ['my photo', 'take', 'taken', 'me faire prendre en photo'], ['the boxes', 'deliver', 'delivered', 'me faire livrer les cartons'], ['the website', 'redesign', 'redesigned', 'faire refaire le site web'], ['my bike', 'service', 'serviced', 'faire réviser mon vélo']];
  const MAKE = [['made us wait', 'nous a fait attendre', ['made us to wait', 'made us waiting']], ['made me laugh', 'm\'a fait rire', ['made me to laugh', 'made me laughing']], ['made them rewrite it', 'le leur a fait réécrire', ['made them to rewrite it', 'made them rewriting it']], ['let me leave early', 'm\'a laissé partir tôt', ['let me to leave early', 'let me leaving early']]];

  G['causatif'] = () => {
    const [o, b, pp, fr] = R(SERV), k = R(['mc', 'mc', 'fill', 'make']);
    if (k === 'make') { const [g, f, w] = R(MAKE); return mc('causatif', 4, `The boss ___. (${f})`, [g, ...w], g, 'Make / let + personne + base verbale, sans to.', `Le chef ${f}.`, { [g]: 'make / let + base.', [w[0]]: 'pas de to après make / let.', [w[1]]: 'pas de -ing.' }); }
    if (k === 'mc') return mc('causatif', 4, `I'm going to have ${o} ___ tomorrow.`, [pp, b, b + 'ing', 'to ' + b], pp, 'Have + objet + participe passé.', `Je vais ${fr} demain.`, { [pp]: 'participe passé : quelqu\'un d\'autre le fait.', [b]: 'base : sens « faire faire » perdu.', [b + 'ing']: 'pas de -ing.', ['to ' + b]: 'pas de to après have something.' });
    return fill('causatif', 5, `Traduis avec have : « Je dois ${fr}. »`, [`I need to have ${o} ${pp}`, `I have to have ${o} ${pp}`, `I need to get ${o} ${pp}`, `I must have ${o} ${pp}`], `Have ${o} ${pp}.`, `I need to have ${o} ${pp}.`, 'Have / get + objet + participe passé.');
  };

  // ---------- Discours indirect
  const DI = [
    ['I am tired', 'she was tired', 'Elle a dit qu\'elle était fatiguée.'], ['I will call you', 'he would call me', 'Il a dit qu\'il m\'appellerait.'], ['I can help', 'she could help', 'Elle a dit qu\'elle pouvait aider.'],
    ['I have finished', 'he had finished', 'Il a dit qu\'il avait fini.'], ['I like it', 'she liked it', 'Elle a dit qu\'elle aimait ça.'], ['I am working', 'he was working', 'Il a dit qu\'il travaillait.'],
    ['I saw the film', 'she had seen the film', 'Elle a dit qu\'elle avait vu le film.'], ['I must leave', 'he had to leave', 'Il a dit qu\'il devait partir.'], ['I don\'t know', 'she didn\'t know', 'Elle a dit qu\'elle ne savait pas.'],
    ['I have never been to Spain', 'he had never been to Spain', 'Il a dit qu\'il n\'était jamais allé en Espagne.'], ['I may be late', 'she might be late', 'Elle a dit qu\'elle serait peut-être en retard.'], ['I want a coffee', 'he wanted a coffee', 'Il a dit qu\'il voulait un café.'],
    ['I was sleeping', 'she had been sleeping', 'Elle a dit qu\'elle dormait.'], ['I will send the report', 'he would send the report', 'Il a dit qu\'il enverrait le rapport.'], ['I can\'t swim', 'she couldn\'t swim', 'Elle a dit qu\'elle ne savait pas nager.'],
    ['I have lost my keys', 'he had lost his keys', 'Il a dit qu\'il avait perdu ses clés.'], ['I live in Lyon', 'she lived in Lyon', 'Elle a dit qu\'elle habitait à Lyon.'], ['I am going to resign', 'he was going to resign', 'Il a dit qu\'il allait démissionner.']];
  const DQ = [['Where do you live?', 'where I lived', 'Elle m\'a demandé où j\'habitais.'], ['Are you coming?', 'if I was coming', 'Elle m\'a demandé si je venais.'], ['What time is it?', 'what time it was', 'Elle m\'a demandé quelle heure il était.'], ['Did you call him?', 'if I had called him', 'Elle m\'a demandé si je l\'avais appelé.'], ['Can you help me?', 'if I could help her', 'Elle m\'a demandé si je pouvais l\'aider.'], ['Why are you late?', 'why I was late', 'Elle m\'a demandé pourquoi j\'étais en retard.']];
  const DO = [['Close the door', 'to close the door', 'Elle m\'a dit de fermer la porte.'], ['Don\'t be late', 'not to be late', 'Elle m\'a dit de ne pas être en retard.'], ['Call me tomorrow', 'to call her the next day', 'Elle m\'a dit de l\'appeler le lendemain.'], ['Don\'t touch it', 'not to touch it', 'Elle m\'a dit de ne pas y toucher.']];

  G['discours-indirect'] = () => {
    const k = R(['aff', 'aff', 'q', 'o']);
    if (k === 'q') { const [d, ind, tr] = R(DQ); const inv = ind.replace(/^(where|what time|why) I (\w+)/, '$1 $2 I').replace(/^if I/, 'was I'); return mc('discours-indirect', 4, `"${d}" → She asked me ___.`, [ind, inv, d.replace('?', '')], ind, 'Question indirecte : pas d\'inversion, temps reculé.', tr, { [ind]: 'ordre sujet + verbe, temps reculé.', [inv]: 'pas d\'inversion dans une question indirecte.', [d.replace('?', '')]: 'ni recul du temps ni ordre adapté.' }); }
    if (k === 'o') { const [d, ind, tr] = R(DO); return fill('discours-indirect', 5, `"${d}!" → She told me ___.`, [ind], `Ordre rapporté : told + personne + ${ind.startsWith('not') ? 'not to' : 'to'} + base.`, tr, 'Told someone (not) to do.'); }
    const [dir, ind, tr] = R(DI);
    const sujet = ind.split(' ')[0];
    const faux = dir.replace(/^I /, sujet + ' ');
    if (R([true, false])) return fill('discours-indirect', 5, `Rapporte : "${dir}." → ${cap(sujet)} said that ___.`, [ind], 'Recul des temps et pronom adapté.', tr, 'Présent → prétérit, prétérit / present perfect → plus-que-parfait, will → would, can → could, must → had to.');
    return mc('discours-indirect', 4, `"${dir}." → ${cap(sujet)} said ___.`, [ind, faux, `that ${dir}`], ind, 'Recul des temps au discours indirect.', tr, { [ind]: 'temps reculé et pronom adapté.', [faux]: 'il manque le recul du temps.', [`that ${dir}`]: 'pronom et temps non adaptés.' });
  };

  // ---------- Phrasal verbs, connecteurs, collocations : vocabulaire
  const LEX = {
    'phrasal-verbs': [['get up', 'se lever'], ['take off', 'enlever / décoller'], ['look after', 's\'occuper de'], ['look for', 'chercher'], ['call off', 'annuler'], ['run out of', 'ne plus avoir de'], ['give up', 'abandonner'], ['find out', 'découvrir'], ['come up with', 'trouver (une idée)'], ['put up with', 'supporter'], ['turn down', 'refuser / baisser'], ['set up', 'mettre en place'], ['carry on', 'continuer'], ['get on with', 'bien s\'entendre avec']],
    'connecteurs': [['however', 'cependant'], ['although', 'bien que'], ['despite', 'malgré'], ['therefore', 'par conséquent'], ['whereas', 'alors que'], ['thanks to', 'grâce à'], ['because of', 'à cause de'], ['moreover', 'de plus'], ['unless', 'sauf si'], ['as long as', 'tant que']],
    'collocations': [['make a decision', 'prendre une décision'], ['make a mistake', 'faire une erreur'], ['do homework', 'faire ses devoirs'], ['do a favour', 'rendre un service'], ['take a photo', 'prendre une photo'], ['pay attention', 'faire attention'], ['heavy rain', 'forte pluie'], ['strong coffee', 'café fort'], ['actually', 'en fait'], ['eventually', 'finalement'], ['currently', 'actuellement'], ['library', 'bibliothèque'], ['bookshop', 'librairie'], ['sensible', 'raisonnable']]
  };
  Object.keys(LEX).forEach((n) => {
    G[n] = () => {
      const L = LEX[n], [en, fr] = R(L), autres = shuffle(L.filter((x) => x[0] !== en)).slice(0, 3), k = R(['enfr', 'fren']);
      if (k === 'enfr') return mc(n, 3, `Que veut dire « ${en} » ?`, [fr, ...autres.map((x) => x[1])], fr, `${en} = ${fr}.`, `${en} = ${fr}`);
      return mc(n, 4, `Comment dit-on « ${fr} » ?`, [en, ...autres.map((x) => x[0])], en, `${fr} = ${en}.`, `${fr} = ${en}`);
    };
  });
})();
