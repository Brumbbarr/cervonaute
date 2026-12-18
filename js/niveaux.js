// Niveaux de difficulté sur 5 (validés le 18/12/2026) et niveau des notions.
// v = difficulté propre de la question : 1 évident, 2 facile, 3 moyen, 4 difficile, 5 expert.
// Les questions écrites à la main peuvent porter leur v ; sinon il est estimé ici (estimation
// provisoire, que le taux de réussite réel corrigera). Les questions générées reçoivent aussi un v.
(function () {
  // Niveau de notion : 1 bases (×0,5), 2 intermédiaire (×1), 3 avancé (×1,2)
  const NIV = {
    'be-have': 1, 'pronoms': 1, 'pluriels': 1, 'there-is': 1, 'questions-neg': 1, 'prepositions': 1, 'nombres-dates': 1, 'ordre-mots': 1,
    'articles': 1, 'demonstratifs': 1, '3e-personne-does': 1, 'some-any-no': 1,
    'present-simple-continu': 2, 'preterit': 2, 'futur': 2, 'verbes-etat': 2,
    'present-perfect': 3, 'plu-perfect': 3,
    'preterit-continu': 2, 'irreguliers': 2, 'comparatifs': 2, 'quantite': 2, 'modaux-1': 2, 'gerondif-infinitif': 2, 'adj-adv': 2,
    'pp-continu': 3, 'conditionnels': 3, 'passif': 3, 'relatives': 3, 'modaux-2': 3, 'phrasal-verbs': 3, 'used-to': 3, 'connecteurs': 3, 'cond-3': 3, 'discours-indirect': 3, 'modaux-passe': 3, 'wish': 3, 'causatif': 3, 'inversion': 3, 'collocations': 3, 'lx-client': 3, 'lx-produit': 3, 'lx-arguments': 3
  };
  const COEF_NOTION = { 1: 0.5, 2: 1, 3: 1.2 };
  const COEF_V = { 1: 0.5, 2: 0.75, 3: 1, 4: 1.25, 5: 1.5 };

  const traduction = (q) => /^\s*Traduis/i.test(q.q || '');
  const ecrit = (q) => q.t !== 'mc';
  const piege = (q) => /erreur|incorrect|correcte \?|Corrige/i.test(q.q || '');

  // Estimation : on part de l'ancienne note (1 → 2, 2 → 3, 3 → 4), puis on ajuste.
  function estimer(q) {
    let v = ({ 1: 2, 2: 3, 3: 4 })[q.d] || 3;
    if (q.t === 'mc') {
      const court = (q.q || '').length < 45 && (q.o || []).length <= 3;
      if (q.d === 1 && court) v = 1;
      if (piege(q)) v += 1;
    } else {
      if (traduction(q)) v += 1;
      if ((q.a || []).some((a) => String(a).split(' ').length >= 4)) v += 1;
    }
    return Math.max(1, Math.min(5, v));
  }

  const niveauNotion = (n) => NIV[n] || (/^(eu|a3)-/.test(n) ? 2 : /^ucd-/.test(n) ? 3 : 2);
  const coefType = (q) => (ecrit(q) ? 1.2 : 1);
  // Coefficient total d'une question (sans le % de réussite ni les garde-fous)
  const coef = (q) => COEF_V[q.v || estimer(q)] * coefType(q) * COEF_NOTION[niveauNotion(q.n)];

  window.NIVEAUX = { NIV, COEF_NOTION, COEF_V, estimer, niveauNotion, coefType, coef };

  // Banque : on complète v là où il manque
  (window.BANQUE || []).forEach((q) => { if (!q.v) q.v = estimer(q); });

  // Générateurs : chaque question produite reçoit son v (sauf si le générateur l'a déjà mis)
  const G = window.GEN || {};
  Object.keys(G).forEach((k) => {
    const f = G[k];
    G[k] = function () { const q = f.apply(this, arguments); if (q && !q.v) q.v = estimer(q); return q; };
  });
})();
