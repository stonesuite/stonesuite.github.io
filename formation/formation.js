(function () {
  'use strict';
  var CLE = 'stone_parcours_v1';
  var el = document.getElementById('fo-donnees');
  if (!el) return;
  var D;
  try { D = JSON.parse(el.textContent); } catch (e) { return; }
  var IDS = D.niveaux.map(function (n) { return n.id; });

  function lire() { try { var v = JSON.parse(localStorage.getItem(CLE) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) {  } }
  function etat() { var s = lire(); s.faits = s.faits || {}; s.sceaux = s.sceaux || {}; return s; }
  function nomNiveau(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].nom; return ''; }
  function nbFaits(s, niv) { var f = s.faits[niv] || {}, o = (D.ouverts && D.ouverts[niv]) || [], n = 0; for (var i = 0; i < o.length; i++) if (f[o[i]]) n++; return n; }
  function txt(t) { return document.createTextNode(t); }
  function h(tag, cls, enfants) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    (enfants || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? txt(c) : c); });
    return e;
  }
  function lien(href, cls, t) { var a = h('a', cls, [t]); a.href = href; return a; }

  function sceau(s, niv) { return (s.sceaux[niv] || 0) >= 4; }
  function debloque(s, niv) {
    var i = IDS.indexOf(niv);
    if (i <= 0) return true;
    return sceau(s, IDS[i - 1]) || IDS.indexOf(s.niveau) >= i;
  }

  function suite(s, r) {
    var courant = s.niveau && debloque(s, s.niveau) ? s.niveau : IDS[0];
    var i = IDS.indexOf(courant);
    while (sceau(s, IDS[i]) && i < IDS.length - 1 && debloque(s, IDS[i + 1])) i++;
    var niv = IDS[i], liste = (D.contenus && D.contenus[niv]) || [], faits = s.faits[niv] || {};
    for (var k = 0; k < liste.length; k++) if (!faits[liste[k].id]) return { niveau: niv, texte: liste[k].titre, href: r + niv + '/#c-' + liste[k].id, bouton: 'Reprendre' };
    if (!sceau(s, niv)) return { niveau: niv, texte: 'Le quiz du niveau ' + nomNiveau(niv), href: r + niv + '/#quiz', bouton: 'Passer le quiz' };
    return { niveau: niv, texte: 'Tu as fini les niveaux ouverts. De nouveaux contenus arrivent.', href: r + niv + '/', bouton: 'Revoir le niveau ' + nomNiveau(niv) };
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
    var dx = x.dernier, dy = y.dernier;
    if (dx || dy) o.dernier = !dx ? dy : !dy ? dx : (String(dy.date) > String(dx.date) ? dy : dx);
    if (IDS.indexOf(o.niveau) === -1) o.niveau = '';
    return o;
  }
  var revenu = false;
  if (/^#p=[A-Za-z0-9_-]{1,3000}$/.test(location.hash)) {
    var duCompte = decode(location.hash.slice(3));
    if (duCompte && typeof duCompte === 'object') { ecrire(fusion(lire(), duCompte)); revenu = true; }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {  }
  }

  if (D.page === 'accueil') {
    var s = etat();
    if (s.niveau) {
      var bloc = document.getElementById('fo-suite');
      var su = suite(s, '');
      var total = D.totaux[su.niveau] || 0, faits = Math.min(nbFaits(s, su.niveau), total);
      bloc.appendChild(h('small', '', ['Ton parcours']));
      bloc.appendChild(h('b', '', ['Niveau ' + nomNiveau(su.niveau)]));
      bloc.appendChild(h('span', '', [faits + ' sur ' + total + ' fait' + (faits > 1 ? 's' : '') + (sceau(s, su.niveau) ? ' · sceau obtenu' : '') + '. Ensuite : ' + su.texte]));
      var p = h('p', 'fo-actions'); p.appendChild(lien(su.href, 'btn', su.bouton)); p.appendChild(txt(' ')); p.appendChild(lien('espace/', 'btn second', 'Mon espace'));
      bloc.appendChild(p);
      bloc.hidden = false;
      var st = document.querySelectorAll('[data-sans-test]'); for (var k = 0; k < st.length; k++) st[k].hidden = true;
    }
    var marques = document.querySelectorAll('.fo-avance');
    for (var i = 0; i < marques.length; i++) {
      var niv = marques[i].getAttribute('data-niveau'), t = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), t);
      if (!debloque(s, niv)) { marques[i].textContent = 'Se débloque avec le sceau du niveau ' + nomNiveau(IDS[IDS.indexOf(niv) - 1]); marques[i].className = 'fo-avance fo-cadenas'; marques[i].hidden = false; }
      else if (f || s.sceaux[niv]) { marques[i].textContent = f + ' sur ' + t + ' fait' + (f > 1 ? 's' : '') + (sceau(s, niv) ? ' · sceau obtenu' : ''); marques[i].hidden = false; }
    }
  }

  if (D.page === 'test') {
    var zone = document.getElementById('fo-test');
    var rep = [], i0 = 0;
    function question() {
      zone.innerHTML = '';
      var q = D.test[i0];
      zone.appendChild(h('p', 'fo-note', ['Question ' + (i0 + 1) + ' sur ' + D.test.length]));
      var barre = h('span', 'fo-barre'), rempli = h('i'); rempli.style.width = Math.round((i0 + 1) / D.test.length * 100) + '%'; barre.appendChild(rempli); zone.appendChild(barre);
      var titre = h('h2', 'fo-question', [q.question]); titre.tabIndex = -1; zone.appendChild(titre);
      q.choix.forEach(function (c, j) {
        var b = h('button', 'fo-choix', [c]); b.type = 'button';
        b.addEventListener('click', function () { rep[i0] = j; if (i0 < D.test.length - 1) { i0++; question(); } else resultat(); });
        zone.appendChild(b);
      });
      if (i0 > 0) { var r = h('button', 'btn second fo-retour', ['Question précédente']); r.type = 'button'; r.addEventListener('click', function () { i0--; question(); }); zone.appendChild(r); }
      titre.focus();
    }
    function val(k, champ) { var q = D.test[k]; return q && q[champ] ? q[champ][rep[k]] || 0 : 0; }
    function resultat() {
      var pts = val(0, 'points') + val(1, 'points');
      var niv = pts <= 2 ? D.niveaux[0].id : (pts <= 4 ? D.niveaux[1].id : D.niveaux[2].id);
      var calme = 1, temps = 0, mot = '', court = false;
      D.test.forEach(function (q, k) {
        if (q.calme) calme = q.calme[rep[k]];
        if (q.temps) temps = q.temps[rep[k]];
        if (q.mots) mot = q.mots[rep[k]];
        if (k === 2 && rep[k] === 0) court = true;
      });
      var rythme = calme && temps ? 'fond' : 'pas';
      var s = etat(); s.niveau = niv; s.rythme = rythme; s.date = new Date().toISOString().slice(0, 10); ecrire(s);
      zone.innerHTML = '';
      var t = h('h2', 'fo-resultat', ['Niveau ' + nomNiveau(niv)]); t.tabIndex = -1; zone.appendChild(t);
      zone.appendChild(h('p', '', [D.descriptions[niv] || '']));
      var R = D.rythmes[rythme];
      zone.appendChild(h('div', 'carte fo-carte', [h('b', '', [R.nom]), h('span', '', [R.texte])]));
      if (court && D.messages && D.messages.horizonCourt) zone.appendChild(h('p', 'fo-chantier', [D.messages.horizonCourt]));
      if (mot && D.definitions[mot]) zone.appendChild(h('div', 'carte fo-carte', [h('small', '', ['Le mot que tu voulais comprendre']), h('b', '', [D.definitions[mot].terme]), h('span', '', [D.definitions[mot].definition])]));
      var p = h('p', 'fo-actions'); p.appendChild(lien('../' + niv + '/', 'btn', 'Commencer le niveau ' + nomNiveau(niv)));
      zone.appendChild(p);
      var p2 = h('p', 'fo-actions'); var again = h('button', 'btn second', ['Refaire le test']); again.type = 'button';
      again.addEventListener('click', function () { rep = []; i0 = 0; question(); }); p2.appendChild(again); p2.appendChild(txt(' ')); p2.appendChild(lien('../espace/', 'btn second', 'Mon espace'));
      zone.appendChild(p2);
      t.focus();
    }
    question();
  }

  if (D.page === 'niveau') {
    var N = D.niveau;
    var ouvertIci = debloque(etat(), N);
    if (!ouvertIci) {
      var prec = IDS[IDS.indexOf(N) - 1], v = document.getElementById('fo-verrou');
      v.appendChild(h('b', '', ['Ce niveau se débloque bientôt pour toi']));
      v.appendChild(h('p', '', ['Il s\'ouvre quand tu obtiens le sceau du niveau ' + nomNiveau(prec) + ' (quatre bonnes réponses sur cinq), ou si le test de départ t\'y place. Tu peux déjà lire ses contenus.']));
      var pv = h('p', 'fo-actions'); pv.appendChild(lien('../' + prec + '/', 'btn', 'Aller au niveau ' + nomNiveau(prec))); pv.appendChild(txt(' ')); pv.appendChild(lien('../test/', 'btn second', 'Passer le test'));
      v.appendChild(pv);
      v.hidden = false;
      var zq = document.getElementById('fo-quiz-zone'); if (zq) zq.hidden = true;
      var lc = document.querySelector('.fo-contenus'); if (lc) lc.classList.add('fo-ferme');
    }
    function progression() {
      var s = etat(), total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total);
      var tx = document.getElementById('fo-prog-texte'), br = document.getElementById('fo-prog-barre');
      if (tx) tx.textContent = ouvertIci ? f + ' sur ' + total + ' fait' + (f > 1 ? 's' : '') + (sceau(s, N) ? ' · sceau obtenu' : '') : 'Niveau verrouillé';
      if (br) br.style.width = (total && ouvertIci ? Math.round(f / total * 100) : 0) + '%';
      var bs = document.querySelectorAll('[data-fait]');
      for (var i = 0; i < bs.length; i++) {
        var on = !!(s.faits[N] && s.faits[N][bs[i].getAttribute('data-fait')]);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        bs[i].textContent = on ? 'Fait ✓' : 'Marquer comme fait';
      }
    }
    document.addEventListener('click', function (e) {
      var cible = e.target.closest ? e.target : null;
      if (!cible) return;
      var b = cible.closest('[data-fait]');
      if (b && ouvertIci) {
        var s = etat(); s.faits[N] = s.faits[N] || {};
        var id = b.getAttribute('data-fait'); s.faits[N][id] = !s.faits[N][id];
        ecrire(s); progression();
        return;
      }
      var a = cible.closest('.fo-liens a'), li = a ? a.closest('[data-id]') : null;
      if (li) { var s2 = etat(); s2.dernier = { niveau: N, id: li.getAttribute('data-id'), date: new Date().toISOString().slice(0, 16) }; ecrire(s2); }
    });
    progression();
    var form = document.getElementById('fo-quiz');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bon = 0, vides = 0;
      D.quiz.forEach(function (q, i) {
        var fs = form.querySelector('[data-q="' + i + '"]'), coche = fs.querySelector('input:checked');
        var ex = fs.querySelector('.fo-expl');
        fs.classList.remove('juste', 'faux');
        if (!coche) { vides++; ex.hidden = true; return; }
        var ok = Number(coche.value) === q.bonne; if (ok) bon++;
        fs.classList.add(ok ? 'juste' : 'faux');
        ex.textContent = (ok ? 'Juste. ' : 'Pas tout à fait. ') + q.explication;
        if (q.article) { ex.appendChild(txt(' ')); ex.appendChild(lien('../../blog/' + q.article + '/', '', 'Relire l’article')); }
        ex.hidden = false;
      });
      var sc = document.getElementById('fo-score');
      sc.innerHTML = '';
      if (vides) { sc.appendChild(h('p', '', ['Réponds aux ' + D.quiz.length + ' questions pour voir ton résultat (' + vides + ' sans réponse).'])); sc.hidden = false; return; }
      var s = etat();
      var gagne = bon >= 4;
      if (gagne) s.sceaux[N] = Math.max(s.sceaux[N] || 0, bon);
      ecrire(s);
      sc.appendChild(h('p', 'fo-score-chiffre', [bon + ' sur ' + D.quiz.length]));
      sc.appendChild(h('p', '', [gagne ? 'Bravo : tu obtiens le sceau du niveau ' + nomNiveau(N) + '.' : 'Relis les contenus marqués d’une explication, puis réessaie quand tu veux.']));
      var i = IDS.indexOf(N);
      if (gagne && i < IDS.length - 1) { var ps = h('p', 'fo-actions'); ps.appendChild(lien('../' + IDS[i + 1] + '/', 'btn', 'Le niveau ' + nomNiveau(IDS[i + 1]) + ' est débloqué')); sc.appendChild(ps); }
      sc.hidden = false;
      progression();
      sc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  if (D.page === 'espace') {
    var z = document.getElementById('fo-espace');
    function dessiner() {
      var s = etat();
      z.innerHTML = '';
      if (revenu) z.appendChild(h('p', 'fo-info', ['Ta progression est revenue de ton compte et s\'ajoute à celle de ce téléphone.']));
      var profil = h('div', 'carte fo-carte');
      profil.appendChild(h('small', '', ['Ton point de départ']));
      if (s.niveau) {
        profil.appendChild(h('b', '', ['Niveau ' + nomNiveau(s.niveau) + (s.rythme && D.rythmes[s.rythme] ? ' · ' + D.rythmes[s.rythme].nom : '')]));
        if (s.date) profil.appendChild(h('span', '', ['Test passé le ' + s.date.split('-').reverse().join('/') + '.']));
      } else {
        profil.appendChild(h('b', '', ['Pas encore de test']));
        profil.appendChild(h('span', '', ['Six questions pour savoir par où commencer.']));
      }
      var pp = h('p', 'fo-actions'); pp.appendChild(lien('../test/', 'btn second', s.niveau ? 'Refaire le test' : 'Passer le test')); profil.appendChild(pp);
      z.appendChild(profil);

      var su = suite(s, '../');
      var rep2 = h('div', 'carte fo-carte');
      rep2.appendChild(h('small', '', ['Là où tu en es']));
      rep2.appendChild(h('b', '', [su.texte]));
      if (s.dernier && s.dernier.id) {
        var dern = ((D.contenus || {})[s.dernier.niveau] || []).filter(function (c) { return c.id === s.dernier.id; })[0];
        if (dern) rep2.appendChild(h('span', '', ['Dernier contenu ouvert : ' + dern.titre + '.']));
      }
      var pr = h('p', 'fo-actions'); pr.appendChild(lien(su.href, 'btn', su.bouton)); rep2.appendChild(pr);
      z.appendChild(rep2);

      z.appendChild(h('h2', '', ['Tes niveaux']));
      var liste = h('div', 'carte');
      IDS.forEach(function (niv, k) {
        var total = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), total), a = lien('../' + niv + '/', 'fo-esp-niv', '');
        a.appendChild(h('b', '', [nomNiveau(niv)]));
        var etatNiv = !debloque(s, niv) ? 'Verrouillé : se débloque avec le sceau du niveau ' + nomNiveau(IDS[k - 1]) : f + ' sur ' + total + ' fait' + (f > 1 ? 's' : '') + (sceau(s, niv) ? ' · sceau obtenu (' + s.sceaux[niv] + ' sur 5)' : ' · sceau à gagner');
        a.appendChild(h('span', sceau(s, niv) ? 'fo-ok' : '', [etatNiv]));
        var b = h('span', 'fo-barre'), ri = h('i'); ri.style.width = (total && debloque(s, niv) ? Math.round(f / total * 100) : 0) + '%'; b.appendChild(ri); a.appendChild(b);
        liste.appendChild(a);
      });
      z.appendChild(liste);
      var nbS = IDS.filter(function (n) { return sceau(s, n); }).length;
      z.appendChild(h('p', 'fo-note', [nbS ? 'Tu as ' + nbS + (nbS > 1 ? ' sceaux' : ' sceau') + ' sur ' + IDS.length + '.' : 'Ton premier sceau t\'attend au quiz du niveau ' + nomNiveau(IDS[0]) + '.']));

      var cx = document.getElementById('fo-connexion');
      if (cx) {
        if (D.espace) { cx.href = D.espace + '?app=parcours&p=' + encode(s); document.getElementById('fo-compte').hidden = false; }
        else document.getElementById('fo-compte').hidden = true;
      }
    }
    dessiner();
    var eff = document.getElementById('fo-effacer');
    if (eff) eff.addEventListener('click', function () {
      if (!window.confirm('Effacer ta progression sur ce téléphone ? Celle gardée dans ton compte ne change pas.')) return;
      try { localStorage.removeItem(CLE); } catch (e) {  }
      revenu = false; dessiner();
    });
  }
})();
