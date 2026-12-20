(function () {
  'use strict';
  var CLE = 'stone_parcours_v1';
  var el = document.getElementById('fo-donnees');
  if (!el) return;
  var D;
  try { D = JSON.parse(el.textContent); } catch (e) { return; }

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

  if (D.page === 'accueil') {
    var s = etat();
    if (s.niveau) {
      var bloc = document.getElementById('fo-suite');
      var total = D.totaux[s.niveau] || 0, faits = Math.min(nbFaits(s, s.niveau), total);
      bloc.appendChild(h('small', '', ['Ton parcours']));
      bloc.appendChild(h('b', '', ['Niveau ' + nomNiveau(s.niveau)]));
      bloc.appendChild(h('span', '', [faits + ' contenu' + (faits > 1 ? 's' : '') + ' fait' + (faits > 1 ? 's' : '') + ' sur ' + total + (s.sceaux[s.niveau] ? ' · sceau obtenu' : '')]));
      var p = h('p', 'fo-actions'); p.appendChild(lien(s.niveau + '/', 'btn', 'Continuer')); p.appendChild(txt(' ')); p.appendChild(lien('test/', 'btn second', 'Refaire le test'));
      bloc.appendChild(p);
      bloc.hidden = false;
      var st = document.querySelectorAll('[data-sans-test]'); for (var k = 0; k < st.length; k++) st[k].hidden = true;
    }
    var marques = document.querySelectorAll('.fo-avance');
    for (var i = 0; i < marques.length; i++) {
      var niv = marques[i].getAttribute('data-niveau'), t = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), t);
      if (f || s.sceaux[niv]) { marques[i].textContent = f + ' sur ' + t + ' fait' + (f > 1 ? 's' : '') + (s.sceaux[niv] ? ' · sceau obtenu' : ''); marques[i].hidden = false; }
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
      again.addEventListener('click', function () { rep = []; i0 = 0; question(); }); p2.appendChild(again); p2.appendChild(txt(' ')); p2.appendChild(lien('../', 'btn second', 'Voir les trois niveaux'));
      zone.appendChild(p2);
      t.focus();
    }
    question();
  }

  if (D.page === 'niveau') {
    var N = D.niveau;
    function progression() {
      var s = etat(), total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total);
      var tx = document.getElementById('fo-prog-texte'), br = document.getElementById('fo-prog-barre');
      if (tx) tx.textContent = f + ' sur ' + total + ' fait' + (f > 1 ? 's' : '') + (s.sceaux[N] ? ' · sceau obtenu' : '');
      if (br) br.style.width = (total ? Math.round(f / total * 100) : 0) + '%';
      var bs = document.querySelectorAll('[data-fait]');
      for (var i = 0; i < bs.length; i++) {
        var on = !!(s.faits[N] && s.faits[N][bs[i].getAttribute('data-fait')]);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        bs[i].textContent = on ? 'Fait ✓' : 'Marquer comme fait';
      }
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-fait]') : null;
      if (!b) return;
      var s = etat(); s.faits[N] = s.faits[N] || {};
      var id = b.getAttribute('data-fait'); s.faits[N][id] = !s.faits[N][id];
      ecrire(s); progression();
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
      if (gagne) s.sceaux[N] = bon;
      ecrire(s);
      sc.appendChild(h('p', 'fo-score-chiffre', [bon + ' sur ' + D.quiz.length]));
      sc.appendChild(h('p', '', [gagne ? 'Bravo : tu obtiens le sceau du niveau ' + nomNiveau(N) + '.' : 'Relis les contenus marqués d’une explication, puis réessaie quand tu veux.']));
      sc.hidden = false;
      progression();
      sc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
