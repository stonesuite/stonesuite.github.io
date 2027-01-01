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

(function () {
  'use strict';
  var CLE = 'stone_parcours_v1';
  var el = document.getElementById('fo-donnees');
  if (!el) return;
  var D;
  try { D = JSON.parse(el.textContent); } catch (e) { return; }
  var IDS = D.niveaux.map(function (n) { return n.id; });
  var PROG = window.StoneProgression.creer(D), nbFaits = PROG.nbFaits, sceau = PROG.sceau, reste = PROG.reste, anglesReste = PROG.anglesReste, quizOk = PROG.quizOk, quizOuvert = PROG.quizOuvert, ordre = PROG.ordre, prochainDe = PROG.prochainDe, aRelire = PROG.aRelire, prochainSceau = PROG.prochainSceau, avance = PROG.avance, reloger = PROG.reloger;
  function syncPierres(s) { return PROG.syncPierres(s, jour(0)); }
  var FORME_CLE = /^[a-z0-9-]{1,40}:[a-z0-9-]{1,20}$/, PAR_CLE = {};
  for (var nivR in (D.revision || {})) (D.revision[nivR] || []).forEach(function (q, i) { if (q.cle) PAR_CLE[q.cle] = { niv: nivR, i: i, q: q }; });
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var EN_COURS = 'stone_parcours_test';
  function testEnCours() { try { var ec = JSON.parse(sessionStorage.getItem(EN_COURS) || 'null'); return ec && ec.rep && ec.rep.length === ec.i && ec.i > 0 && ec.i < (D.nbTest || (D.test && D.test.length) || 6) ? ec.i : 0; } catch (e) { return 0; } }
  function lire() { try { var v = JSON.parse(localStorage.getItem(CLE) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }

  var CLE_PORTE = 'stone_parcours_porte';
  var LIEN = { retour: 'stone_parcours_retour_v1', marque: 'stone_parcours_marque', refus: 'stone_parcours_refus', delie: 'stone_parcours_delie', cote: 'stone_parcours_cote_v1', avant: 'stone_parcours_avant_v1' }, FORME_MARQUE = /^[A-Za-z0-9_-]{8,64}$/;
  function lisCle(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function poseCle(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); return lisCle(k) === (v || ''); } catch (e) { return false; } }
  function lisObjet(k) { try { var o = JSON.parse(lisCle(k) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  var CLE_OUVRAGES = 'stone_parcours_ouvrages';
  function ouvrages() { try { var o = JSON.parse(localStorage.getItem(CLE_OUVRAGES) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function brancherOuvrages() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-ouvrage]'), function (b) {
      var id = b.getAttribute('data-ouvrage'), z = b.querySelector('textarea'), e = b.querySelector('.fo-ouvrage-etat'), o = ouvrages()[id];
      if (o && o.t) { z.value = String(o.t); e.textContent = L('ouvrageGarde'); }
      z.addEventListener('input', function () { e.textContent = ''; });
      b.querySelector('button').addEventListener('click', function () {
        var l = ouvrages(), t = z.value.trim(); if (t) l[id] = { t: t, d: jour(0) }; else delete l[id];
        try { localStorage.setItem(CLE_OUVRAGES, JSON.stringify(l)); e.textContent = t ? L('ouvrageGarde') : ''; } catch (x) {  }
      });
    });
  }
  function lirePorte() { try { return JSON.parse(localStorage.getItem(CLE_PORTE) || '{}') || {}; } catch (e) { return {}; } }
  function poserPorte(e) { try { localStorage.setItem(CLE_PORTE, JSON.stringify({ e: e, d: Date.now() })); } catch (x) {  } }
  function RPC() { return (D.reglages && D.reglages.porteCompte) || null; }
  function cartePorte(rappel) {
    var C = RPC(); if (!C || !D.espace) return null;
    var c = h('section', 'carte fo-porte-compte'); c.setAttribute('aria-label', C.titre);
    c.appendChild(h('b', '', [rappel ? C.rappelTitre : C.titre]));
    c.appendChild(h('span', '', [rappel ? C.rappelTexte : C.texte]));
    var a = h('p', 'fo-actions');
    var g = lien(D.rel.moi + '#fo-compte', 'btn', C.garder); g.addEventListener('click', function () { poserPorte('garde'); }); a.appendChild(g);
    var p = h('button', 'btn second', [rappel ? C.fermer : C.plusTard]); p.type = 'button';
    p.addEventListener('click', function () { poserPorte(rappel ? 'ferme' : 'plus-tard'); if (c.parentNode) c.parentNode.removeChild(c); });
    a.appendChild(p); c.appendChild(a); return c;
  }
  function rappelCompte(s) {
    var C = RPC(), pt = lirePorte(), fc = document.getElementById('fo-compte');
    if (!C || !D.espace || !fc || document.querySelector('.fo-porte-compte')) return;
    if (pt.e !== 'plus-tard' || !(Date.now() - (pt.d || 0) >= C.rappelJours * 86400000)) return;
    if (!IDS.some(function (n) { return sceau(s, n); })) return;
    var c = cartePorte(true); if (c) fc.parentNode.insertBefore(c, fc);
  }
  function vibre(fois) { try { var ms = D.gestes && D.gestes.vibrationMs; if (ms && navigator.vibrate && localStorage.getItem('stone_vibration') !== '0') navigator.vibrate(fois > 1 ? [ms, ms, ms * 2] : ms); } catch (e) {  } }
  function ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) {  } }
  function etat() {
    var s = lire(); if (PROG.normaliser(s, jour(0))) ecrire(s);
    if (migrerCles(s)) ecrire(s);
    if (entretienRevisions(s)) ecrire(s);
    return s;
  }
  function repere(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].repere || ''; return ''; }
  function adresseNiveau(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].adresse; return id; }
  function nomNiveau(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].nom; return ''; }
  function insec(t) { return String(t).replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
  function txt(t) { return document.createTextNode(insec(t)); }
  function h(tag, cls, enfants) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    (enfants || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? txt(c) : c); });
    return e;
  }
  function lien(href, cls, t) { var a = h('a', cls, [t]); a.href = href; return a; }
  function svg(chaine, cls) { var d = h('span', cls || ''); d.innerHTML = chaine; return d; }
  function pluriel(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function fait(n) { return n + ' fait' + (n > 1 ? 's' : ''); }
  function nouveaux(s, niv) { var n = Math.max(0, (D.totaux[niv] || 0) - nbFaits(s, niv)); return n ? ' · ' + (n > 1 ? Lf('nouveauN', { n: n }) : L('nouveau1')) : ''; }
  function sur(total, niv) { var v = (D.aVenir || {})[niv] || 0; return ' sur ' + total + (v ? ' · ' + v + ' à venir' : ''); }

  function minutes(niv, s) {
    var d = (D.durees && D.durees[niv]) || {}, f = (s && s.faits[niv]) || {}, m = 0;
    for (var id in d) if (!f[id]) m += d[id];
    return m;
  }
  function duree(m) { return m < 60 ? 'environ ' + m + ' min' : 'environ ' + Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60 < 10 ? '0' : '') + (m % 60) : ''); }

  function RS() { return (D.reglages && D.reglages.sceau) || { bonnes: 4, questions: 5, part: 0.5, partNom: 'la moitié', contenusPourQuiz: 3 }; }
  function Lf(k, v) { return L(k).replace(/\{(\w+)\}/g, function (m, x) { return v && x in v ? v[x] : m; }); }
  function titreDe(niv, id) { var l = (D.contenus && D.contenus[niv]) || []; for (var k = 0; k < l.length; k++) if (l[k].id === id) return l[k].titre; return ''; }
  function marque(s, niv) {
    if (sceau(s, niv)) return ' · sceau obtenu';
    if (quizOk(s, niv) && quizOuvert(niv)) return ' · quiz réussi, encore ' + pluriel(reste(s, niv), 'contenu') + ' pour le sceau';
    return '';
  }
  function debloque() { return true; }
  function quizPret(s, niv) { return quizOuvert(niv) && reste(s, niv) === 0; }
  function questionTest(id) { for (var i = 0; i < (D.test || []).length; i++) if (D.test[i].id === id) return { q: D.test[i], i: i }; return null; }
  function reponse(s, id) { var t = questionTest(id), r = s.profil && s.profil.r; return t && r && Number.isInteger(r[t.i]) ? r[t.i] : -1; }
  function effet(s, id) { var t = questionTest(id), k = reponse(s, id); return t && k >= 0 && t.q.effets ? t.q.effets[k] : null; }
  function motChoisi(s) { var t = questionTest('mot'), k = reponse(s, 'mot'); return t && k >= 0 && t.q.contenus && t.q.contenus[k] ? { ref: t.q.contenus[k], mot: t.q.choix[k] } : null; }
  function signales(s) { var e = effet(s, 'objectif'); return e && e.signale ? { refs: e.signale, etiquette: e.etiquette || '' } : { refs: [], etiquette: '' }; }
  function juste(s, id) { var t = questionTest(id); return !!t && reponse(s, id) === t.q.bonne; }
  function placer(s) {
    var t = questionTest('situation'), k = reponse(s, 'situation'), pts = t && k >= 0 ? t.q.points[k] : 0, niv = IDS[0], P = D.placement || { regles: [], raisons: {} };
    for (var g = 0; g < P.regles.length; g++) { var r = P.regles[g]; if (pts >= r.situationMin && (r.justes || []).every(function (j) { return juste(s, j); })) { niv = r.niveau; break; } }
    return { niveau: niv, raison: String((niv !== IDS[0] ? P.raisons.conseille : pts === 0 ? P.raisons.debut : P.raisons.base) || '').replace('{nom}', nomNiveau(niv)) };
  }
  function hrefContenu(r, niv, id) { return r + adresseNiveau(niv) + '/?lancer=1#c-' + id; }
  function RE() { return (D.reglages && D.reglages.entree) || {}; }
  function Lr(k, v) { var t = String(RE()[k] || ''); for (var x in (v || {})) t = t.split('{' + x + '}').join(v[x]); return t; }
  function testFait(s) { return !!(s.date || (s.profil && Array.isArray(s.profil.r))); }
  function poseesTotal(s) { return IDS.reduce(function (t, n) { return t + Math.min(nbFaits(s, n), D.totaux[n] || 0); }, 0); }
  function compte(s, niv, f, total) {
    var intro = ((D.horsCompte || {})[niv] || []).some(function (id) { return (s.faits[niv] || {})[id]; });
    return (!f && intro ? L('introductionFaite') + ' · ' : '') + fait(f) + sur(total, niv);
  }
  function pasFaits(s) { return poseesTotal(s) + IDS.filter(function (x) { return ((D.horsCompte || {})[x] || []).some(function (id) { return (s.faits[x] || {})[id]; }); }).length; }
  function inviteTest(s) {
    var I = RE().invitation || {}, it = s.it || [0, 0], n = pasFaits(s);
    return s.entree === 'direct' && !testFait(s) && n >= 1 && it[0] < (I.refusMax || 2) && (it[0] === 0 || n - it[1] >= (I.pauseContenus || 3));
  }
  function entrerDirect() { var s = etat(); if (!s.niveau) s.niveau = RE().niveauDirect || IDS[0]; if (!s.entree) s.entree = 'direct'; ecrire(s); }
  if (document.addEventListener) document.addEventListener('click', function (e) { var a = e.target && e.target.closest ? e.target.closest('[data-entree-directe]') : null; if (a) entrerDirect(); }, true);
  function marquerJour(s) { var aj = jour(0); if (s.sj && s.sj[1] === aj) return; s.sj = [s.sj && s.sj[1] === jour(-1) ? s.sj[0] + 1 : 1, aj]; }
  function serie(s) { return s.sj && (s.sj[1] === jour(0) || s.sj[1] === jour(-1)) ? s.sj[0] : 0; }
  function texteSerie(n) { return n > 1 ? Lr('serieN', { n: n }) : n === 1 ? Lr('serie1') : ''; }
  function sujet(k) { var id = String(cleNeuve(k)).split(':')[0], t = ''; IDS.forEach(function (n) { (D.contenus[n] || []).forEach(function (c) { if (c.id === id) t = c.titre; }); }); return t; }
  function sujets(l) { var t = []; l.forEach(function (k) { var x = sujet(k); if (x && t.indexOf(x) === -1) t.push(x); }); return t.length ? ' (' + t.slice(0, 2).join(', ') + (t.length > 2 ? '…' : '') + ')' : ''; }
  function tousLesSceaux(s) { return IDS.filter(function (n) { return quizOuvert(n); }).every(function (n) { return sceau(s, n); }); }

  function suite(s, r) {
    var u = PROG.suite(s), nom = nomNiveau(u.niveau);
    if (u.type === 'fin') return { niveau: u.niveau, fin: true, texte: '', href: r + u.chemin, bouton: 'Revoir le niveau ' + nom };
    if (u.type === 'quiz') return { niveau: u.niveau, texte: L('quiz') + ' ' + nom, href: r + u.chemin, bouton: L('continuer') };
    return { niveau: u.niveau, texte: u.titre, id: u.id, href: r + u.chemin, bouton: nbFaits(s, u.niveau) || s.dernier ? L('continuer') : L('commencer') };
  }
  function joursDepuis(t) { if (!t) return 0; var d0 = new Date(String(t).slice(0, 10) + 'T00:00:00'), d1 = new Date(jour(0) + 'T00:00:00'); return Math.max(0, Math.round((d1 - d0) / 86400000)); }
  function listeNoms(l) { var n = l.map(nomNiveau); if (!n.length) return ''; return n.length > 1 ? 'les sceaux ' + n.slice(0, -1).join(', ') + ' et ' + n[n.length - 1] : 'le sceau ' + n[0]; }
  function faitsPierre(s, extra) {
    var ouverts = IDS.filter(quizOuvert), scel = ouverts.filter(function (n) { return sceau(s, n); });
    var f = {
      nouveau: !(s.niveau || IDS.some(function (n) { return nbFaits(s, n) > 0; })),
      fini: !!suite(s, '').fin, tousSceaux: ouverts.length > 0 && scel.length === ouverts.length, auMoinsUnSceau: scel.length > 0,
      nbSceaux: scel.length, manquants: listeNoms(ouverts.filter(function (n) { return !sceau(s, n); })),
      resteDetail: (function (l) { var t = l.map(function (n) { var k = Math.min(nbFaits(s, n), D.totaux[n] || 0); return Lf(k > 1 ? 'resteNiveauPlusieurs' : 'resteNiveauUn', { niveau: nomNiveau(n), n: k, total: D.totaux[n] || 0 }); }); return t.length > 1 ? t.slice(0, -1).join(', ') + ' et ' + t[t.length - 1] : (t[0] || ''); })(ouverts.filter(function (n) { return !sceau(s, n); })),
      dernierScelle: scel.length ? nomNiveau(scel[scel.length - 1]) : '',
      joursAbsence: s.dernier ? joursDepuis(s.dernier.date) : 0, atelierOuvert: !!(D.reglages && D.reglages.atelier && D.reglages.atelier.lien),
      nbRevisions: aConsolider(s).length, revisionsDues: pluriel(aConsolider(s).length, 'question'), aRelire: Object.keys(s.relire || {}).length,
      premierRetour: rg().premierRetour,
      poseesTotal: IDS.reduce(function (t, n) { return t + Math.min(nbFaits(s, n), D.totaux[n] || 0); }, 0),
      inviteTest: inviteTest(s),
      niveauPlace: s.niveau && IDS.indexOf(s.niveau) !== -1 ? nomNiveau(s.niveau) : '', prochainSceauNom: prochainSceau(s) ? nomNiveau(prochainSceau(s)) : ''
    };
    for (var k in (extra || {})) f[k] = extra[k];
    return f;
  }
  function faitsNiveau(s, N, scoreQuiz, vientDeSceller) {
    var total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total), sc = scoreQuiz === null || scoreQuiz === undefined ? -1 : scoreQuiz;
    return { niveau: N, niveauNom: nomNiveau(N), posees: f, totalNiveau: total, resteNiveau: pluriel(Math.max(0, total - f), 'pierre'),
      partPct: total ? Math.floor(100 * f / total) : 0, niveauFini: total > 0 && f >= total, sceauNiveau: sceau(s, N), dernierNiveau: IDS.indexOf(N) === IDS.length - 1,
      manqueAvant: IDS.slice(0, IDS.indexOf(N)).some(function (n) { return quizOuvert(n) && !sceau(s, n); }), quizPossible: quizOuvert(N),
      questionsQuiz: pluriel(RS().questions, 'question'), resteSceau: pluriel(reste(s, N), 'contenu'), quizScore: sc,
      quizReussi: sc >= 0 && sc >= RS().bonnes, quizManque: sc >= 0 && sc < RS().bonnes ? RS().bonnes - sc : 0, vientDeSceller: !!vientDeSceller };
  }
  function parler(moments, conteneur, extra, opts) {
    if (!window.Pierre || !conteneur) return null;
    var s = etat(), P = (D.reglages && D.reglages.pierre) || {}, f = faitsPierre(s, extra); f.moments = moments;
    var rep = window.Pierre.choisir(P.repliques || [], f, { seuil: s.mb ? P.moinsBullesSeuil : 0 });
    var a = window.Pierre.dire(conteneur, rep, { nom: P.nom, classe: (opts && opts.classe) || '', avant: opts && opts.avant, liens: (opts && opts.liens) || {} });
    if (a && f.inviteTest && rep && ['invite-test', 'espace-sans-test'].indexOf(rep.id) !== -1) boutonsInvitation(a, moments, conteneur, extra, opts);
    return a;
  }
  function boutonsInvitation(a, moments, conteneur, extra, opts) {
    var I = RE().invitation || {}, p = h('span', 'fo-invite');
    p.appendChild(lien(D.page === 'accueil' ? 'test/' : '../test/', 'btn second', I.oui || ''));
    var non = h('button', 'fo-lien fo-plus-tard', [I.non || '']); non.type = 'button';
    non.addEventListener('click', function () { var s = etat(), it = s.it || [0, 0]; s.it = [Math.min(2, it[0] + 1), pasFaits(s)]; ecrire(s); parler(moments, conteneur, extra, opts); });
    p.appendChild(non); (a.querySelector('p') || a).appendChild(p);
  }

  function decode(t) {
    try { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; return JSON.parse(decodeURIComponent(escape(atob(t)))); } catch (e) { return null; }
  }
  function encode(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function fusion(a, b) {
    var x = a || {}, y = b || {}, test = (y.date && (!x.date || y.date > x.date)) ? y : x;
    var o = { niveau: test.niveau || '', rythme: test.rythme || '', date: test.date || '', faits: {}, sceaux: {} };
    IDS.forEach(function (niv) {
      var f = {}, n = 0;
      [((x.faits || {})[niv]) || {}, ((y.faits || {})[niv]) || {}].forEach(function (src) { for (var id in src) if (src[id] === true && /^[a-z0-9-]{1,40}$/.test(id) && !f[id]) { f[id] = true; n++; } });
      if (n) o.faits[niv] = f;
      var sx = Number((x.sceaux || {})[niv]) || 0, sy = Number((y.sceaux || {})[niv]) || 0;
      if (sx || sy) o.sceaux[niv] = Math.max(sx, sy);
    });
    var ac = {};
    [x, y].forEach(function (v) {
      if (v.regle === 2) { for (var k in (v.acquis || {})) if (v.acquis[k] === true && IDS.indexOf(k) !== -1) ac[k] = true; }
      else for (var n in (v.sceaux || {})) if (IDS.indexOf(n) !== -1 && Number(v.sceaux[n]) >= 4) ac[n] = true;
    });
    o.regle = 2; o.acquis = ac;
    var dx = x.dernier, dy = y.dernier;
    if (dx || dy) o.dernier = !dx ? dy : !dy ? dx : (String(dy.date) > String(dx.date) ? dy : dx);
    var rv = {};
    var su = {};
    [x, y].forEach(function (v) { var t = { rev: v.rev || {}, relire: v.relire || {}, sues: v.sues, qj: v.qj }; migrerCles(t); entretienRevisions(t);
      for (var k in t.rev) { var r = t.rev[k]; if (FORME_CLE.test(k) && r && /^\d{4}-\d{2}-\d{2}$/.test(r[0]) && /^\d{4}-\d{2}-\d{2}$/.test(r[2])) rv[k] = unirRevision(rv[k], r); }
      for (var q in (t.sues || {})) if (!su[q] || t.sues[q] > su[q]) su[q] = t.sues[q]; });
    sortirSues(rv, su);
    var rl = {};
    [x, y].forEach(function (v) { var t = { relire: v.relire || {} }; migrerCles(t); v = t; for (var k in (v.relire || {})) if (FORME_CLE.test(k) && /^\d{4}-\d{2}-\d{2}$/.test(v.relire[k]) && !rv[k] && !su[k] && (!rl[k] || v.relire[k] < rl[k])) rl[k] = v.relire[k]; });
    o.relire = rl;
    var px = x.profil && Array.isArray(x.profil.r) ? x.profil : null, py = y.profil && Array.isArray(y.profil.r) ? y.profil : null;
    if (px || py) o.profil = !px ? py : !py ? px : (String(py.date) > String(px.date) ? py : px);
    if (x.lc === true || x.lc === false) o.lc = x.lc; else if (y.lc === true || y.lc === false) o.lc = y.lc;
    ['av', 'lecture'].forEach(function (k) { var v = /^[a-z0-9-]{1,20}$/.test(String(x[k] || '')) ? x[k] : /^[a-z0-9-]{1,20}$/.test(String(y[k] || '')) ? y[k] : ''; if (v) o[k] = v; });
    o.rev = rv; for (var ks in su) { o.sues = su; break; }
    var pp = {};
    [x, y].forEach(function (v) { var src = v.pierres && typeof v.pierres === 'object' ? v.pierres : {}; for (var id in src) if (/^[a-z0-9-]{1,40}$/.test(id) && /^\d{4}-\d{2}-\d{2}$/.test(String(src[id])) && (!pp[id] || String(src[id]) < pp[id])) pp[id] = String(src[id]); });
    o.pierres = pp; syncPierres(o);
    var es = {};
    [x, y].forEach(function (v) { for (var n in (v.essais || {})) { var e = v.essais[n]; if (IDS.indexOf(n) !== -1 && Array.isArray(e) && e.length === 3 && /^\d{4}-\d{2}-\d{2}$/.test(String(e[2])) && (!es[n] || e[2] >= es[n][2])) es[n] = [Number(e[0]) || 0, Number(e[1]) || 0, String(e[2])]; } });
    o.essais = es;
    var qx = x.qj && { d: x.qj.d, k: cleNeuve(x.qj.k), ok: x.qj.ok }, qy = y.qj && { d: y.qj.d, k: cleNeuve(y.qj.k), ok: y.qj.ok }; if (qx || qy) o.qj = !qx ? qy : !qy ? qx : (String(qy.d) > String(qx.d) ? qy : qx);
    var nl = [];
    [x, y].forEach(function (v) { (Array.isArray(v.nl) ? v.nl : []).forEach(function (id) { if (typeof id === 'string' && /^[a-z0-9:-]{1,90}$/.test(id) && nl.indexOf(id) === -1) nl.push(id); }); });
    if (nl.length) o.nl = nl.slice(-60);
    var fv = {}, unFav = false;
    [x, y].forEach(function (v) { var f = v.fav && typeof v.fav === 'object' && !Array.isArray(v.fav) ? v.fav : {}; for (var k in f) { var t = f[k]; if (/^[mb]:[a-z0-9-]{1,60}$/.test(k) && typeof t === 'number' && t % 1 === 0 && t !== 0 && (fv[k] === undefined || Math.abs(t) > Math.abs(fv[k]) || (Math.abs(t) === Math.abs(fv[k]) && t < 0))) { fv[k] = t; unFav = true; } } });
    if (unFav) o.fav = window.StoneFavoris ? window.StoneFavoris.propres(fv) : fv;
    var en = ['test', 'direct'].indexOf(x.entree) !== -1 ? x.entree : ['test', 'direct'].indexOf(y.entree) !== -1 ? y.entree : ''; if (en) o.entree = en;
    var sjx = Array.isArray(x.sj) && /^\d{4}-\d{2}-\d{2}$/.test(x.sj[1]) ? x.sj : null, sjy = Array.isArray(y.sj) && /^\d{4}-\d{2}-\d{2}$/.test(y.sj[1]) ? y.sj : null;
    if (sjx || sjy) o.sj = !sjx ? sjy : !sjy ? sjx : (sjy[1] > sjx[1] || (sjy[1] === sjx[1] && sjy[0] > sjx[0]) ? sjy : sjx);
    var itx = Array.isArray(x.it) ? x.it : null, ity = Array.isArray(y.it) ? y.it : null;
    if (itx || ity) o.it = !itx ? ity : !ity ? itx : (ity[0] > itx[0] || (ity[0] === itx[0] && ity[1] > itx[1]) ? ity : itx);
    if (IDS.indexOf(o.niveau) === -1) o.niveau = '';
    return o;
  }
  function L(k) { return (D.reglages && D.reglages.libelles && D.reglages.libelles[k]) || k; }
  function rythmeEnClair() { var R = rg(); return 'Une question ratée revient ' + R.premierRetour + ' jours après, puis ' + (R.ensuite === 7 ? 'chaque semaine' : 'tous les ' + R.ensuite + ' jours') + ', jusqu’à ' + R.bonnesPourSortir + ' bonnes réponses de suite. Au bout de ' + R.limite + ' jours, elle passe dans « ' + L('aRelire') + ' ».'; }
  function rg() { return (D.reglages && D.reglages.revision) || { premierRetour: 2, ensuite: 7, bonnesPourSortir: 2, limite: 30 }; }
  function memoireSues() { return rg().memoireSues || rg().limite + 5; }
  function jour(dans) { var d = new Date(); d.setDate(d.getDate() + (dans || 0)); return d.getFullYear() + '-' + (d.getMonth() < 9 ? '0' : '') + (d.getMonth() + 1) + '-' + (d.getDate() < 10 ? '0' : '') + d.getDate(); }
  function cleNeuve(k) { var m = /^([a-z]+):(\d{1,2})$/.exec(k || ''), l = m && D.revision && D.revision[m[1]]; return l && l[Number(m[2])] && l[Number(m[2])].cle ? l[Number(m[2])].cle : String(k || ''); }
  function repondueLe(r) { return /^\d{4}-\d{2}-\d{2}$/.test(String(r[3])) && r[3] <= jour(1) ? r[3] : ''; }
  function unirRevision(a, b) {
    function net(r) { var d = repondueLe(r); return d ? [r[0], r[1], r[2], d] : [r[0], r[1], r[2]]; }
    if (!a) return net(b);
    var da = repondueLe(a), db = repondueLe(b); if (da !== db) return net(da > db ? a : b);
    var o = [a[0] < b[0] ? a[0] : b[0], Math.min(a[1] || 0, b[1] || 0), a[2] < b[2] ? a[2] : b[2]]; if (da) o.push(da); return o;
  }
  function sortirSues(rev, sues) { for (var k in sues) { var r = rev[k], d = r ? repondueLe(r) : ''; if (r && d && (d > sues[k] || (d === sues[k] && !r[1]))) delete sues[k]; else delete rev[k]; } }
  function questionDe(k) { return PAR_CLE[cleNeuve(k)] || null; }
  function migrerCles(s) {
    var change = false;
    ['rev', 'relire', 'sues'].forEach(function (champ) { var o = s[champ]; if (!o || typeof o !== 'object') return; for (var k in o) { var n = cleNeuve(k); if (n === k) continue; var v = o[k]; delete o[k]; change = true;
      if (!(n in o)) o[n] = v; else if (champ === 'rev' && Array.isArray(v) && Array.isArray(o[n])) o[n] = unirRevision(o[n], v); else if (champ === 'relire' && v < o[n]) o[n] = v; else if (champ === 'sues' && v > o[n]) o[n] = v; } });
    if (s.qj && s.qj.k) { var nq = cleNeuve(s.qj.k); if (nq !== s.qj.k) { s.qj.k = nq; change = true; } }
    return change;
  }
  function entretienRevisions(s) {
    var R = rg(), aj = jour(0), change = false; s.rev = s.rev || {};
    for (var k in s.rev) {
      var r = s.rev[k];
      if (!r || r.length < 3) { var d = jour(R.ensuite); s.rev[k] = [r && r[0] < d ? r[0] : d, r && r[1] >= 1 ? 1 : 0, jour(R.limite)]; change = true; r = s.rev[k]; }
      if (r[2] < aj) { s.relire = s.relire || {}; s.relire[k] = aj; delete s.rev[k]; change = true; }
    }
    var vieux = jour(-memoireSues()), reste = 0; if (s.sues) { for (var q in s.sues) { if (!FORME_CLE.test(q) || !/^\d{4}-\d{2}-\d{2}$/.test(String(s.sues[q])) || s.sues[q] < vieux || s.sues[q] > jour(1)) { delete s.sues[q]; change = true; } else reste++; } if (!reste) delete s.sues; }
    return change;
  }
  function revue(s, k, ok) {
    var R = rg(); s.rev = s.rev || {}; var r = s.rev[k];
    if (!ok) { s.rev[k] = [jour(R.premierRetour), 0, (r && r[2]) || jour(R.limite), jour(0)]; if (s.relire) delete s.relire[k]; if (s.sues) delete s.sues[k]; return; }
    if (!r || r[0] > jour(0)) return;
    var b = (r[1] || 0) + 1; if (b >= R.bonnesPourSortir) { delete s.rev[k]; s.sues = s.sues || {}; s.sues[k] = jour(0); } else s.rev[k] = [jour(R.ensuite), b, r[2], jour(0)];
  }
  function aConsolider(s) { var aj = jour(0), l = []; for (var k in (s.rev || {})) if (questionDe(k) && s.rev[k][0] <= aj) l.push(k); return l.sort(function (a, b) { return s.rev[a][0] < s.rev[b][0] ? -1 : 1; }); }
  function prochaineRevision(s) { var d = ''; for (var k in (s.rev || {})) if (questionDe(k) && (!d || s.rev[k][0] < d)) d = s.rev[k][0]; return d; }
  function dateFr(d) { return d.split('-').reverse().slice(0, 2).join('/'); }
  function questionDuJour(s) {
    var aj = jour(0);
    if (s.qj && s.qj.d === aj && questionDe(s.qj.k)) return s.qj.k;
    var dues = aConsolider(s); if (dues.length) return dues[0];
    var pool = [];
    IDS.forEach(function (niv) { if ((s.sceaux[niv] || 0) > 0 || (s.essais && s.essais[niv]) || sceau(s, niv)) (D.revision[niv] || []).forEach(function (q) { if (q.jour && q.cle) pool.push(q.cle); }); });
    var n = 0; for (var c = 0; c < aj.length; c++) n = (n * 31 + aj.charCodeAt(c)) % 9973;
    return pool.length ? pool[n % pool.length] : '';
  }
  function graine() { try { var g = localStorage.getItem('stone_parcours_graine'); if (!g) { g = String(Math.floor(Math.random() * 1e9)); localStorage.setItem('stone_parcours_graine', g); } return g; } catch (e) { return '1'; } }
  function melange(n, cle) {
    var t = graine() + '|' + jour(0) + '|' + cle, x = 7; for (var c = 0; c < t.length; c++) x = (x * 31 + t.charCodeAt(c)) % 2147483647;
    var o = []; for (var i = 0; i < n; i++) o.push(i);
    for (var j = n - 1; j > 0; j--) { x = (x * 48271) % 2147483647; var r = x % (j + 1), v = o[j]; o[j] = o[r]; o[r] = v; }
    return o;
  }
  function pourquoiPas(q, j) { var p = q.pourquoi && q.pourquoi[j]; return p ? p.charAt(0).toUpperCase() + p.slice(1) + ' ' : ''; }
  function lireSuite(el) { if (!document.contains(el) || !el.getClientRects().length) return; el.tabIndex = -1; el.focus({ preventScroll: true }); }
  function montrerCorrection(box, ex) {
    var barre = document.querySelector('.ep-barre'), r = barre && barre.getBoundingClientRect(), bas = r && r.height && r.width >= window.innerWidth - 1 ? r.top : window.innerHeight;
    var PO = (D.reglages && D.reglages.pose) || {}, fin = (box.querySelector('.fo-apres') || ex).getBoundingClientRect().bottom + (PO.margeSuivantPx || 0);
    var d = Math.min(fin - bas, ex.getBoundingClientRect().top - (PO.margeHautPx || 72));
    if (d > 0) window.scrollBy({ top: d, behavior: calme ? 'auto' : 'smooth' });
  }
  function carteQuestion(k, rel, fini, rate) {
    var x = questionDe(k), box = h('div', 'fo-qj-q'); if (!x) return box;
    box.appendChild(h('p', 'fo-qj-texte', [x.q.question]));
    if (x.niv !== D.niveau) box.appendChild(h('p', 'fo-note', ['Niveau ' + nomNiveau(x.niv)]));
    var l = h('div', 'fo-choix-liste'), ex = h('p', 'fo-expl'); ex.hidden = true;
    melange(x.q.choix.length, k).forEach(function (j) {
      var c = x.q.choix[j], b = h('button', 'fo-choix', [c]); b.type = 'button'; b.setAttribute('data-j', j);
      b.addEventListener('click', function () {
        var ok = j === x.q.bonne, bs = l.querySelectorAll('button');
        for (var t = 0; t < bs.length; t++) { bs[t].disabled = true; if (Number(bs[t].getAttribute('data-j')) === x.q.bonne) bs[t].classList.add('juste'); }
        if (!ok) b.classList.add('faux');
        ex.textContent = insec((ok ? 'Juste. ' : rate ? rate(x.q) + ' ' : 'Pas tout à fait. ' + pourquoiPas(x.q, j)) + x.q.explication);
        if (x.q.article) { ex.appendChild(txt(' ')); ex.appendChild(lien(rel + 'blog/' + x.q.article + '/', '', 'Relire l’article')); }
        ex.hidden = false; fini(ok); lireSuite(ex); if (!ok) montrerCorrection(box, ex);
      });
      l.appendChild(b);
    });
    box.appendChild(l); box.appendChild(ex);
    return box;
  }
  function canon(o) { return JSON.stringify(o, function (k, v) { if (!v || typeof v !== 'object' || Array.isArray(v)) return v; var r = {}; Object.keys(v).sort().forEach(function (x) { r[x] = v[x]; }); return r; }); }
  function appliquerRetour(x) {
    if (!x || !x.progression || typeof x.progression !== 'object' || Array.isArray(x.progression) || !FORME_MARQUE.test(String(x.marque || '')) || (x.mode !== 'fusionner' && x.mode !== 'remplacer')) return false;
    var mienne = typeof x.de === 'string' ? x.de : lisCle(LIEN.marque), cote = lisObjet(LIEN.cote), brut = lisCle(CLE), ici = lire(), phrases = ouvrages(), neuve;
    if (x.mode === 'remplacer' && mienne !== x.marque) {
      var cle = mienne || 'sans-marque', deja = cote[cle];
      cote[cle] = { p: deja ? fusion(ici, deja.p) : ici, o: deja ? Object.assign({}, deja.o, phrases) : phrases };
      var rendue = cote[x.marque];
      if (!poseCle(LIEN.cote, JSON.stringify(cote))) return false;
      neuve = rendue ? fusion(x.progression, rendue.p) : fusion({}, x.progression);
      if (!poseCle(CLE, JSON.stringify(neuve))) return false;
      poseCle(CLE_OUVRAGES, rendue ? JSON.stringify(rendue.o || {}) : ''); poseCle(LIEN.avant, '');
    } else {
      neuve = fusion(ici, x.progression);
      if (cote[x.marque]) { neuve = fusion(neuve, cote[x.marque].p); poseCle(CLE_OUVRAGES, JSON.stringify(Object.assign({}, cote[x.marque].o, phrases))); }
      if (canon(neuve) !== canon(ici)) { if (!poseCle(CLE, JSON.stringify(neuve))) return false; }
    }
    if (cote[x.marque]) { delete cote[x.marque]; poseCle(LIEN.cote, Object.keys(cote).length ? JSON.stringify(cote) : ''); }
    poseCle(LIEN.marque, x.marque); poseCle(LIEN.refus, ''); poseCle(LIEN.delie, '');
    etat();
    if (x.mode === 'fusionner' && !mienne) poseCle(LIEN.avant, JSON.stringify({ avant: brut, apres: lisCle(CLE) }));
    if (neuve.nl && window.StoneNouveautes) window.StoneNouveautes.fusionner(neuve.nl);
    return canon(neuve) !== canon(ici);
  }
  var revenu = false;
  (function () {
    var brut = lisCle(LIEN.retour); if (!brut) return;
    var x = null; try { x = JSON.parse(brut); } catch (e) {  }
    appliquerRetour(x);
    poseCle(LIEN.retour, '');
  })();
  var mRetour = /^#p=([A-Za-z0-9_-]{1,12000})(?:&m=([A-Za-z0-9_-]{8,64}))?(?:&o=(fusionner|remplacer))?$/.exec(location.hash);
  if (mRetour) {
    var duCompte = decode(mRetour[1]);
    if (duCompte && typeof duCompte === 'object') {
      if (mRetour[2]) revenu = appliquerRetour({ mode: mRetour[3] || 'fusionner', marque: mRetour[2], progression: duCompte }) || revenu;
      else { var fus = fusion(lire(), duCompte); ecrire(fus); if (fus.nl && window.StoneNouveautes) window.StoneNouveautes.fusionner(fus.nl); revenu = true; }
    }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {  }
  }

  function medaille(niv, gagne) {
    var m = svg((D.sceaux && D.sceaux[niv]) || '', 'fo-sceau' + (gagne ? ' gagne' : '')), mt = metal(niv);
    m.style.setProperty('--fo-metal', mt.milieu); m.setAttribute('data-metal', mt.metal || '');
    m.setAttribute('role', 'img'); m.setAttribute('aria-label', (gagne ? 'Sceau obtenu : ' : 'Sceau à gagner : ') + nomNiveau(niv));
    m.appendChild(h('small', '', [nomNiveau(niv)]));
    return m;
  }
  function metal(niv) { return (D.metaux && D.metaux[niv]) || { metal: 'or', clair: '#f6e3b8', milieu: '#d8b273', sombre: '#8f6d36' }; }
  function eclats(niv, depuis, nombre) {
    try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { return; }
    var c = document.createElement('canvas'), x = c.getContext && c.getContext('2d'); if (!x || !window.requestAnimationFrame) return;
    var W = window.innerWidth, H = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = W * dpr; c.height = H * dpr; c.className = 'fo-eclats'; c.setAttribute('aria-hidden', 'true'); x.scale(dpr, dpr);
    document.body.appendChild(c);
    var mt = metal(niv), teintes = [mt.clair, mt.milieu, mt.sombre, '#d8b273', '#eef1f7'], ox = W / 2, oy = H / 3, pluie = !depuis;
    if (depuis && depuis.getBoundingClientRect) { var b = depuis.getBoundingClientRect(); ox = b.left + 18; oy = b.top + b.height / 2; }
    var ps = [];
    for (var i = 0; i < nombre; i++) {
      var a = pluie ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - .5) * 2.2, v = pluie ? 4 + Math.random() * 9 : 2 + Math.random() * 5;
      ps.push({ x: pluie ? Math.random() * W : ox, y: pluie ? -20 - Math.random() * H * .4 : oy, vx: pluie ? (Math.random() - .5) * 3 : Math.cos(a) * v, vy: pluie ? 2 + Math.random() * 4 : Math.sin(a) * v,
        t: 4 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, f: i % 3, c: teintes[i % teintes.length] });
    }
    var debut = null, duree = pluie ? 3200 : 1100;
    var pas = function (ts) {
      if (debut === null) debut = ts; var e = ts - debut; x.clearRect(0, 0, W, H);
      x.globalAlpha = Math.max(0, 1 - Math.max(0, e - duree * .6) / (duree * .4));
      ps.forEach(function (p) {
        p.vy += pluie ? .06 : .22; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.beginPath();
        if (p.f === 0) { x.moveTo(0, -p.t); x.lineTo(p.t * .9, p.t * .7); x.lineTo(-p.t * .9, p.t * .7); }
        else if (p.f === 1) x.rect(-p.t / 2, -p.t / 4, p.t, p.t / 2);
        else x.arc(0, 0, p.t / 3, 0, Math.PI * 2);
        x.closePath(); x.fill(); x.restore();
      });
      if (e < duree) window.requestAnimationFrame(pas); else if (c.parentNode) c.parentNode.removeChild(c);
    };
    window.requestAnimationFrame(pas);
  }
  function imageSceau(niv, fini) {
    var mt = metal(niv);
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1080;
    var x = c.getContext && c.getContext('2d'); if (!x) return null;
    x.fillStyle = '#0b1220'; x.fillRect(0, 0, 1080, 1080);
    var g = x.createRadialGradient(540, 430, 40, 540, 430, 260); g.addColorStop(0, mt.clair); g.addColorStop(.55, mt.milieu); g.addColorStop(1, mt.sombre);
    x.fillStyle = g; x.beginPath(); x.arc(540, 430, 250, 0, Math.PI * 2); x.fill();
    x.textAlign = 'center'; x.fillStyle = mt.milieu; x.font = 'bold 40px Georgia, serif';
    x.fillText((D.nomParcours || '').toUpperCase(), 540, 770);
    x.fillStyle = '#eef1f7'; x.font = 'bold 72px Georgia, serif';
    x.fillText('Sceau ' + nomNiveau(niv), 540, 860);
    x.fillStyle = '#b3bdd0'; x.font = '36px Georgia, serif';
    x.fillText('Apprendre la bourse, pierre après pierre', 540, 930);
    x.fillText((D.domaine || '').replace(/^https?:\/\//, '') + '/formation/', 540, 990);
    var etp = (D.reglages && D.reglages.pierre && D.reglages.pierre.etatPartage) || 'fete';
    if (!window.Image) { fini(c); return; }
    var fait0 = false, fin = function () { if (!fait0) { fait0 = true; fini(c); } };
    var pose = function (dessin, px, py, cote, suite) {
      if (!dessin) return suite();
      var im = new Image();
      im.onload = function () { try { x.drawImage(im, px, py, cote, cote); } catch (e) {  } suite(); };
      im.onerror = suite;
      if (!/xmlns=/.test(dessin)) dessin = dessin.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(/\swidth=/.test(dessin.slice(0, dessin.indexOf('>'))) ? dessin : dessin.replace('<svg', '<svg width="' + cote + '" height="' + cote + '"'));
    };
    setTimeout(fin, 1500);
    pose(D.sceaux && D.sceaux[niv], 272, 162, 536, function () { pose(window.Pierre && window.Pierre.dessin(etp), 790, 520, 230, fin); });
  }
  function boutonPartage(niv) {
    var b = h('button', 'btn second fo-partage', ['Partager mon sceau']); b.type = 'button';
    b.addEventListener('click', function () {
      var texte = 'J\'ai obtenu le sceau ' + nomNiveau(niv) + ' (' + (D.nomParcours || '') + '). Apprends la bourse pas à pas : ' + (D.domaine || '') + '/formation/';
      function lienWa() { window.open('https://wa.me/?text=' + encodeURIComponent(texte), '_blank', 'noopener'); }
      if (!navigator.canShare || !window.File) return lienWa();
      imageSceau(niv, function (c) { if (!c || !c.toBlob) return lienWa(); c.toBlob(function (blob) {
        var f = blob && new File([blob], 'sceau-' + niv + '.png', { type: 'image/png' });
        if (f && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: texte }).catch(function () {  });
        else lienWa();
      }, 'image/png'); });
    });
    return b;
  }

  function carteJour(zj, rel, lienConsolider) {
    var dessinerJour = function () {
      var s2 = etat(), k = questionDuJour(s2), aj = jour(0), fait1 = s2.qj && s2.qj.d === aj, n0 = serie(s2);
      zj.innerHTML = ''; if (!k) { zj.hidden = true; return; }
      zj.appendChild(h('small', '', [Lr('questionJour') + (aConsolider(s2).indexOf(k) !== -1 ? ' · à consolider' : '')]));
      if (n0) zj.appendChild(h('span', 'fo-serie', [texteSerie(n0)]));
      var reste1 = function (s3) {
        var n = aConsolider(s3).length, pz = h('p', 'fo-note');
        if (n && lienConsolider) { pz.appendChild(txt(pluriel(n, 'pierre') + ' à consolider : ')); pz.appendChild(lien(lienConsolider, '', lienConsolider.charAt(0) === '#' ? 'les revoir plus bas' : 'les revoir dans ' + (D.moiMot || ''))); pz.appendChild(txt('.')); }
        else pz.appendChild(txt('Prochaine question demain.'));
        return pz;
      };
      if (fait1) {
        var x = questionDe(s2.qj.k);
        zj.appendChild(h('b', '', [s2.qj.ok ? 'Faite et juste.' : 'Faite. Elle reviendra dans ' + rg().premierRetour + ' jours.']));
        if (x) zj.appendChild(h('span', '', [x.q.question]));
        zj.appendChild(reste1(s2));
      } else {
        zj.appendChild(carteQuestion(k, rel, function (ok) {
          var s3 = etat(); revue(s3, k, ok); s3.qj = { d: aj, k: k, ok: ok }; marquerJour(s3); ecrire(s3);
          var sr = zj.querySelector('.fo-serie'), t = texteSerie(serie(s3)); if (sr) sr.textContent = t; else zj.insertBefore(h('span', 'fo-serie', [t]), zj.children[1] || null);
          parler(['question_jour'], zj, { qjJuste: ok });
          zj.appendChild(reste1(s3));
        }));
      }
      zj.hidden = false;
    };
    dessinerJour();
  }

  function RL() { return (D.reglages && D.reglages.lecture) || { modes: [] }; }
  function modeLecture(s) { var m = s.lecture; return RL().modes.some(function (x) { return x.id === m; }) ? m : RL().defaut; }
  function vitesseLecture() {
    var s = etat(), m = modeLecture(s); if (!s.lecture || m !== s.lecture || !window.UnSeulLecteur || !window.UnSeulLecteur.vitesse) return;
    var x = RL().modes.filter(function (k) { return k.id === m; })[0]; if (x && x.vitesse) window.UnSeulLecteur.vitesse(x.vitesse);
  }
  function lecteursCartes(finie) {
    var Ls = [].slice.call(document.querySelectorAll('.fo-liseuse')); if (!Ls.length) return;
    var appliquer = function () {
      var s = etat(), m = modeLecture(s), choisi = !!s.lecture && m === s.lecture;
      vitesseLecture();
      document.documentElement.setAttribute('data-lecture', m);
      Ls.forEach(function (L) {
        L.setAttribute('data-mode', m); L.removeAttribute('data-deplie');
        var q = L.querySelector('.fo-mode-q'); if (q) q.hidden = choisi;
        [].forEach.call(L.querySelectorAll('[data-mode][role="radio"]'), function (b) { var oui = b.getAttribute('data-mode') === m; b.setAttribute('aria-checked', oui ? 'true' : 'false'); b.tabIndex = oui ? 0 : -1; });
        var pl = L.querySelector('[data-plus]'); if (pl) { pl.hidden = m === 'lente' || !L.querySelector('.fo-fiche-l'); pl.textContent = RL().enSavoirPlus; }
        aller(L, 0);
      });
    };
    var visibles = function (L) { return [].filter.call(L.querySelectorAll('.fo-fiche'), function (c) { return c.offsetParent !== null || getComputedStyle(c).display !== 'none'; }).sort(function (a, b) { return (Number(getComputedStyle(a).order) || 0) - (Number(getComputedStyle(b).order) || 0); }); };
    var compter = function (L) {
      var v = visibles(L), ol = L.querySelector('.fo-fiches'), i = 0, best = 1e9;
      v.forEach(function (c, k) { var d = Math.abs(c.getBoundingClientRect().left - ol.getBoundingClientRect().left); if (d < best) { best = d; i = k; } });
      L._i = i; if (v[i]) { ol.style.height = (v[i].offsetHeight + 4) + 'px'; }
      var n = L.querySelector('.fo-fiche-n'); if (n) n.textContent = String(RL().carteN).replace('{i}', i + 1).replace('{n}', v.length);
      var bs = L.querySelectorAll('[data-carte]'); if (bs.length === 2) { bs[0].disabled = i <= 0; bs[1].disabled = i >= v.length - 1; }
      if (n) n.hidden = v.length < 2; [].forEach.call(bs, function (b) { b.hidden = v.length < 2; });
      if (finie && v.length > 1 && i === v.length - 1 && !L._finie && L.closest('details').open) { L._finie = true; finie(L); }
      return v;
    };
    var aller = function (L, i) { var v = visibles(L), ol = L.querySelector('.fo-fiches'); i = Math.max(0, Math.min(v.length - 1, i)); if (v[i]) ol.scrollTo({ left: ol.scrollLeft + v[i].getBoundingClientRect().left - ol.getBoundingClientRect().left, behavior: 'auto' }); L._i = i; compter(L); };
    Ls.forEach(function (L) {
      var ol = L.querySelector('.fo-fiches'), t = null;
      ol.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { compter(L); }, 80); });
      ol.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); aller(L, (L._i || 0) + d); } });
      var voir = function () { var t = ol.getBoundingClientRect().top; if (t < 64) window.scrollBy(0, t - 72); };
      [].forEach.call(L.querySelectorAll('[data-carte]'), function (b) { b.addEventListener('click', function () { aller(L, (L._i || 0) + Number(b.getAttribute('data-carte'))); voir(); }); });
      var pl = L.querySelector('[data-plus]');
      if (pl) pl.addEventListener('click', function () { var on = !L.hasAttribute('data-deplie'); if (on) L.setAttribute('data-deplie', ''); else L.removeAttribute('data-deplie'); pl.textContent = on ? RL().replier : RL().enSavoirPlus; aller(L, on ? (L._i || 0) + 1 : 0); });
      var rg = [].slice.call(L.querySelectorAll('[data-mode][role="radio"]'));
      rg.forEach(function (b, k) {
        b.addEventListener('click', function () { var s = etat(); s.lecture = b.getAttribute('data-mode'); ecrire(s); appliquer(); voir(); });
        b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault(); var x = rg[(k + d + rg.length) % rg.length]; x.click(); x.focus(); });
      });
      var det = L.closest('details'); if (det) det.addEventListener('toggle', function () { if (det.open) aller(L, 0); });
    });
    appliquer();
    window.addEventListener('storage', function (e) { if (e.key === CLE) appliquer(); });
    var rt = null; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { Ls.forEach(function (L) { aller(L, L._i || 0); }); }, 120); });
  }
  function questionsEclair(repondue) {
    [].forEach.call(document.querySelectorAll('.fo-eclair[data-eclair]'), function (z) {
      var k = z.getAttribute('data-eclair'); if (!questionDe(k)) return;
      var comptee = false, suiteRate = null;
      var rate = function (q) { return Lf('eclairRate', { bonne: q.choix[q.bonne] }); };
      var repond = function (ok) {
        var s = etat(); revue(s, k, ok); ecrire(s); parler(['question_jour'], z, { qjJuste: ok });
        var dja = z.querySelector('.fo-apres'), exp = z.querySelector('.fo-expl'); if (dja && exp) z.querySelector('.fo-qj-q').insertBefore(dja, ok ? exp : exp.nextSibling);
        if (repondue && !comptee) { comptee = true; repondue(z, !ok);  }
        if (ok) return;
        suiteRate = h('div', 'fo-rate');
        var b = h('button', 'btn second fo-reessayer', [L('reessayer')]); b.type = 'button';
        b.addEventListener('click', function () { var neuve = carteQuestion(k, '../../', repond, rate), ap = z.querySelector('.fo-apres'); z.replaceChild(neuve, z.querySelector('.fo-qj-q')); if (ap) neuve.insertBefore(ap, neuve.querySelector('.fo-expl')); z.removeChild(suiteRate); var p = neuve.querySelector('button'); if (p) p.focus({ preventScroll: true }); });
        suiteRate.appendChild(b); suiteRate.appendChild(h('p', 'fo-note', [Lf('eclairRevient', { n: rg().premierRetour })]));
        z.appendChild(suiteRate);
      };
      z.appendChild(carteQuestion(k, '../../', repond, rate));
      z.hidden = false;
    });
  }

  function parchemin(ol) {
    var N = Math.max(3, Number(getComputedStyle(ol).getPropertyValue('--fo-colonnes')) || 4), H = 92, ecarts = [4, -5, 5, -3, 3];
    var pas = [].slice.call(ol.querySelectorAll('.fo-pas:not(.fo-pas-sceau)')), sc = ol.querySelector('.fo-pas-sceau'), pts = [], ici = -1;
    pas.forEach(function (li, i) {
      var r = Math.floor(i / N), c = i % N; if (r % 2) c = N - 1 - c;
      var dy = ecarts[(i * 2 + r) % ecarts.length];
      li.style.gridRow = r + 1; li.style.gridColumn = c + 1; li.style.setProperty('--dy', dy + 'px');
      pts.push([(c + .5) * 100, r * H + 60 + dy, r % 2 ? -1 : 1]);
      if (li.classList.contains('actuelle')) ici = i;
      var m = li.querySelector('.fo-pas-stone'); if (m) m.remove();
    });
    var rangs = Math.ceil(pas.length / N), pris = pas.length % N, finis = ici < 0 && pas.every(function (li) { return li.classList.contains('posee'); });
    if (sc) {
      var libre = pris ? N - pris : 0, sens = (rangs - 1) % 2;
      if (libre >= 2) { sc.style.gridRow = rangs; sc.style.gridColumn = sens ? '1 / span ' + libre : (pris + 1) + ' / span ' + libre; pts.push([(sens ? libre / 2 : pris + libre / 2) * 100, (rangs - 1) * H + 56, 1]); }
      else { rangs++; sc.style.gridRow = rangs; sc.style.gridColumn = '1 / -1'; pts.push([N * 50, (rangs - 1) * H + 56, 1]); }
    }
    var tracer = function (n) {
      var d = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var k = 1; k <= n; k++) { var a = pts[k - 1], b = pts[k], memeRang = Math.abs(a[1] - b[1]) < H / 2, x = a[0] + a[2] * 52;
        d += memeRang ? ' C' + (a[0] + b[0]) / 2 + ' ' + (a[1] + 14) + ' ' + (a[0] + b[0]) / 2 + ' ' + (b[1] - 14) + ' ' + b[0] + ' ' + b[1]
          : a[0] === b[0] ? ' C' + x + ' ' + a[1] + ' ' + x + ' ' + b[1] + ' ' + b[0] + ' ' + b[1] : ' C' + a[0] + ' ' + (a[1] + 60) + ' ' + b[0] + ' ' + (b[1] - 70) + ' ' + b[0] + ' ' + b[1]; }
      return d;
    };
    var haut = rangs * H + 28, sv = ol.parentNode.querySelector('.fo-sentier'); if (!sv || !pts.length) return;
    ol.style.gridTemplateRows = 'repeat(' + (rangs - 1) + ',' + H + 'px) ' + (H + 28) + 'px';
    sv.setAttribute('viewBox', '0 0 ' + N * 100 + ' ' + haut); sv.setAttribute('preserveAspectRatio', 'none'); sv.style.height = haut + 'px';
    var tout = tracer(pts.length - 1), fait = finis ? tout : ici > 0 ? tracer(ici) : '';
    sv.innerHTML = '<path class="se-bord" d="' + tout + '"/><path class="se-terre" d="' + tout + '"/>' + (fait ? '<path class="se-fait" d="' + fait + '"/>' : '');
    ol.classList.toggle('a-ici', ici >= 0);
    var P0 = (((D.reglages && D.reglages.pierre) || {}).portraits || {}).cheminIci;
    if (ici >= 0 && P0 && window.Pierre) { var sp = h('span', 'fo-pas-stone'); sp.setAttribute('aria-hidden', 'true'); sp.setAttribute('data-pm', 'cheminIci'); sp.innerHTML = window.Pierre.dessin(P0.expression); pas[ici].querySelector('.fo-rond').appendChild(sp); }
  }

  function rangees(n) {
    var b = 2, t = 2; while (t < n) { b++; t += b; }
    var l = [], x = t - n; for (var k = b; k >= 2; k--) l.push(k);
    for (var j = l.length - 1; j >= 0 && x > 0; j--, x--) l[j]--;
    return l.filter(function (v) { return v > 0; });
  }
  function dessinStone(cle, el) {
    var r = (((D.reglages && D.reglages.pierre) || {}).portraits || {})[cle]; if (!r || !window.Pierre || !el) return;
    var sp = h('span', 'fo-pas-stone'); sp.setAttribute('aria-hidden', 'true'); sp.setAttribute('data-pm', cle); sp.innerHTML = window.Pierre.dessin(r.expression); el.insertBefore(sp, el.firstChild);
  }
  function pyramide(ol, niv, s, C) {
    var pas = [].slice.call(ol.querySelectorAll('.fo-pas:not(.fo-pas-sceau)')), sc = ol.querySelector('.fo-pas-sceau'); if (!pas.length) return;
    var l = rangees(pas.length), N = Math.max(5, l[0]), i = 0, ici = null, hc = (D.horsCompte && D.horsCompte[niv]) || [], total = pas.length - pas.filter(function (li) { return hc.indexOf(li.getAttribute('data-id')) !== -1; }).length;
    var vus = null, cle = 'stone_chemin_' + niv; try { vus = JSON.parse(sessionStorage.getItem(cle) || 'null'); } catch (e) { vus = null; }
    ol.style.gridTemplateColumns = 'repeat(' + 2 * N + ',minmax(0,1fr))'; ol.style.gridTemplateRows = '118px repeat(' + l.length + ',47px)';
    l.forEach(function (m, r) {
      for (var k = 0; k < m; k++) { var li = pas[i++]; li.style.gridRow = 1 + l.length - r; li.style.gridColumn = (N - m + 2 * k + 1) + ' / span 2'; }
    });
    pas.forEach(function (li) {
      var id = li.getAttribute('data-id'), pose = li.classList.contains('posee'), n = li.querySelector('.fo-pas-n');
      if (n.textContent === '•') n.textContent = C.intro;
      n.classList.toggle('mot', n.textContent === C.intro);
      li.classList.toggle('vient', pose && Array.isArray(vus) && vus.indexOf(id) === -1);
      if (li.classList.contains('actuelle')) { ici = li; if (hc.indexOf(id) === -1) li.querySelector('.fo-pas-t small').textContent = C.actuelle + ' · ' + String(C.rang).replace('{i}', n.textContent).replace('{n}', total); }
    });
    try { sessionStorage.setItem(cle, JSON.stringify(pas.filter(function (li) { return li.classList.contains('posee'); }).map(function (li) { return li.getAttribute('data-id'); }))); } catch (e) {  }
    if (sc) { sc.style.gridRow = 1; sc.style.gridColumn = '1 / -1'; }
    var cadre = ol.parentNode, vieux = cadre.querySelector('.fo-pas-fini'); if (vieux) vieux.remove();
    [].forEach.call(ol.querySelectorAll('.fo-pas-stone'), function (x) { x.remove(); });
    if (ici) dessinStone('cheminIci', ici.querySelector('.fo-pas-t'));
    else if (sc) {
      var g = sceau(s, niv), a = lien(sc.querySelector('a').getAttribute('href'), 'fo-pas-fini', '');
      a.appendChild(h('small', '', [g ? C.fini : C.aGagner])); a.appendChild(h('b', '', [!g ? C.resteQuiz : aRelire(s, niv).length ? Lf('aRelireN', { n: pluriel(aRelire(s, niv).length, 'contenu') }) : C.finiTexte])); dessinStone(g ? 'cheminFini' : 'cheminIci', a); cadre.appendChild(a);
    }
  }

  function cheminPierres(s, su) {
    var V = document.getElementById('fo-voie'); if (!V) return;
    var C = (D.reglages && D.reglages.chemin) || {}, tous = V.getAttribute('data-titres') === 'tous';
    var onglets = [].slice.call(V.querySelectorAll('[role="tab"]'));
    IDS.forEach(function (niv) {
      var pan = document.getElementById('fo-voie-' + niv), ol = pan && pan.querySelector('.fo-pas-liste'); if (!ol) return;
      var rang = 0, hc = (D.horsCompte && D.horsCompte[niv]) || [], f = s.faits[niv] || {}, l = ordre(s, niv), sc = ol.querySelector('.fo-pas-sceau'), pc = prochainDe(s, niv), apres = null;
      if (pc) for (var k = 0; k < l.length; k++) if (l[k].id === pc.id) { apres = l.slice(k + 1).filter(function (x) { return !f[x.id]; })[0] || null; break; }
      l.forEach(function (c, i) {
        var li = ol.querySelector('[data-id="' + c.id + '"]'); if (!li) return;
        ol.insertBefore(li, sc || null);
        var pose = !!f[c.id], cur = !!pc && pc.id === c.id, ens = !!apres && apres.id === c.id;
        li.className = 'fo-pas ' + (pose ? 'posee' : cur ? 'actuelle' : 'suivante') + (i % 2 ? ' droite' : '');
        li.querySelector('.fo-pas-n').textContent = (hc.indexOf(c.id) === -1 ? ++rang : 0) && !pose ? String(rang) : pose ? '' : '•';
        var t = li.querySelector('.fo-pas-t'); t.hidden = !(tous || cur || ens);
        t.querySelector('small').textContent = cur ? C.actuelle : ens ? C.suivante : pose ? C.posee : '';
        var a = li.querySelector('a'); a.setAttribute('aria-label', c.titre + ', ' + (pose ? C.posee : cur ? C.actuelle : C.suivante)); if (cur) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
      });
      if (sc) { var g = sceau(s, niv); sc.className = 'fo-pas fo-pas-sceau ' + (g ? 'posee' : 'suivante'); sc.querySelector('[data-sceau-etat]').textContent = g ? C.gagne : C.aGagner; }
      if (V.getAttribute('data-chemin') === 'parchemin') parchemin(ol);
      if (V.getAttribute('data-chemin') === 'pyramide') pyramide(ol, niv, s, C);
    });
    var choisir = function (niv, focus) {
      onglets.forEach(function (o) { var oui = o.getAttribute('data-niv') === niv; o.setAttribute('aria-selected', oui ? 'true' : 'false'); o.tabIndex = oui ? 0 : -1; if (oui && focus) o.focus(); });
      IDS.forEach(function (n) { var p = document.getElementById('fo-voie-' + n); if (p) p.hidden = n !== niv; });
    };
    onglets.forEach(function (o, i) {
      o.addEventListener('click', function () { choisir(o.getAttribute('data-niv')); });
      o.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); choisir(onglets[(i + d + onglets.length) % onglets.length].getAttribute('data-niv'), true); });
    });
    choisir(su && su.niveau && IDS.indexOf(su.niveau) !== -1 ? su.niveau : (s.niveau || IDS[0]));
  }

  function portrait(cle, el) {
    var R = ((D.reglages && D.reglages.pierre) || {}).portraits || {}, r = R[cle];
    if (!r || !el || !window.Pierre) return null;
    var sp = el.firstChild && el.firstChild.className && String(el.firstChild.className).indexOf('fo-pm') === 0 ? el.firstChild : null;
    if (!sp) { sp = h('span', 'fo-pm'); el.insertBefore(sp, el.firstChild); }
    sp.className = 'fo-pm fo-pm-' + r.taille; sp.setAttribute('data-pm', cle); sp.setAttribute('data-expression', r.expression); sp.setAttribute('aria-hidden', 'true');
    sp.innerHTML = window.Pierre.dessin(r.expression);
    if (el.classList) el.classList.add('fo-avec-pm');
    return sp;
  }
  if (document.querySelectorAll) [].forEach.call(document.querySelectorAll('[data-portrait]'), function (el) { portrait(el.getAttribute('data-portrait'), el); });

  if (D.page === 'accueil') {
    var s = etat();
    var su = suite(s, '');
    cheminPierres(s, su);
    var deRetour = !!(s.niveau || IDS.some(function (n) { return nbFaits(s, n) > 0; }));
    if (deRetour) {
      var bloc = document.getElementById('fo-suite');
      var total = D.totaux[su.niveau] || 0, faits = Math.min(nbFaits(s, su.niveau), total);
      if (su.fin && tousLesSceaux(s)) {
        var ms = h('div', 'fo-medailles'); IDS.forEach(function (n) { if (quizOuvert(n)) ms.appendChild(medaille(n, sceau(s, n))); }); bloc.appendChild(ms);
        var pf = h('p', 'fo-actions'); pf.appendChild(lien(su.href, 'btn fo-gros', 'Revoir un niveau')); pf.appendChild(txt(' ')); pf.appendChild(boutonPartage(IDS.filter(quizOuvert).slice(-1)[0])); bloc.appendChild(pf);
      } else {
        var p = h('p', 'fo-actions fo-cta'); p.appendChild(lien(su.href, 'btn fo-gros', su.fin ? su.bouton : su.bouton + ' : ' + su.texte)); bloc.appendChild(p);
        var mr = minutes(su.niveau, s);
        bloc.appendChild(h('p', 'fo-note', ['Niveau ' + nomNiveau(su.niveau) + ' · ' + compte(s, su.niveau, faits, total) + (mr ? ' · ' + duree(mr) + ' restantes' : '')]));
      }
      bloc.hidden = false;
      var st = document.querySelectorAll('[data-sans-test]'); for (var k = 0; k < st.length; k++) st[k].hidden = true;
    }
    var zp = document.getElementById('fo-pierre-zone');
    parler(['accueil'], zp, {}, { classe: 'fo-pierre-accueil', liens: { test: 'test/', suite: su.href, atelier: (D.reglages.atelier || {}).lien } });
    if (deRetour) {
    }
    var zj = document.getElementById('fo-jour');
    if (zj && D.revision && deRetour) carteJour(zj, '../', D.rel.moi + '#consolider');
    var commence = IDS.some(function (n) { return nbFaits(s, n) > 0; });
    var etats = { test: !!s.niveau, contenu: commence, sceau: IDS.some(function (n) { return sceau(s, n); }), tous: tousLesSceaux(s) };
    var pas = document.querySelectorAll('.fo-chemin li'), ici = false;
    for (var e = 0; e < pas.length; e++) {
      if (etats[pas[e].getAttribute('data-allume')]) pas[e].classList.add('allume');
      else if (!ici && !pas[e].classList.contains('bientot')) { pas[e].classList.add('ici'); ici = true; }
      var le = pas[e].querySelector('[data-lien="niveau"]'); if (le) le.href = deRetour ? su.href : adresseNiveau(s.niveau || IDS[0]) + '/';
    }
    var marques = document.querySelectorAll('.fo-avance');
    for (var i = 0; i < marques.length; i++) {
      var niv = marques[i].getAttribute('data-niveau'), t = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), t), carte = marques[i].closest ? marques[i].closest('.fo-niv') : null;
      if (carte && s.niveau === niv) { carte.classList.add('conseille'); var tg = carte.querySelector('small'); if (tg && !carte.querySelector('.fo-conseille')) tg.appendChild(h('i', 'fo-tag fo-conseille', [L('conseille')])); }
      if (f || s.sceaux[niv] || compte(s, niv, f, t) !== fait(f) + sur(t, niv)) {
        var mn = minutes(niv, s);
        marques[i].textContent = compte(s, niv, f, t) + marque(s, niv) + (mn ? ' · ' + duree(mn) + ' restantes' : ''); marques[i].hidden = false;
        var b2 = carte && carte.querySelector('.fo-barre'); if (b2) { b2.hidden = false; b2.firstChild.style.width = (t ? Math.round(f / t * 100) : 0) + '%'; }
        if (carte && sceau(s, niv)) carte.classList.add('scelle');
      }
    }
  }

  if (D.page === 'test') {
    var zone = document.getElementById('fo-test');
    var rep = [], i0 = 0;
    try { var ec = JSON.parse(sessionStorage.getItem(EN_COURS) || 'null'); if (ec && ec.rep && ec.rep.length === ec.i && ec.i < D.test.length) { rep = ec.rep; i0 = ec.i; } } catch (e) {  }
    var garder = function () { try { sessionStorage.setItem(EN_COURS, JSON.stringify({ rep: rep.slice(0, i0), i: i0 })); } catch (e) {  } };
    var val = function (k, champ) { var q = D.test[k]; return q && q[champ] ? q[champ][rep[k]] || 0 : 0; };
    var question = function () {
      garder();
      zone.innerHTML = '';
      var q = D.test[i0];
      zone.appendChild(h('p', 'fo-note', ['Question ' + (i0 + 1) + ' sur ' + D.test.length]));
      var barre = h('span', 'fo-barre'), rempli = h('i'); rempli.style.width = Math.round((i0 + 1) / D.test.length * 100) + '%'; barre.appendChild(rempli); zone.appendChild(barre);
      var titre = h('h2', 'fo-question', [q.question]); titre.tabIndex = -1; zone.appendChild(titre);
      var choix = h('div', 'fo-choix-liste');
      q.choix.forEach(function (c, j) {
        var b = h('button', 'fo-choix', [c]); b.type = 'button';
        b.addEventListener('click', function () { rep[i0] = j; if (i0 < D.test.length - 1) { i0++; question(); } else resultat(); });
        choix.appendChild(b);
      });
      zone.appendChild(choix);
      if (i0 > 0) { var r = h('button', 'btn second fo-retour', [L('questionPrecedente')]); r.type = 'button'; r.addEventListener('click', function () { i0--; question(); }); zone.appendChild(r); }
      titre.focus();
    };
    var resultat = function () {
      try { sessionStorage.removeItem(EN_COURS); } catch (e) {  }
      var s = etat(); s.profil = { r: rep.slice(0, D.test.length), date: new Date().toISOString().slice(0, 10) };
      var pl = placer(s), niv = pl.niveau, raison = pl.raison;
      var calmeT = 1, temps = 0;
      D.test.forEach(function (q, k) { if (q.calme) calmeT = q.calme[rep[k]]; if (q.temps) temps = q.temps[rep[k]]; });
      var rythme = calmeT && temps ? 'fond' : 'pas';
      s.niveau = niv; s.rythme = rythme; s.date = s.profil.date; if (!s.entree) s.entree = 'test'; ecrire(s);
      var titreDe = function (ref) { var a = String(ref).split(':'), l = (D.contenus && D.contenus[a[0]]) || []; for (var k = 0; k < l.length; k++) if (l[k].id === a[1]) return l[k].titre; return ''; };
      zone.innerHTML = '';
      zone.appendChild(medaille(niv, false));
      var t = h('h2', 'fo-resultat', ['Conseillé pour toi : ' + nomNiveau(niv)]); t.tabIndex = -1; zone.appendChild(t);
      zone.appendChild(h('p', '', [raison]));
      parler(['resultat_test'], zone, { niveauConseille: nomNiveau(niv) }, { avant: zone.children[1] || null });
      var cz = h('div', 'carte fo-carte fo-effets'); cz.appendChild(h('small', '', ['Tes deux questions']));
      D.test.forEach(function (q) { if (q.connaissance) cz.appendChild(h('p', '', [h('b', '', [q.question + ' ']), juste(s, q.id) ? 'Tu le savais.' : D.placement.aVoir])); });
      zone.appendChild(cz);
      var pc = prochainDe(s, niv);
      var p = h('p', 'fo-actions fo-cta'); p.appendChild(lien(pc ? hrefContenu('../', niv, pc.id) : '../' + adresseNiveau(niv) + '/', 'btn fo-gros', L('commencer') + (pc ? ' : ' + pc.titre : ' le niveau ' + nomNiveau(niv)))); zone.appendChild(p);
      var ail = document.getElementById('fo-ailleurs'); if (ail) { ail.hidden = false; zone.appendChild(ail); }
      var eb = effet(s, 'baisse'); if (eb) zone.appendChild(h('div', 'carte fo-carte', [h('small', '', ['Si ça baisse']), h('span', '', [eb.texte.replace('{titre}', eb.avance ? titreDe(eb.avance) : '')])]));
      var eo = effet(s, 'objectif');
      if (eo) { var co = h('div', 'carte fo-carte'); co.appendChild(h('small', '', ['Ton objectif'])); co.appendChild(h('span', '', [eo.texte + ' ']));
        if (eo.contenu) { var ac = eo.contenu.split(':'); co.appendChild(lien(hrefContenu('../', ac[0], ac[1]), '', 'Lire « ' + titreDe(eo.contenu) + ' »')); }
        if (eo.signale) co.appendChild(h('p', 'fo-note', [eo.signale.map(titreDe).filter(Boolean).map(function (x) { return '« ' + x + ' »'; }).join(', ') + '.']));
        zone.appendChild(co); }
      var mc = motChoisi(s), qm = questionTest('mot'), cle = qm && qm.q.mots ? qm.q.mots[reponse(s, 'mot')] : '';
      if (mc && D.definitions[cle]) zone.appendChild(h('div', 'carte fo-carte', [h('small', '', [L('tonMot')]), h('b', '', [D.definitions[cle].terme]), h('span', '', [D.definitions[cle].definition + ' Tu le retrouves dans « ' + titreDe(mc.ref) + ' », signalé pour toi.'])]));
      var R = D.rythmes[rythme];
      zone.appendChild(h('div', 'carte fo-carte', [h('small', '', ['Ton rythme']), h('b', '', [R.nom]), h('span', '', [R.texte])]));
      var p2 = h('p', 'fo-actions'); var again = h('button', 'btn second', [L('refaireTest')]); again.type = 'button';
      again.addEventListener('click', function () { rep = []; i0 = 0; if (ail) { ail.hidden = true; zone.parentNode.insertBefore(ail, zone.nextSibling); } question(); }); p2.appendChild(again); p2.appendChild(txt(' ')); p2.appendChild(lien(D.rel.moi, 'btn second', D.moiMot));
      zone.appendChild(p2);
      t.focus();
    };
    question();
  }

  if (window.matchMedia && window.matchMedia('(min-width:1024px)').matches) [].forEach.call(document.querySelectorAll('details[data-ouvert-large]'), function (d) { d.open = true; });
  if (D.page === 'niveau') {
    var N = D.niveau, PO = (D.reglages && D.reglages.pose) || { videoVue: 0.8, eclair: true, cartes: true };
    var poserVue = function (el, calme) {
      var li = el && el.closest && el.closest('.fo-contenu'), id = li && li.getAttribute('data-id'), s = etat(); if (!id || (s.faits[N] && s.faits[N][id])) return;
      marquer(id, true); var b = li.querySelector('[data-fait]'); if (b && !calme) eclats(N, b, 26); proposerSuite(li, ancreSuivant(el, li));
    };
    lecteursCartes(PO.cartes ? poserVue : null); questionsEclair(PO.eclair ? poserVue : null); vitesseLecture();
    var scelleAvant = sceau(etat(), N);
    var zq = document.getElementById('fo-quiz-zone'), qa = document.getElementById('fo-quiz-attente');
    var lcBox = document.getElementById('fo-lc');
    var enchaine = function () { var v = etat().lc; return v === true || v === false ? v : !!D.reglages.lectureContinue; };
    if (lcBox) { lcBox.checked = enchaine(); lcBox.addEventListener('change', function () { var s0 = etat(); s0.lc = lcBox.checked; ecrire(s0); }); }
    var prochain = function (s) { return prochainDe(s, N); };
    var RC = (D.reglages && D.reglages.cartes) || {}, cartes = [].slice.call(document.querySelectorAll('.fo-carte-d')), chapitres = [].slice.call(document.querySelectorAll('.fo-chap-d'));
    var fermerCarte = function (d) { if (actif && d.contains(actif.fr) && window.UnSeulLecteur && window.UnSeulLecteur.replier) window.UnSeulLecteur.replier(); d.open = false; };
    var fermerChapitre = function (c) { cartes.forEach(function (x) { if (x.open && c.contains(x)) fermerCarte(x); }); c.open = false; };
    var ouvrirChapitre = function (c) { if (RC.unChapitre) chapitres.forEach(function (x) { if (x !== c && x.open) fermerChapitre(x); }); c.open = true; };
    var toucher = function (tete, geste) {
      tete.addEventListener('click', function (e) { e.preventDefault(); var y = tete.getBoundingClientRect().top; geste(); window.scrollBy({ top: tete.getBoundingClientRect().top - Math.max(72, y), behavior: 'instant' }); });
    };
    var ouvrirCarte = function (li) {
      var d = li && li.querySelector('.fo-carte-d'); if (!d) return;
      var ch = li.closest('.fo-chap-d'); if (ch) ouvrirChapitre(ch);
      if (RC.uneSeule) cartes.forEach(function (x) { if (x !== d && x.open) fermerCarte(x); });
      d.open = true;
    };
    cartes.forEach(function (d) {
      toucher(d.querySelector('summary'), function () { if (d.open) fermerCarte(d); else ouvrirCarte(d.parentNode); });
      d.addEventListener('toggle', function () { if (barreBas) barreBas(etat()); });
    });
    chapitres.forEach(function (c) { toucher(c.querySelector('summary'), function () { if (c.open) fermerChapitre(c); else ouvrirChapitre(c); }); });
    var etapeApres = function (depuis) {
      var s1 = etat(), pc = prochain(s1), carte = depuis && depuis.closest ? depuis.closest('.fo-contenu') : null;
      if (carte && sceau(s1, N)) { var l = ordre(s1, N); for (var k = 0; k < l.length - 1; k++) if (l[k].id === carte.getAttribute('data-id')) return { contenu: l[k + 1], titre: l[k + 1].titre }; }
      if (carte) { var s2 = etat(), ic = carte.getAttribute('data-id'); s2.faits[N] = s2.faits[N] || {}; s2.faits[N][ic] = true; pc = prochain(s2);
        var lo = ordre(s2, N), dedans = false, apres = null; for (var m = 0; m < lo.length; m++) { if (dedans && lo[m].ouvert !== false && !s2.faits[N][lo[m].id]) { apres = lo[m]; break; } if (lo[m].id === ic) dedans = true; }
        if (apres && pc && apres.id !== pc.id) return { contenu: apres, titre: apres.titre, aussi: { contenu: pc, titre: pc.titre } };
      }
      if (pc) return { contenu: pc, titre: pc.titre };
      if (quizOuvert(N) && !quizOk(s1, N)) return { quiz: true, titre: L('quiz') + ' ' + nomNiveau(N) };
      if (D.suivant && sceau(s1, N)) return { niveau: D.suivant, titre: L('niveauSuivant') + ' : ' + nomNiveau(D.suivant) };
      return null;
    };
    var ouvrirQuiz = function () {
      progression();
      if (!zq || zq.hidden) { if (qa) qa.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' }); return; }
      zq.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' });
      var lg = zq.querySelector('.fo-q:not([hidden]) legend'); if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); }
    };
    var aller = function (et, lancer) {
      if (!et) return;
      var joue = lancer === true || PO.suivantLance === 'toujours' || (PO.suivantLance !== 'jamais' && !!actif);
      if (et.video) { jouer(et.video, undefined, true); return; }
      if (et.quiz) { ouvrirQuiz(); return; }
      if (et.niveau) { var pn = prochainDe(etat(), et.niveau); location.href = pn ? hrefContenu('../', et.niveau, pn.id) : '../' + adresseNiveau(et.niveau) + '/'; return; }
      var li = document.getElementById('c-' + et.contenu.id); if (!li) return;
      ouvrirCarte(li);
      var v = li.querySelector('[data-video]'); if (v && joue) { jouer(v, undefined, true); return; }
      if (v) {
        var ti = li.querySelector('summary'), ms = ((window.UnSeulLecteur && window.UnSeulLecteur.reglage) || {}).suite || {};
        window.scrollTo({ top: Math.max(0, window.scrollY + ti.getBoundingClientRect().top - (ms.margeHautPx || 72)), behavior: calme ? 'auto' : 'smooth' });
        ti.focus({ preventScroll: true }); return;
      }
      var lr = li.querySelector('details.fo-lire'); if (lr) { lr.open = true; tracer(et.contenu.id); li.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' }); return; }
      var a = li.querySelector('.fo-liens a[href]'); if (a) { tracer(et.contenu.id); location.href = a.href; return; }
      li.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
    };
    var boutonSuivant = function (et) {
      if (!et) return null;
      var b = h('button', 'btn fo-gros fo-suivant-gros', [(et.quiz || et.niveau ? '' : L('suivant') + ' : ') + et.titre + ' ›']); b.type = 'button';
      b.addEventListener('click', function () { aller(etapeApres(b.__vb || null)); });
      b.__aussi = et.aussi || null;
      return b;
    };
    var unSeulSuivant = function () { [].forEach.call(document.querySelectorAll('.fo-apres'), function (x) { x.remove(); }); };
    var proposerSuite = function (lb, ancre) { if (lb) { unSeulSuivant(); var ap = h('p', 'fo-actions fo-apres'), bsv = boutonSuivant(etapeApres(lb)); if (bsv) { bsv.__vb = lb; ap.appendChild(bsv); lienAussi(ap, bsv.__aussi); if (ancre && ancre.parentNode) ancre.parentNode.insertBefore(ap, ancre.nextSibling); else lb.appendChild(ap); if (actif) actif.bouton = bsv; montrerSuivant(bsv); } if (barreBas) barreBas(etat()); } };
    var ancreSuivant = function (el, li) {
      if (el.classList.contains('fo-eclair')) return el.querySelector(el.querySelector('.fo-choix.faux') ? '.fo-expl' : '.fo-choix-liste');
      if (el.hasAttribute('data-video')) return li.querySelector('.fo-parties') || li.querySelector('.fo-lecteur');
      return el.closest('details.fo-lire') || el;
    };
    var montrerSuivant = function (b) {
      var barre = document.querySelector('.ep-barre'), r = barre && barre.getBoundingClientRect(), bas = r && r.width >= window.innerWidth - 1 ? r.top : window.innerHeight;
      var depasse = b.getBoundingClientRect().bottom + (PO.margeSuivantPx || 0) - bas;
      if (depasse > 0 && depasse < window.innerHeight / 2) window.scrollBy({ top: depasse, behavior: calme ? 'auto' : 'smooth' });
    };
    var lienAussi = function (ap, et) {
      if (!et) return;
      var a = h('button', 'fo-aussi', [L('reprendre').replace('{titre}', et.titre)]); a.type = 'button';
      a.addEventListener('click', function () { aller(et); });
      ap.appendChild(a);
    };
    var vues = {};
    var regarder = function (id, info) {
      var v = vues[id] = vues[id] || { s: {}, n: 0, d: 0, t: -1, fini: false };
      if (typeof info.duration === 'number' && info.duration > 0) v.d = info.duration;
      if (typeof info.currentTime !== 'number') return;
      var a = v.t, b = info.currentTime; v.t = b;
      if (a >= 0 && b > a && b - a <= 5) for (var x = Math.floor(a); x <= Math.floor(b); x++) if (!v.s[x]) { v.s[x] = true; v.n++; }
    };
    var toutVu = function (parties) { return parties.every(function (p) { var v = vues[idVideo(p.y)]; return !!v && (v.fini || (v.d > 0 && v.n >= v.d * PO.videoVue)); }); };
    var actif = null, positions = {}, rate = false, scoreQuiz = null, vientDeSceller = false;
    var auDepart = null, parlerNiveau = function () {
      var s = etat(), total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total), sc = document.getElementById('fo-score');
      var apresQuiz = (scoreQuiz !== null || vientDeSceller) && sc && !sc.hidden;
      var faits = faitsNiveau(s, N, scoreQuiz, vientDeSceller);
      var su0 = suite(s, '../'), liens = { quiz: '#quiz', suite: su0.href, atelier: (D.reglages.atelier || {}).lien };
      if (apresQuiz) parler(['quiz'], sc, faits, { liens: liens, avant: sc.children[1] || null });
      else {
        var haut = document.getElementById('fo-pierre-niveau'), apres = document.getElementById('fo-pierre-apres'), ici = haut;
        var posees = nbFaits(s, N); if (auDepart === null) auDepart = posees;
        var montrerTest = posees > auDepart && inviteTest(s);
        if (montrerTest) {
          var lis = [].slice.call(document.querySelectorAll('#fo-contenus li.fo-contenu[data-id]')), fait = function (li) { return !!(s.faits[N] || {})[li.getAttribute('data-id')]; }, dernier = lis.reduce(function (d, li, i) { return fait(li) ? i : d; }, -1), cours = lis.slice(dernier + 1).filter(function (li) { return !fait(li); })[0];
          if (cours) { if (!apres) { apres = h('li', 'fo-invite-li'); apres.id = 'fo-pierre-apres'; } cours.parentNode.insertBefore(apres, cours.nextSibling); ici = apres; if (haut) haut.textContent = ''; }
        } else if (apres) apres.parentNode.removeChild(apres);
        parler(['entree_niveau', 'niveau'], ici, montrerTest ? faits : Object.assign({}, faits, { inviteTest: false }), { liens: liens });
      }
      requestAnimationFrame(function () { var t = document.getElementById('fo-tete'); if (!t) return; var plein = [].reduce.call(t.children, function (h0, x) { return h0 + x.offsetHeight; }, 0); if (plein < t.offsetHeight - 160) t.style.minHeight = '0'; });
    };
    var idVideo = function (url) { var m = /(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([A-Za-z0-9_-]{6,20})/.exec(url || ''); return m ? m[1] : ''; };
    var partiesDe = function (vb) { var l = []; try { l = JSON.parse(vb.getAttribute('data-parties') || '[]'); } catch (e) { l = []; } return l.length ? l : [{ y: vb.getAttribute('data-video'), t: '' }]; };
    var srcVideo = function (id) { return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=0&rel=0&playsinline=1&enablejsapi=1' + (positions[id] ? '&start=' + positions[id] : '') + '&origin=' + encodeURIComponent(location.origin); };
    var jouer = function (vb, k, suite) {
      var parties = partiesDe(vb), cadre = vb.closest('.fo-contenu'); k = k || 0;
      var id = idVideo(parties[k] && parties[k].y);
      if (!id) return;
      ouvrirCarte(cadre);
      var lecteur = h('div', 'fo-lecteur'), fr = document.createElement('iframe');
      if (window.UnSeulLecteur && window.UnSeulLecteur.recharger) fr.setAttribute('data-usl-src', srcVideo(id)); else fr.src = srcVideo(id);
      fr.setAttribute('data-yt', id);
      fr.title = vb.getAttribute('data-titre') || 'Vidéo'; fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; fr.allowFullscreen = true;
      fr.addEventListener('load', function () { try { fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (e) {  } });
      lecteur.appendChild(fr);
      var puces = null;
      var choisir = function (n) {
        var idn = idVideo(parties[n].y); if (!idn) return;
        fr.setAttribute('data-yt', idn); if (window.UnSeulLecteur && window.UnSeulLecteur.recharger) window.UnSeulLecteur.recharger(fr, srcVideo(idn)); else fr.src = srcVideo(idn);
        if (actif && actif.fr === fr) actif.partie = n;
        if (puces) for (var q = 0; q < puces.children.length; q++) puces.children[q].setAttribute('aria-current', q === n ? 'true' : 'false');
      };
      if (parties.length > 1) {
        puces = h('p', 'fo-parties');
        parties.forEach(function (pt, n) { var bp = h('button', 'fo-partie', [L('partie').replace('{n}', n + 1) + (pt.t ? ' · ' + pt.t : '')]); bp.type = 'button'; bp.setAttribute('aria-current', n === k ? 'true' : 'false'); bp.addEventListener('click', function () { choisir(n); }); puces.appendChild(bp); });
      }
      var liens = vb.closest('.fo-liens') || vb.closest('.fo-courte') || vb.closest('p') || vb;
      liens.parentNode.insertBefore(lecteur, liens);
      if (puces) lecteur.parentNode.insertBefore(puces, lecteur.nextSibling);
      vb.hidden = true;
      if (cadre && !vb.hasAttribute('data-hors')) tracer(cadre.getAttribute('data-id'));
      unSeulSuivant(); var ap = h('p', 'fo-actions fo-apres'), bs2 = boutonSuivant(etapeApres(vb));
      if (bs2) { bs2.__vb = vb; ap.appendChild(bs2); lienAussi(ap, bs2.__aussi); lecteur.parentNode.insertBefore(ap, (puces || lecteur).nextSibling); }
      actif = { fr: fr, vb: vb, bouton: bs2, partie: k, parties: parties, choisir: choisir }; barreBas(etat());
      var replier = function () { if (puces) puces.remove(); var ap0 = lecteur.nextSibling; lecteur.remove(); if (ap0 && ap0.classList && ap0.classList.contains('fo-apres')) ap0.remove(); vb.hidden = false; if (actif && actif.fr === fr) { actif = null; barreBas(etat()); } };
      if (window.UnSeulLecteur && window.UnSeulLecteur.ouvrir) window.UnSeulLecteur.ouvrir(lecteur, replier, vb);
      if (suite) montrerTitre(lecteur, cadre); else lecteur.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
    };
    var montrerTitre = function (lecteur, cadre) {
      var carte = cadre && (cadre.closest ? cadre.closest('.fo-contenu') : null) || lecteur.closest('.fo-contenu'), R = (window.UnSeulLecteur && window.UnSeulLecteur.reglage) || {};
      var marge = (R.suite && R.suite.margeHautPx) || 0, barre = document.querySelector('.ep-barre'), bas = barre && barre.getBoundingClientRect(), place = window.innerHeight - marge - (bas && bas.width >= window.innerWidth - 1 ? bas.height : 0);
      var cible = carte, haut = marge;
      if (!carte || lecteur.getBoundingClientRect().bottom - carte.getBoundingClientRect().top > place) {
        var t = h('p', 'usl-titre', [carte ? titreDe(N, carte.getAttribute('data-id')) : '']); lecteur.appendChild(t);
        cible = lecteur; haut = marge + t.offsetHeight + 8;
      }
      window.scrollTo({ top: Math.max(0, window.scrollY + cible.getBoundingClientRect().top - haut), behavior: calme ? 'auto' : 'smooth' });
    };
    window.addEventListener('message', function (e) {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
      var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
      if (d && d.event === 'infoDelivery' && d.info && typeof d.info.currentTime === 'number') { var frs = document.querySelectorAll('.fo-lecteur iframe[data-yt]'); for (var q = 0; q < frs.length; q++) if (frs[q].contentWindow === e.source) positions[frs[q].getAttribute('data-yt')] = Math.floor(d.info.currentTime); }
      if (!actif || e.source !== actif.fr.contentWindow) return;
      var ida = actif.fr.getAttribute('data-yt'), pose = !actif.vb.hasAttribute('data-hors');
      if (d && d.info && typeof d.info === 'object') { regarder(ida, d.info); if (pose && toutVu(actif.parties)) { pose = false; if (!actif.posee) { actif.posee = true; poserVue(actif.vb); } } }
      var fin = d && ((d.event === 'onStateChange' && d.info === 0) || (d.event === 'infoDelivery' && d.info && d.info.playerState === 0));
      if (!fin) return;
      delete positions[ida]; (vues[ida] = vues[ida] || { s: {}, n: 0, d: 0, t: -1 }).fini = true;
      if (pose && !actif.posee && toutVu(actif.parties)) { actif.posee = true; poserVue(actif.vb); }
      if (actif.partie < actif.parties.length - 1) { actif.choisir(actif.partie + 1); return; }
      var et = etapeApres(actif.vb), a0 = actif; actif = null;
      if (enchaine() && et && (et.video || (et.contenu && document.querySelector('#c-' + et.contenu.id + ' [data-video]')))) aller(et, true);
      else if (a0.bouton) a0.bouton.focus();
    });
    var barreBas = function (s) {
      var bb = document.getElementById('fo-bas'); if (!bb) return;
      bb.innerHTML = '';
      bb.appendChild(lien('../', 'fo-bas-retour', '‹ Le Parcours'));
      var ici = (actif && actif.vb) || document.querySelector('#fo-contenus .fo-carte-d[open]'), et = etapeApres(ici);
      if (et && !document.querySelector('#fo-contenus .fo-apres .fo-suivant-gros') && !(et.quiz && !quizPret(s, N))) { var bt = h('button', 'fo-bas-suite', [h('span', '', [et.quiz && rate ? L('reessayerQuiz') + ' ›' : (et.quiz || et.niveau ? '' : L('suivant') + ' : ') + et.titre + ' ›'])]); bt.type = 'button'; bt.addEventListener('click', function () { aller(etapeApres(ici)); }); bb.appendChild(bt); }
      bb.hidden = false;
    };
    var celebrer = function () {
      var sc = document.getElementById('fo-score'); if (!sc || sc.querySelector('.fo-celebre')) return;
      var z = h('div', 'fo-celebre');
      z.appendChild(medaille(N, true));
      z.appendChild(h('p', 'fo-score-titre', ['Tu obtiens le sceau ' + nomNiveau(N) + '.']));
      var AT = (D.reglages && D.reglages.atelier) || {};
      vientDeSceller = true; vibre(2);
      var ps = h('p', 'fo-actions');
      var su = suite(etat(), '../');
      if (su.fin) ps.appendChild(AT.lien ? lien(AT.lien, 'btn fo-gros', AT.bouton) : h('span', 'fo-tag', [AT.bientot]));
      else ps.appendChild(lien(su.href, 'btn fo-gros', su.niveau === D.suivant ? L('niveauSuivant') + ' : ' + nomNiveau(su.niveau) : su.bouton + ' : ' + nomNiveau(su.niveau)));
      ps.appendChild(boutonPartage(N));
      z.appendChild(ps);
      if (!lirePorte().e) { var cp = cartePorte(false); if (cp) z.appendChild(cp); }
      sc.insertBefore(z, sc.firstChild);
      sc.hidden = false;
      parlerNiveau();
      if (zq) zq.hidden = false;
      eclats(N, null, 160);
    };
    var guider = function (s) {
      var pc = prochain(s), mc = motChoisi(s), sg = signales(s), vu = false, relire = {}; aRelire(s, N).forEach(function (c) { relire[c.id] = true; });
      var lis = document.querySelectorAll('.fo-contenu:not(.bientot)');
      for (var k = 0; k < lis.length; k++) {
        var li = lis[k], id = li.getAttribute('data-id'), estFait = !!(s.faits[N] && s.faits[N][id]), estProchain = !!pc && pc.id === id;
        li.classList.toggle('fo-prochain', estProchain); li.classList.toggle('fo-ensuite', !estFait && !estProchain && !!pc);
        var g = li.querySelector('.fo-guide'); if (!g) { g = h('i', 'fo-tag fo-guide'); var tb = li.querySelector('b'); if (tb) tb.parentNode.insertBefore(g, tb); }
        g.textContent = estProchain ? L('aToi') : estFait ? (relire[id] ? L('aRelire') : '') : relire[id] ? L('aVoir') : pc ? L('ensuite') : ''; g.hidden = !g.textContent;
        var btns = li.querySelectorAll('.fo-liens .btn'); for (var b = 0; b < btns.length; b++) btns[b].classList.toggle('second', !(estProchain && b === 0));
        var ref = N + ':' + id;
        if (mc && mc.ref === ref && !li.querySelector('.fo-mot')) { var tm = h('i', 'fo-tag fo-mot', [L('tonMot') + ' : ' + mc.mot]); li.querySelector('.fo-carte-t').appendChild(tm); }
        if (sg.refs.indexOf(ref) !== -1 && !li.querySelector('.fo-objectif')) li.querySelector('.fo-carte-t').appendChild(h('i', 'fo-tag fo-objectif', [sg.etiquette]));
        if (estProchain) vu = true;
      }
      return vu;
    };
    var enCours = function (s) {
      var z = document.getElementById('fo-encours'); if (!z) return;
      z.innerHTML = ''; var et = etapeApres(null), li = et && et.contenu ? document.getElementById('c-' + et.contenu.id) : null;
      z.hidden = !et || (et.quiz && !quizPret(s, N)) || (!!et.contenu && !li); if (z.hidden) return;
      var num = li && li.querySelector('.fo-num'), pb = li && li.querySelector('.fo-liens .btn');
      z.appendChild(h('small', '', [L('aToi') + (num ? ' · ' + num.textContent : '')]));
      z.appendChild(h('b', '', [et.titre]));
      var b = h('button', 'btn', [pb ? pb.textContent.trim() : L('commencer')]); b.type = 'button';
      b.addEventListener('click', function () { aller(etapeApres(null), true); }); z.appendChild(b);
    };
    var jauges = function () {
      [].forEach.call(document.querySelectorAll('.fo-chap-d'), function (c) {
        var l = c.querySelectorAll('.fo-contenu:not(.bientot)').length, f = c.querySelectorAll('.fo-contenu.fait').length;
        c.querySelector('.fo-chap-n').textContent = f + '/' + l; c.querySelector('.fo-barre i').style.width = (l ? Math.round(f / l * 100) : 0) + '%'; c.classList.toggle('complet', !!l && f === l);
      });
    };
    var progression = function () {
      var s = etat(), total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total);
      var tx = document.getElementById('fo-prog-texte'), br = document.getElementById('fo-prog-barre');
      var m = minutes(N, s);
      if (tx) tx.textContent = compte(s, N, f, total) + marque(s, N) + (m ? ' · ' + duree(m) + ' restantes' : '');
      if (br) br.style.width = (total ? Math.round(f / total * 100) : 0) + '%';
      var debutant = !poseesTotal(s); [].forEach.call(document.querySelectorAll('.fo-aide-poser'), function (e) { e.hidden = !debutant; });
      var bs = document.querySelectorAll('[data-fait]');
      for (var i = 0; i < bs.length; i++) {
        var on = !!(s.faits[N] && s.faits[N][bs[i].getAttribute('data-fait')]);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        var mot2 = bs[i].querySelector('.fo-fait-mot'); if (mot2) mot2.textContent = on ? L('posee') : L('poser');
        if (on) bs[i].setAttribute('aria-disabled', 'true'); else bs[i].removeAttribute('aria-disabled');
        var lr0 = bs[i].parentNode.querySelector('[data-retirer-pierre]'); if (!lr0) { lr0 = h('button', 'fo-retirer', [bs[i].getAttribute('data-retirer') || '']); lr0.type = 'button'; lr0.setAttribute('data-retirer-pierre', bs[i].getAttribute('data-fait')); bs[i].parentNode.insertBefore(lr0, bs[i].nextSibling); }
        lr0.hidden = !on;
        var li = bs[i].closest ? bs[i].closest('.fo-contenu') : null; if (li) li.classList.toggle('fait', on);
      }
      guider(s); jauges(); enCours(s);
      parlerNiveau();
      var pret = quizPret(s, N) || sceau(s, N);
      if (zq) zq.hidden = !pret;
      if (qa) { var ang = pret && !sceau(s, N) ? anglesReste(s, N) : []; qa.hidden = pret && !ang.length; qa.textContent = !quizOuvert(N) ? 'Le quiz arrive avec les prochains contenus.' : ang.length ? Lf('pierresAngleReste', { titres: ang.map(function (id) { return titreDe(N, id); }).join(', ') }) : Lf('quizOuvreA', { part: RS().partNom, reste: pluriel(reste(s, N), 'leçon') }); }
      barreBas(s);
      var sv = document.getElementById('fo-suivant'), sc0 = document.getElementById('fo-score'); var bs = document.querySelector('.fo-bas-suite');
      if (sv) sv.hidden = !sceau(s, N) || !!(sc0 && !sc0.hidden) || !!(bs && bs.getClientRects().length && bs.textContent.indexOf(L('niveauSuivant')) === 0);
      var fi = document.getElementById('fo-finir'), lr = aRelire(s, N), nr = lr.length;
      if (fi) { fi.hidden = !nr; if (!fi.hidden) { fi.href = '?lancer=1#c-' + lr[0].id; fi.textContent = Lr('resteNiveau', { n: pluriel(nr, 'contenu'), niveau: nomNiveau(N) }); } }
      if (!scelleAvant && sceau(s, N)) { scelleAvant = true; celebrer(); }
    };
    var tracer = function (id) { var s = etat(); s.dernier = { niveau: N, id: id, date: new Date().toISOString().slice(0, 16) }; ecrire(s); };
    var marquer = function (id, valeur) {
      var s = etat(); s.faits[N] = s.faits[N] || {}; if (valeur === undefined) valeur = !s.faits[N][id];
      if (valeur) PROG.poser(s, id, jour(0));
      else { delete s.pierres[id]; for (var nx in s.faits) if (s.faits[nx]) delete s.faits[nx][id]; s.faits[N][id] = false; }
      s.dernier = { niveau: N, id: id, date: new Date().toISOString().slice(0, 16) };
      ecrire(s); progression();
      if (s.faits[N][id]) vibre(1);
      return s.faits[N][id];
    };
    document.addEventListener('click', function (e) {
      var cible = e.target && e.target.closest ? e.target : null;
      if (!cible) return;
      var rt = cible.closest('[data-retirer-pierre]');
      if (rt) { var idr = rt.getAttribute('data-retirer-pierre'); marquer(idr, false); var bp = document.querySelector('[data-fait="' + idr + '"]'); if (bp) bp.focus(); return; }
      var b = cible.closest('[data-fait]');
      if (b) {
        if (b.getAttribute('aria-disabled') === 'true') return;
        var on = marquer(b.getAttribute('data-fait'));
        if (on) eclats(N, b, 26);
        if (on) proposerSuite(b.closest('.fo-contenu'), b);
        return;
      }
      var vb = cible.closest('[data-video]');
      if (vb) { if (!idVideo(vb.getAttribute('data-video'))) return; try { jouer(vb); e.preventDefault(); } catch (x) {  } return; }
      var a = cible.closest('.fo-liens a'), li = a ? a.closest('[data-id]') : null;
      if (li && /\/blog\//.test(a.getAttribute('href') || '')) tracer(li.getAttribute('data-id'));
    });
    progression();
    brancherOuvrages();
    if (RC.chapitre === 'encours') { var pc0 = prochain(etat()), li0 = pc0 && document.getElementById('c-' + pc0.id), ch0 = li0 && li0.closest('.fo-chap-d'); if (ch0) ch0.open = true; }
    var ouvrirLien = function () { var c0 = /^#c-[a-z0-9-]{1,40}$/.test(location.hash) && document.getElementById(location.hash.slice(1)); if (c0) { ouvrirCarte(c0); c0.scrollIntoView({ behavior: 'auto', block: 'start' }); } };
    window.addEventListener('hashchange', ouvrirLien); ouvrirLien();
    var idLien = (location.hash || '').replace(/^#(c-)?/, '');
    if (/^[a-z0-9-]{1,40}$/.test(idLien) && !document.getElementById(location.hash.slice(1)))
      for (var kn = 0; kn < IDS.length; kn++) if (((D.ouverts || {})[IDS[kn]] || []).indexOf(idLien) !== -1) { if (IDS[kn] === N) location.replace('#c-' + idLien); else { location.replace(hrefContenu('../', IDS[kn], idLien)); return; } break; }
    var lancer = /[?&]lancer=([a-z0-9]+)/.exec(location.search);
    if (lancer) {
      if (lancer[1] !== 'quiz') entrerDirect();
      try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {  }
      var pagePrete = function (f) { if (document.readyState === 'complete') setTimeout(f, 60); else document.addEventListener('DOMContentLoaded', function () { setTimeout(f, 60); }, { once: true }); };
      if (lancer[1] === 'quiz') pagePrete(ouvrirQuiz);
      else { var cible0 = document.getElementById((location.hash || '').slice(1)); if (cible0) {
        var lr0 = cible0.querySelector('details.fo-lire'); if (lr0 && !cible0.querySelector('[data-video]')) lr0.open = true;
        var viser = function () { cible0.scrollIntoView({ behavior: 'auto', block: cible0.getBoundingClientRect().height > innerHeight - 140 ? 'start' : 'center' }); };
        pagePrete(function () { viser(); var bp = cible0.querySelector('.fo-liens .btn:not(.second)') || cible0.querySelector('.fo-liens .btn'); if (bp) bp.focus({ preventScroll: true }); });
        window.addEventListener('load', function () { setTimeout(viser, 30); }, { once: true });
      } }
    }
    window.addEventListener('pageshow', function (ev) { if (ev.persisted) progression(); });

    var form = document.getElementById('fo-quiz');
    if (form) {
      var qs = form.querySelectorAll('.fo-q'), q0 = 0, pied = document.getElementById('fo-quiz-pas'), voir = document.getElementById('fo-voir');
      for (var m = 0; m < qs.length; m++) { var lbs = qs[m].querySelectorAll('label'), exq = qs[m].querySelector('.fo-expl'), dq = D.quiz[m] || {}; melange(lbs.length, dq.cle || N + ':' + dq.k).forEach(function (j) { qs[m].insertBefore(lbs[j], exq); }); }
      var montrer = function () {
        for (var k = 0; k < qs.length; k++) qs[k].hidden = k !== q0;
        pied.innerHTML = '';
        pied.appendChild(h('p', 'fo-note', ['Question ' + (q0 + 1) + ' sur ' + qs.length]));
        var barre = h('span', 'fo-barre'), rempli = h('i'); rempli.style.width = Math.round((q0 + 1) / qs.length * 100) + '%'; barre.appendChild(rempli); pied.appendChild(barre);
        var act = h('p', 'fo-actions');
        act.className = 'fo-actions fo-quiz-nav';
        if (q0 > 0) { var r = h('button', 'fo-lien fo-lien-bouton', [L('questionPrecedente')]); r.type = 'button'; r.addEventListener('click', function () { q0--; montrer(); }); act.appendChild(r); }
        if (q0 < qs.length - 1 && qs[q0].querySelector('input:checked')) { var va = h('button', 'btn', [L('quizValider')]); va.type = 'button'; va.addEventListener('click', function () { q0++; montrer(); var l = qs[q0].querySelector('legend'); if (l) { l.tabIndex = -1; l.focus(); } }); act.appendChild(va); }
        if (q0 === qs.length - 1 && qs[q0].querySelector('input:checked')) { var vr = h('button', 'btn', [L('voirReponses')]); vr.type = 'button'; vr.addEventListener('click', function () { if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true })); }); act.appendChild(vr); }
        pied.appendChild(act);
        if (voir) voir.hidden = true;
      };
      var pasAPas = !!(pied && qs.length);
      if (pasAPas) {
        form.classList.add('pas-a-pas'); montrer();
        var avancer = function () {
          if (q0 < qs.length - 1) { q0++; montrer(); var l = qs[q0].querySelector('legend'); if (l) { l.tabIndex = -1; l.focus(); } }
          else if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true }));
        };
        form.addEventListener('keydown', function (ev) { var t = ev.target; if (ev.key === 'Enter' && t && t.type === 'radio' && form.classList.contains('pas-a-pas')) { ev.preventDefault(); t.checked = true; avancer(); } });
        form.addEventListener('change', function () { if (form.classList.contains('pas-a-pas')) montrer(); });
      }
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var bon = 0, vides = 0;
        D.quiz.forEach(function (q, i) {
          var fs = form.querySelector('[data-q="' + i + '"]'), coche = fs.querySelector('input:checked');
          var ex = fs.querySelector('.fo-expl');
          fs.classList.remove('juste', 'faux');
          if (!coche) { vides++; ex.hidden = true; return; }
          var ok = Number(coche.value) === q.bonne; if (ok) bon++;
          fs.classList.add(ok ? 'juste' : 'faux');
          ex.textContent = insec((ok ? 'Juste. ' : 'Pas tout à fait. ' + pourquoiPas(q, Number(coche.value))) + q.explication);
          if (q.article) { ex.appendChild(txt(' ')); ex.appendChild(lien('../../blog/' + q.article + '/', '', 'Relire l’article')); }
          ex.hidden = false;
        });
        var sc = document.getElementById('fo-score');
        sc.innerHTML = '';
        if (vides) { sc.appendChild(h('p', '', ['Réponds aux ' + D.quiz.length + ' questions pour voir ton résultat (' + vides + ' sans réponse).'])); sc.hidden = false; return; }
        for (var k = 0; k < qs.length; k++) qs[k].hidden = false;
        form.classList.remove('pas-a-pas'); if (pied) pied.hidden = true; if (voir) voir.hidden = true;
        var s = etat();
        D.quiz.forEach(function (q, i) { var c2 = form.querySelector('[data-q="' + i + '"] input:checked'); if (c2) revue(s, q.cle, Number(c2.value) === q.bonne); });
        var gagne = bon >= RS().bonnes;
        if (gagne) s.sceaux[N] = Math.max(s.sceaux[N] || 0, bon);
        s.essais = s.essais || {}; s.essais[N] = [bon, D.quiz.length, jour(0)];
        ecrire(s);
        sc.appendChild(h('p', 'fo-score-chiffre', [bon + ' sur ' + D.quiz.length]));
        if (!gagne) sc.appendChild(h('p', '', [Lf('ilEnFaut', { bonnes: RS().bonnes })]));
        rate = !gagne; scoreQuiz = bon;
        var refaire = h('button', gagne ? 'btn second' : 'btn', [gagne ? 'Refaire le quiz' : L('reessayer')]); refaire.type = 'button';
        refaire.addEventListener('click', function () {
          rate = false; scoreQuiz = null; vientDeSceller = false; barreBas(etat()); parlerNiveau();
          form.reset(); for (var k = 0; k < qs.length; k++) { qs[k].classList.remove('juste', 'faux'); qs[k].querySelector('.fo-expl').hidden = true; }
          sc.hidden = true; q0 = 0; if (pasAPas) { form.classList.add('pas-a-pas'); pied.hidden = false; montrer(); }
          form.scrollIntoView({ behavior: calme ? 'auto' : 'smooth' });
        });
        var pr2 = h('p', 'fo-actions');
        if (!gagne) { pr2.appendChild(lien('#fo-contenus', 'btn second', 'Relire les contenus')); pr2.appendChild(txt(' ')); }
        pr2.appendChild(refaire); sc.appendChild(pr2);
        sc.hidden = false;
        progression();
        if (gagne && sceau(s, N)) { scelleAvant = true; celebrer(); }
        lireSuite(sc);
        sc.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
      });
    }
  }

  if (D.page === 'espace') {
    var z = document.getElementById('fo-espace');
    var P1 = D.rel.parcours, R0 = D.rel.racine;
    var dessiner = function () {
      var s = etat();
      z.innerHTML = '';
      var pref = document.getElementById('fo-moi-lecture'); if (pref) pref.innerHTML = ''; else pref = z;
      if (revenu) z.appendChild(h('p', 'fo-info fo-plein', [D.reglages.compte.revenue]));
      var colA = h('section', 'fo-esp-col'), colB = h('section', 'fo-esp-col'), z0 = z;
      z0.appendChild(colA); z0.appendChild(colB); z = colA;
      var enCours = testEnCours(), replie = !enCours && !!s.niveau && testFait(s), commence = !enCours && (pasFaits(s) > 0 || IDS.some(function (n) { return sceau(s, n); }));
      var profil = h(replie ? 'details' : 'div', 'carte fo-carte' + (replie ? ' fo-profil-repli' : ''));
      if (!replie) profil.appendChild(h('small', '', [L('tonPointDepart')]));
      if (enCours) {
        profil.appendChild(h('b', '', ['Test en cours : question ' + (enCours + 1) + ' sur ' + (D.nbTest || 7)]));
        profil.appendChild(h('span', '', ['Tes réponses sont gardées sur cet appareil.']));
      } else if (s.niveau && !testFait(s)) {
        profil.appendChild(h('b', '', [Lr('sansTest', { niveau: nomNiveau(s.niveau) })]));
      } else if (s.niveau) {
        profil.appendChild(h('summary', '', [h('small', '', [L('tonPointDepart')]), h('b', '', [L('conseille') + ' : ' + nomNiveau(s.niveau) + (s.rythme && D.rythmes[s.rythme] ? ' · ' + D.rythmes[s.rythme].nom : '')])]));
        if (s.date) profil.appendChild(h('span', '', ['Test passé le ' + s.date.split('-').reverse().join('/') + '.']));
        var ul0 = h('ul', 'fo-profil');
        D.test.forEach(function (q) { var k = reponse(s, q.id); if (k < 0 || q.connaissance) return; ul0.appendChild(h('li', '', [h('b', '', [q.question + ' ']), q.choix[k]])); });
        var mc0 = motChoisi(s), sg0 = signales(s), av0 = avance(s);
        if (mc0) ul0.appendChild(h('li', '', [L('tonMot') + ' « ' + mc0.mot + ' » est signalé dans son contenu.']));
        if (sg0.refs.length) ul0.appendChild(h('li', '', [sg0.etiquette + ' : ' + sg0.refs.length + ' contenus signalés.']));
        if (av0) ul0.appendChild(h('li', '', ['Le contenu sur les baisses passe en premier pour toi.']));
        if (ul0.childNodes.length) profil.appendChild(ul0);
      } else {
        profil.appendChild(h('b', '', ['Pas encore de test']));
        profil.appendChild(h('span', '', [(D.nbTest || 7) + ' questions pour savoir par où commencer.']));
      }
      var pp = h('p', 'fo-actions');
      if (enCours) pp.appendChild(lien(P1 + 'test/', 'btn', 'Reprendre le test'));
      else if (!s.niveau && commence) pp.appendChild(lien(P1 + 'test/', 'fo-lien', Lr('passerTest')));
      else if (!s.niveau) {
        pp.appendChild(lien(P1 + 'test/', 'btn', Lr('passerTestDore'))); pp.appendChild(txt(' '));
        var dd = lien(hrefContenu(P1, RE().niveauDirect || IDS[0], ((D.contenus[RE().niveauDirect || IDS[0]] || [])[0] || {}).id || ''), 'btn second', (RE().direct || {}).bouton || ''); dd.setAttribute('data-entree-directe', ''); pp.appendChild(dd);
      } else if (!testFait(s)) pp.appendChild(lien(P1 + 'test/', 'fo-lien', Lr('passerTest')));
      else pp.appendChild(lien(P1 + 'test/', 'btn second', L('refaireTest')));
      profil.appendChild(pp);

      var su = suite(s, P1);
      var rep2 = h('div', 'carte fo-carte fo-heros'); rep2.id = 'fo-suite';
      rep2.appendChild(h('small', '', [su.fin ? 'Là où tu en es' : L('prochainePierre')]));
      var mn = su.id && D.durees && D.durees[su.niveau] ? D.durees[su.niveau][su.id] : 0;
      rep2.appendChild(h('b', '', [su.texte + (mn ? ' · ' + mn + ' min' : '')]));
      rep2.appendChild(h('span', 'fo-moi-phrase', [PROG.phrase(s, su.niveau)]));
      var pr = h('p', 'fo-actions'); pr.appendChild(lien(su.href, 'btn fo-btn-grand', su.bouton)); rep2.appendChild(pr);
      if (replie || commence) { z.appendChild(rep2); z.appendChild(profil); } else { z.appendChild(profil); if (s.niveau || enCours) z.appendChild(rep2); }
      var zj2 = h('section', 'carte fo-jour fo-jour-espace'); zj2.id = 'fo-jour'; zj2.setAttribute('aria-live', 'polite'); zj2.hidden = true; z.appendChild(zj2);
      if (D.revision) carteJour(zj2, R0, '#consolider');

      var rz = h('div', 'carte fo-carte'); rz.id = 'consolider';
      rz.appendChild(h('small', '', [L('aConsolider')]));
      var dues = aConsolider(s), proche = prochaineRevision(s);
      if (dues.length) {
        rz.appendChild(h('b', '', [pluriel(dues.length, 'question') + ' à revoir aujourd’hui' + sujets(dues)]));
        var go = h('button', 'btn', [L('consolider')]); go.type = 'button'; var pg = h('p', 'fo-actions'); pg.appendChild(go); rz.appendChild(pg);
        go.addEventListener('click', function () {
          var file = aConsolider(etat()), pos = 0, bons = 0;
          var suivante = function () {
            rz.innerHTML = ''; rz.appendChild(h('small', '', [L('aConsolider') + ' · ' + (pos + 1) + ' sur ' + file.length]));
            rz.appendChild(carteQuestion(file[pos], P1, function (ok) {
              var s4 = etat(); revue(s4, file[pos], ok); ecrire(s4); if (ok) bons++;
              var pn = h('p', 'fo-actions'), nx = h('button', 'btn', [pos + 1 < file.length ? 'Question suivante' : 'Terminer']); nx.type = 'button';
              nx.addEventListener('click', function () { pos++; if (pos < file.length) suivante(); else { dessiner(); var r2 = document.getElementById('consolider'); if (r2) { parler(['revision'], r2, { revisionToutJuste: bons === file.length, revisionBons: bons + ' sur ' + file.length }, { avant: r2.children[1] || null }); r2.scrollIntoView({ block: 'center' }); } } });
              pn.appendChild(nx); rz.appendChild(pn);
            }));
          };
          suivante();
        });
      } else if (proche) {
        var ceJour = Object.keys(s.rev || {}).filter(function (k) { return questionDe(k) && s.rev[k][0] === proche; });
        rz.appendChild(h('b', '', [Lr('revoirLe', { n: pluriel(ceJour.length, 'question'), date: dateFr(proche) }) + sujets(ceJour)]));
        rz.appendChild(h('span', '', ['Rien à revoir aujourd’hui. ' + rythmeEnClair()]));
        portrait('revoirAujourdhui', rz);
      } else {
        rz.appendChild(h('b', '', ['Rien à revoir pour l’instant']));
        rz.appendChild(h('span', '', ['Une question ratée au quiz ou à la question du jour revient ici. ' + rythmeEnClair()]));
        portrait('revoirJamais', rz);
      }
      z.appendChild(rz);
      var rl = Object.keys(s.relire || {}).filter(questionDe);
      if (rl.length) {
        var ra = h('div', 'carte fo-carte'); ra.id = 'relire'; ra.appendChild(h('small', '', [L('aRelire')]));
        ra.appendChild(h('span', '', [L('aRelire') + ' : ' + pluriel(rl.length, 'question') + ', sans presse.']));
        var ul = h('ul', 'fo-relire'); rl.forEach(function (k) { var q = questionDe(k), li = h('li', '', [q.q.question + ' ']); if (q.q.article) li.appendChild(lien(R0 + 'blog/' + q.q.article + '/', '', 'Relire l’article')); ul.appendChild(li); });
        ra.appendChild(ul); z.appendChild(ra);
      }

      parler(['espace'], colA, {}, { avant: colA.firstChild, liens: { suite: su.href, consolider: '#consolider', test: P1 + 'test/' } });
      var mbz = h('label', 'fo-lc fo-mb'), mbc = document.createElement('input'); mbc.type = 'checkbox'; mbc.checked = !!s.mb;
      mbc.addEventListener('change', function () { var s5 = etat(); s5.mb = mbc.checked; ecrire(s5); dessiner(); });
      mbz.appendChild(mbc); mbz.appendChild(txt(' ' + L('moinsBulles'))); pref.appendChild(mbz);
      if (navigator.vibrate && D.gestes && D.gestes.vibrationMs) {
        var vbz = h('label', 'fo-lc fo-mb'), vbc = document.createElement('input'); vbc.type = 'checkbox'; try { vbc.checked = localStorage.getItem('stone_vibration') !== '0'; } catch (e) { vbc.checked = true; }
        vbc.addEventListener('change', function () { try { localStorage.setItem('stone_vibration', vbc.checked ? '1' : '0'); } catch (e) {  } if (vbc.checked) vibre(1); });
        vbz.appendChild(vbc); vbz.appendChild(txt(' ' + L('vibrations'))); pref.appendChild(vbz);
      }
      if (RL().modes.length) {
        var lz = h('div', 'fo-lecture-profil'), lid = 'fo-lec-titre'; lz.appendChild(h('p', 'fo-mode-q', [D.reglages.lecture.titreMode || '']));
        lz.firstChild.id = lid;
        var sg = h('div', 'fo-segment'); sg.setAttribute('role', 'radiogroup'); sg.setAttribute('aria-labelledby', lid);
        var mCur = modeLecture(s), rbs = [];
        RL().modes.forEach(function (m, k) {
          var b = h('button', '', [m.nom]); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('data-mode', m.id); b.setAttribute('aria-checked', m.id === mCur ? 'true' : 'false'); b.tabIndex = m.id === mCur ? 0 : -1;
          b.addEventListener('click', function () { var s6 = etat(); s6.lecture = m.id; ecrire(s6); rbs.forEach(function (x) { var o = x === b; x.setAttribute('aria-checked', o ? 'true' : 'false'); x.tabIndex = o ? 0 : -1; }); aideL.textContent = m.texte; });
          b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault(); var x = rbs[(k + d + rbs.length) % rbs.length]; x.click(); x.focus(); });
          rbs.push(b); sg.appendChild(b);
        });
        var aideL = h('p', 'fo-note', [(RL().modes.filter(function (m) { return m.id === mCur; })[0] || {}).texte || '']);
        lz.appendChild(sg); lz.appendChild(aideL); pref.appendChild(lz);
      }
      z = colB;
      var h2s = h('h3', '', ['Tes sceaux']); z.appendChild(h2s); if (D.clefDeVoute) z.appendChild(h('p', 'fo-clef', [D.clefDeVoute])); portrait(faitsPierre(s).auMoinsUnSceau ? 'sceauxGagnes' : 'sceauxAucun', h2s);
      var med = h('div', 'fo-medailles fo-medailles-regle'); IDS.forEach(function (n) {
        if (!quizOuvert(n)) return;
        var g = sceau(s, n), m = medaille(n, g);
        m.appendChild(h('span', 'fo-regle', [g ? 'Obtenu' : (quizOk(s, n) ? 'Quiz réussi, encore ' + pluriel(reste(s, n), 'contenu') : 'À gagner')]));
        med.appendChild(m);
      }); z.appendChild(med);
      z.appendChild(h('p', 'fo-regle-une', [Lf('regleSceau', { bonnes: RS().bonnes, questions: RS().questions, part: RS().partNom }) + (IDS.some(function (n) { return ((D.angles || {})[n] || []).length; }) ? ' ' + L('regleSceauAngles') : '')]));
      var ess = IDS.filter(function (n) { return s.essais && s.essais[n]; });
      if (ess.length) {
        var tq = h('div', 'carte fo-carte fo-tes-quiz'); tq.id = 'tes-quiz'; tq.appendChild(h('small', '', [L('tesQuiz')]));
        ess.forEach(function (n) {
          var e = s.essais[n], ok = e[0] >= RS().bonnes, p0 = h('p', ok ? 'fo-ok' : '');
          p0.appendChild(txt(Lf('dernierEssai', { niveau: nomNiveau(n), bonnes: e[0], questions: e[1], date: e[2].split('-').reverse().slice(0, 2).join('/') })));
          if (!ok) { p0.appendChild(txt(' ' + Lf('ilManque', { n: pluriel(RS().bonnes - e[0], 'bonne réponse').replace('bonne réponses', 'bonnes réponses') }) + ' ')); p0.appendChild(lien(P1 + adresseNiveau(n) + '/?lancer=quiz#quiz', 'btn second', L('reessayer'))); }
          tq.appendChild(p0);
        });
        z.appendChild(tq);
      }
      var scelles = IDS.filter(function (n) { return sceau(s, n); });
      z.appendChild(h('p', 'fo-note', [scelles.length ? pluriel(scelles.length, 'sceau').replace('sceaus', 'sceaux') + ' sur ' + IDS.filter(quizOuvert).length + '.' : Lf('prochainSceau', { niveau: nomNiveau(prochainSceau(s) || IDS[0]) })]));
      if (scelles.length) { var pa = h('p', 'fo-actions'); pa.appendChild(boutonPartage(scelles[scelles.length - 1])); z.appendChild(pa); }

      var ouv = ouvrages(); Object.keys(D.ouvrages || {}).forEach(function (id) {
        if (!ouv[id] || !ouv[id].t) return;
        var co = h('div', 'carte fo-carte fo-ouvrage-moi'); co.appendChild(h('small', '', [L('ouvrageMoi') + ' · ' + D.ouvrages[id].t])); co.appendChild(h('p', '', ['« ' + ouv[id].t + ' »'])); co.appendChild(lien(P1 + D.ouvrages[id].u, 'fo-lien', L('ouvrageRevoir'))); z.appendChild(co);
      });
      z.appendChild(h('h3', '', ['Tes niveaux']));
      var liste = h('div', 'carte');
      IDS.forEach(function (niv, k) {
        var total = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), total), a = lien(P1 + adresseNiveau(niv) + '/', 'fo-esp-niv', '');
        a.appendChild(h('b', '', [PROG.phrase(s, niv)]));
        var m = minutes(niv, s), ouvre = debloque(s, niv), av1 = (D.aVenir || {})[niv] || 0;
        var etatNiv = (sceau(s, niv) ? 'sceau obtenu' + (s.sceaux[niv] ? ' (' + s.sceaux[niv] + ' sur ' + RS().questions + ')' : '') : (marque(s, niv).replace(/^ · /, '') || (quizOuvert(niv) ? 'sceau à gagner' : 'en construction'))) + (av1 ? ' · ' + av1 + ' à venir' : '') + (m && !sceau(s, niv) ? ' · ' + duree(m) + ' restantes' : '');
        a.appendChild(h('span', sceau(s, niv) ? 'fo-ok' : '', [etatNiv]));
        var af = sceau(s, niv) ? nouveaux(s, niv).replace(/^ · /, '') : ''; if (af) a.appendChild(h('span', 'fo-afaire', [af]));
        var b = h('span', 'fo-barre'), ri = h('i'); ri.style.width = (sceau(s, niv) ? 100 : total && ouvre ? Math.round(f / total * 100) : 0) + '%'; b.appendChild(ri); a.appendChild(b);
        liste.appendChild(a);
      });
      z.appendChild(liste);
      z = z0;

      var cx = document.getElementById('fo-connexion'), zc = document.getElementById('fo-compte');
      if (cx && zc) {
        zc.hidden = !D.espace;
        var mk = lisCle(LIEN.marque), et = mk && mk !== lisCle(LIEN.delie) ? 'relie' : mk || lisCle(LIEN.refus) ? 'refus' : 'libre', TC = D.reglages.compte[et];
        zc.setAttribute('data-etat', et); document.getElementById('fo-compte-titre').textContent = TC.titre; document.getElementById('fo-compte-texte').textContent = TC.texte; cx.textContent = TC.bouton;
        cx.href = D.reglages.compte.chemin;
        var pc = document.getElementById('fo-compte-page'); if (pc && D.espace) pc.href = D.espace + '?app=parcours';
      }
    };
    dessiner();
    rappelCompte(etat());
    var ouvrirPartie = function (e) { var b = e && e.closest && e.closest('.fo-moi-bloc'); if (b) b.open = true; return b; };
    var versAncre = function () { var id = location.hash.slice(1), e = /^[a-z0-9-]+$/i.test(id) ? document.getElementById(id) : null; if (ouvrirPartie(e)) e.scrollIntoView({ block: 'start' }); };
    ouvrirPartie(document.querySelector('.fo-porte-compte')); versAncre(); window.addEventListener('hashchange', versAncre);
    [].forEach.call(document.querySelectorAll('.fo-moi-raccourcis a'), function (a) { a.addEventListener('click', function (e) {
      var b = ouvrirPartie(document.getElementById(a.getAttribute('href').slice(1))); if (!b) return; e.preventDefault();
      try { history.replaceState(null, '', a.getAttribute('href')); } catch (x) {  }
      b.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' }); b.querySelector('summary').focus({ preventScroll: true }); }); });
    var favZone = document.getElementById('fo-fav-liste'), favDessin = function () { if (window.StoneFavoris && favZone) window.StoneFavoris.remplir(favZone, D.favoris || {}); if (!favZone.querySelector('[data-favori]')) portrait('favorisVide', favZone.querySelector('.fo-note')); };
    if (window.StoneFavoris) favDessin(); else document.addEventListener('DOMContentLoaded', favDessin);
    var avs = document.querySelectorAll('#fo-avatars [data-av]'), avEtat = document.getElementById('fo-av-etat');
    var montreAv = function () { var id = etat().av || '', nom = '';
      Array.prototype.forEach.call(avs, function (b) { var oui = b.getAttribute('data-av') === id; b.setAttribute('aria-checked', oui ? 'true' : 'false'); b.tabIndex = oui ? 0 : -1; if (oui && id) nom = b.getAttribute('aria-label'); });
      if (avEtat) avEtat.textContent = nom ? avEtat.getAttribute('data-choisi').replace('{nom}', nom) : '';
      if (window.STONE_EP_AVATAR) window.STONE_EP_AVATAR(); };
    Array.prototype.forEach.call(avs, function (b, i) {
      b.addEventListener('click', function () { var s = etat(), id = b.getAttribute('data-av'); if (id) s.av = id; else delete s.av; ecrire(s); montreAv(); });
      b.addEventListener('keydown', function (ev) { var d = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' ? -1 : 0; if (!d) return; ev.preventDefault(); var n = avs[(i + d + avs.length) % avs.length]; n.focus(); n.click(); });
    });
    if (avs.length) montreAv();
    var eff = document.getElementById('fo-effacer');
    if (eff) eff.addEventListener('click', function () {
      if (!window.confirm(D.reglages.compte.effacerConfirme)) return;
      effacerAppareil(D.reglages.compte);
      revenu = false; dessiner(); if (avs.length) montreAv(); favDessin();
    });
  }
  function effacerAppareil(C) {
    try { C.clesEffacees.forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {  }
    try { C.sessionEffacees.forEach(function (k) { sessionStorage.removeItem(k); });
      for (var i = sessionStorage.length - 1; i >= 0; i--) { var k = sessionStorage.key(i); if (C.sessionPrefixes.some(function (p) { return k.indexOf(p) === 0; })) sessionStorage.removeItem(k); } } catch (e) {  }
  }
  if (window.__STONE_BANC__) window.__STONE_BANC__.regles = { syncPierres: syncPierres, migrerCles: migrerCles, questionDe: questionDe, questionDuJour: questionDuJour, faitsNiveau: faitsNiveau, faitsPierre: faitsPierre, imageSceau: imageSceau, effacerAppareil: effacerAppareil, etat: etat, nbFaits: nbFaits, reloger: reloger, nouveaux: nouveaux, sceau: sceau, debloque: debloque, marque: marque, fusion: fusion, revue: revue, aConsolider: aConsolider, entretienRevisions: entretienRevisions, placer: placer, ordre: ordre, quizPret: quizPret, suite: suite, questionDuJour: questionDuJour, jour: jour };
})();
