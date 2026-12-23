(function (w) {
  'use strict';
  function creer(D) {
    D = D || {};
    var NIV = D.niveaux || [], IDS = NIV.map(function (n) { return n.id; });
    var FORME_ID = /^[a-z0-9-]{1,40}$/, FORME_JOUR = /^\d{4}-\d{2}-\d{2}$/;
    var RS = (D.reglages && D.reglages.sceau) || { bonnes: 4, questions: 5, part: 0.5, contenusPourQuiz: 3 };
    var LIB = (D.reglages && D.reglages.libelles) || {};
    function de(table, niv) { return (table && table[niv]) || []; }
    function fiche(niv) { for (var i = 0; i < NIV.length; i++) if (NIV[i].id === niv) return NIV[i]; return { id: niv, nom: '', adresse: niv }; }
    function texte(k, v) { return String(LIB[k] || '').replace(/\{(\w+)\}/g, function (m, x) { return x in v ? v[x] : m; }); }

    function total(niv) { return (D.totaux && D.totaux[niv]) || 0; }
    function nbFaits(s, niv) {
      var f = (s.faits || {})[niv] || {}, hors = de(D.horsCompte, niv);
      return de(D.ouverts, niv).filter(function (id) { return f[id] && hors.indexOf(id) === -1; }).length;
    }

    function quizOuvert(niv) { return total(niv) >= RS.contenusPourQuiz; }
    function quizOk(s, niv) { return ((s.sceaux || {})[niv] || 0) >= RS.bonnes; }
    function anglesReste(s, niv) { var f = (s.faits || {})[niv] || {}; return de(D.angles, niv).filter(function (id) { return !f[id]; }); }
    function reste(s, niv) { return Math.max(0, Math.ceil(total(niv) * RS.part) - nbFaits(s, niv), anglesReste(s, niv).length); }
    function sceau(s, niv) { return quizOuvert(niv) && ((s.acquis || {})[niv] === true || (quizOk(s, niv) && reste(s, niv) === 0)); }

    function syncPierres(s, aujourdhui) {
      var change = false, pi = s.pierres && typeof s.pierres === 'object' && !Array.isArray(s.pierres) ? s.pierres : (change = true, {});
      s.pierres = pi;
      var d0 = (s.dernier && String(s.dernier.date || '').slice(0, 10)) || String(s.date || '').slice(0, 10) || aujourdhui;
      if (!FORME_JOUR.test(d0)) d0 = aujourdhui;
      for (var x in s.faits) for (var id in (s.faits[x] || {})) if (s.faits[x][id] === true && !pi[id] && FORME_ID.test(id)) { pi[id] = d0; change = true; }
      IDS.forEach(function (niv) { de(D.ouverts, niv).forEach(function (id) { if (pi[id] && !(s.faits[niv] && s.faits[niv][id])) { s.faits[niv] = s.faits[niv] || {}; s.faits[niv][id] = true; change = true; } }); });
      return change;
    }
    function poser(s, id, aujourdhui) {
      var ici = IDS.filter(function (n) { return de(D.ouverts, n).indexOf(id) !== -1; }); if (!ici.length) return false;
      s.faits = s.faits || {}; syncPierres(s, aujourdhui);
      var neuve = ici.some(function (n) { return !(s.faits[n] && s.faits[n][id]); });
      if (!s.pierres[id]) s.pierres[id] = aujourdhui;
      ici.forEach(function (n) { s.faits[n] = s.faits[n] || {}; s.faits[n][id] = true; });
      return neuve;
    }
    function reloger(s) {
      var O = D.ouverts || {}, change = false;
      for (var x in s.faits) {
        if (!O[x]) continue;
        for (var id in s.faits[x]) {
          if (s.faits[x][id] !== true || O[x].indexOf(id) !== -1) continue;
          for (var k = 0; k < IDS.length; k++) { var y = IDS[k]; if (y !== x && de(O, y).indexOf(id) !== -1) { s.faits[y] = s.faits[y] || {}; s.faits[y][id] = true; delete s.faits[x][id]; change = true; break; } }
        }
      }
      return change;
    }
    function garderSceaux(s) {
      var change = false;
      IDS.forEach(function (n) { if (s.acquis[n] !== true && sceau(s, n)) { s.acquis[n] = true; change = true; } });
      (D.reglesPassees || []).forEach(function (r) {
        if (s.acquis[r.niveau] === true || !quizOk(s, r.niveau)) return;
        var n = r.modules.filter(function (id) { return s.pierres[id] && String(s.pierres[id]) <= r.jusquau; }).length;
        if (n >= r.pierres) { s.acquis[r.niveau] = true; change = true; }
      });
      return change;
    }
    function normaliser(s, aujourdhui) {
      s.faits = s.faits || {}; s.sceaux = s.sceaux || {};
      var change = syncPierres(s, aujourdhui);
      if (s.regle !== 2) { var a = {}; for (var n in s.sceaux) if (IDS.indexOf(n) !== -1 && Number(s.sceaux[n]) >= 4) a[n] = true; s.acquis = a; s.regle = 2; change = true; }
      s.acquis = s.acquis || {};
      if (reloger(s)) change = true;
      if (garderSceaux(s)) change = true;
      return change;
    }

    function avance(s) {
      for (var i = 0; i < (D.test || []).length; i++) if (D.test[i].id === 'baisse') { var r = s.profil && s.profil.r, e = r && Number.isInteger(r[i]) && (D.test[i].effets || [])[r[i]]; return (e && e.avance) || ''; }
      return '';
    }
    function ordre(s, niv) {
      var l = de(D.contenus, niv).slice(), a = avance(s).split(':');
      if (a[0] === niv) for (var k = 0; k < l.length; k++) if (l[k].id === a[1]) { l.unshift(l.splice(k, 1)[0]); break; }
      return l;
    }
    function nonFaits(s, niv) {
      var f = (s.faits || {})[niv] || {}, hors = nbFaits(s, niv) ? de(D.horsCompte, niv) : [];
      return ordre(s, niv).filter(function (c) { return !f[c.id] && hors.indexOf(c.id) === -1; });
    }
    function prochainDe(s, niv) { return sceau(s, niv) ? null : nonFaits(s, niv)[0] || null; }
    function aRelire(s, niv) { return sceau(s, niv) ? nonFaits(s, niv).filter(function (c) { return de(D.horsCompte, niv).indexOf(c.id) === -1; }) : []; }
    function parcours(s) { var i0 = Math.max(0, IDS.indexOf(s.niveau)); return IDS.slice(i0).concat(IDS.slice(0, i0)); }
    function prochainSceau(s) { return parcours(s).filter(function (n) { return quizOuvert(n) && !sceau(s, n); })[0] || ''; }
    function suite(s) {
      var o = parcours(s);
      for (var g = 0; g < o.length; g++) {
        var niv = o[g], adr = fiche(niv).adresse; if (sceau(s, niv)) continue;
        var c = prochainDe(s, niv);
        if (c) return { type: 'lecon', niveau: niv, id: c.id, titre: c.titre, chemin: adr + '/?lancer=1#c-' + c.id };
        if (quizOuvert(niv) && !quizOk(s, niv)) return { type: 'quiz', niveau: niv, id: '', titre: '', chemin: adr + '/?lancer=quiz#quiz' };
      }
      var fin = IDS.filter(quizOuvert).slice(-1)[0] || IDS[0];
      return { type: 'fin', niveau: fin, id: '', titre: '', chemin: fiche(fin).adresse + '/' };
    }

    function phrase(s, niv) {
      return texte(sceau(s, niv) ? 'niveauTermine' : 'niveauCompte', { niveau: fiche(niv).nom, n: Math.min(nbFaits(s, niv), total(niv)), total: total(niv) });
    }
    function resume(brut, aujourdhui) {
      var s = {}; try { s = JSON.parse(JSON.stringify(brut || {})) || {}; } catch (e) { s = {}; }
      if (typeof s !== 'object' || Array.isArray(s)) s = {};
      normaliser(s, aujourdhui);
      var su = suite(s), n = su.niveau;
      return { nouveau: !(s.niveau || IDS.some(function (x) { return nbFaits(s, x) > 0 || sceau(s, x); })), niveau: n, faits: Math.min(nbFaits(s, n), total(n)), total: total(n), phrase: phrase(s, n), suite: su,
        niveaux: NIV.map(function (x) { return { id: x.id, nom: x.nom, adresse: x.adresse, faits: Math.min(nbFaits(s, x.id), total(x.id)), total: total(x.id), sceau: sceau(s, x.id), phrase: phrase(s, x.id), aRelire: aRelire(s, x.id) }; }) };
    }
    function cles(niv) { return ((D.questions || {})[niv]) || []; }
    function questionExiste(k) { for (var i = 0; i < IDS.length; i++) { var l = cles(IDS[i]); for (var j = 0; j < l.length; j++) if (l[j].c === k) return true; } return false; }
    function questionDispo(brut, aujourdhui) {
      var s = {}; try { s = JSON.parse(JSON.stringify(brut || {})) || {}; } catch (e) { s = {}; }
      if (typeof s !== 'object' || Array.isArray(s)) s = {};
      if (s.qj && s.qj.d === aujourdhui) return false;
      for (var k in (s.rev || {})) if (s.rev[k] && s.rev[k][0] <= aujourdhui && questionExiste(k)) return true;
      return IDS.some(function (niv) {
        var entame = ((s.sceaux || {})[niv] || 0) > 0 || (s.essais && s.essais[niv]) || (s.acquis || {})[niv] === true;
        return entame && cles(niv).some(function (q) { return q.j; });
      });
    }
    return { questionDispo: questionDispo, total: total, nbFaits: nbFaits, quizOuvert: quizOuvert, quizOk: quizOk, anglesReste: anglesReste, reste: reste, sceau: sceau,
      poser: poser, syncPierres: syncPierres, reloger: reloger, garderSceaux: garderSceaux, normaliser: normaliser,
      avance: avance, ordre: ordre, prochainDe: prochainDe, aRelire: aRelire, prochainSceau: prochainSceau, suite: suite, phrase: phrase, resume: resume };
  }
  function extraire(D) {
    var R = D.reglages || {}, L = R.libelles || {}, S = R.sceau || {};
    return { niveaux: D.niveaux.map(function (n) { return { id: n.id, nom: n.nom, adresse: n.adresse }; }), ouverts: D.ouverts, horsCompte: D.horsCompte, totaux: D.totaux, angles: D.angles, contenus: D.contenus,
      reglesPassees: D.reglesPassees, questions: D.questions, test: (D.test || []).map(function (q) { return q.id === 'baisse' ? { id: q.id, effets: (q.effets || []).map(function (e) { return { avance: (e && e.avance) || '' }; }) } : { id: q.id }; }),
      reglages: { sceau: { bonnes: S.bonnes, questions: S.questions, part: S.part, contenusPourQuiz: S.contenusPourQuiz }, libelles: { niveauCompte: L.niveauCompte, niveauTermine: L.niveauTermine } } };
  }
  w.StoneProgression = { creer: creer, extraire: extraire };
})(typeof window !== 'undefined' ? window : this);
