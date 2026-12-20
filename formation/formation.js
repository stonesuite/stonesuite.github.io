(function () {
  'use strict';
  var CLE = 'stone_parcours_v1';
  var el = document.getElementById('fo-donnees');
  if (!el) return;
  var D;
  try { D = JSON.parse(el.textContent); } catch (e) { return; }
  var IDS = D.niveaux.map(function (n) { return n.id; });
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var EN_COURS = 'stone_parcours_test';
  function testEnCours() { try { var ec = JSON.parse(sessionStorage.getItem(EN_COURS) || 'null'); return ec && ec.rep && ec.rep.length === ec.i && ec.i > 0 && ec.i < (D.nbTest || (D.test && D.test.length) || 6) ? ec.i : 0; } catch (e) { return 0; } }
  function lire() { try { var v = JSON.parse(localStorage.getItem(CLE) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) {  } }
  function etat() {
    var s = lire(); s.faits = s.faits || {}; s.sceaux = s.sceaux || {};
    if (s.regle !== 2) { var a = {}; for (var n in s.sceaux) if (IDS.indexOf(n) !== -1 && Number(s.sceaux[n]) >= 4) a[n] = true; s.acquis = a; s.regle = 2; ecrire(s); }
    s.acquis = s.acquis || {};
    if (entretienRevisions(s)) ecrire(s);
    return s;
  }
  function repere(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].repere || ''; return ''; }
  function adresseNiveau(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].adresse; return id; }
  function nomNiveau(id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i].nom; return ''; }
  function nbFaits(s, niv) { var f = s.faits[niv] || {}, o = (D.ouverts && D.ouverts[niv]) || [], n = 0; for (var i = 0; i < o.length; i++) if (f[o[i]]) n++; return n; }
  function txt(t) { return document.createTextNode(t); }
  function h(tag, cls, enfants) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    (enfants || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? txt(c) : c); });
    return e;
  }
  function lien(href, cls, t) { var a = h('a', cls, [t]); a.href = href; return a; }
  function svg(chaine, cls) { var d = h('span', cls || ''); d.innerHTML = chaine; return d; }
  function pluriel(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function fait(n) { return n + ' fait' + (n > 1 ? 's' : ''); }
  function sur(total, niv) { var v = (D.aVenir || {})[niv] || 0; return ' sur ' + total + (v ? (total > 1 ? ' disponibles' : ' disponible') + ' · ' + v + ' à venir' : ''); }

  function minutes(niv, s) {
    var d = (D.durees && D.durees[niv]) || {}, f = (s && s.faits[niv]) || {}, m = 0;
    for (var id in d) if (!f[id]) m += d[id];
    return m;
  }
  function duree(m) { return m < 60 ? 'environ ' + m + ' min' : 'environ ' + Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60 < 10 ? '0' : '') + (m % 60) : ''); }

  function quizOk(s, niv) { return (s.sceaux[niv] || 0) >= 4; }
  function reste(s, niv) { var t = D.totaux[niv] || 0; return Math.max(0, Math.ceil(t / 2) - nbFaits(s, niv)); }
  function sceau(s, niv) { return quizOuvert(niv) && ((s.acquis || {})[niv] === true || (quizOk(s, niv) && reste(s, niv) === 0)); }
  function marque(s, niv) {
    if (sceau(s, niv)) return ' · sceau obtenu';
    if (quizOk(s, niv) && quizOuvert(niv)) return ' · quiz réussi, encore ' + pluriel(reste(s, niv), 'contenu') + ' pour le sceau';
    return '';
  }
  function debloque(s, niv) {
    var i = IDS.indexOf(niv);
    if (i <= 0) return true;
    if (sceau(s, IDS[i - 1]) || IDS.indexOf(s.niveau) >= i) return true;
    return i < IDS.length - 1 && debloque(s, IDS[i + 1]);
  }
  function quizOuvert(niv) { return (D.totaux[niv] || 0) >= 3; }
  function tousLesSceaux(s) { return IDS.filter(function (n) { return quizOuvert(n); }).every(function (n) { return sceau(s, n); }); }

  function suite(s, r) {
    var courant = s.niveau && debloque(s, s.niveau) ? s.niveau : IDS[0];
    var i = IDS.indexOf(courant);
    while ((sceau(s, IDS[i]) || (!quizOuvert(IDS[i]) && nbFaits(s, IDS[i]) >= (D.totaux[IDS[i]] || 0))) && i < IDS.length - 1 && debloque(s, IDS[i + 1])) i++;
    var niv = IDS[i], liste = (D.contenus && D.contenus[niv]) || [], faits = s.faits[niv] || {};
    var deja = nbFaits(s, niv) || s.dernier;
    for (var k = 0; k < liste.length; k++) if (!faits[liste[k].id]) return { niveau: niv, texte: liste[k].titre, href: r + adresseNiveau(niv) + '/#c-' + liste[k].id, bouton: deja ? 'Reprendre' : 'Commencer' };
    if (quizOuvert(niv) && !quizOk(s, niv)) return { niveau: niv, texte: 'Le quiz du niveau ' + nomNiveau(niv), href: r + adresseNiveau(niv) + '/#quiz', bouton: 'Passer le quiz' };
    return { niveau: niv, fin: true, texte: 'Tu as posé toutes les pierres ouvertes. D\'autres arrivent bientôt.', href: r + adresseNiveau(niv) + '/', bouton: 'Revoir le niveau ' + nomNiveau(niv) };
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
    [x, y].forEach(function (v) { var t = { rev: v.rev || {} }; entretienRevisions(t); for (var k in t.rev) { var r = t.rev[k]; if (/^[a-z]+:\d{1,2}$/.test(k) && r && /^\d{4}-\d{2}-\d{2}$/.test(r[0]) && /^\d{4}-\d{2}-\d{2}$/.test(r[2]))
      rv[k] = !rv[k] ? [r[0], r[1], r[2]] : [r[0] < rv[k][0] ? r[0] : rv[k][0], Math.min(r[1], rv[k][1]), r[2] < rv[k][2] ? r[2] : rv[k][2]]; } });
    var rl = {};
    [x, y].forEach(function (v) { for (var k in (v.relire || {})) if (/^[a-z]+:\d{1,2}$/.test(k) && /^\d{4}-\d{2}-\d{2}$/.test(v.relire[k]) && !rv[k] && (!rl[k] || v.relire[k] < rl[k])) rl[k] = v.relire[k]; });
    o.relire = rl;
    o.rev = rv;
    var qx = x.qj, qy = y.qj; if (qx || qy) o.qj = !qx ? qy : !qy ? qx : (String(qy.d) > String(qx.d) ? qy : qx);
    if (IDS.indexOf(o.niveau) === -1) o.niveau = '';
    return o;
  }
  function L(k) { return (D.reglages && D.reglages.libelles && D.reglages.libelles[k]) || k; }
  function rythmeEnClair() { var R = rg(); return 'Une question ratée revient ' + R.premierRetour + ' jours après, puis ' + (R.ensuite === 7 ? 'chaque semaine' : 'tous les ' + R.ensuite + ' jours') + ', jusqu’à ' + R.bonnesPourSortir + ' bonnes réponses de suite. Au bout de ' + R.limite + ' jours, elle passe dans « ' + L('aRelire') + ' ».'; }
  function rg() { return (D.reglages && D.reglages.revision) || { premierRetour: 2, ensuite: 7, bonnesPourSortir: 2, limite: 30 }; }
  function jour(dans) { var d = new Date(); d.setDate(d.getDate() + (dans || 0)); return d.getFullYear() + '-' + (d.getMonth() < 9 ? '0' : '') + (d.getMonth() + 1) + '-' + (d.getDate() < 10 ? '0' : '') + d.getDate(); }
  function questionDe(k) { var m = /^([a-z]+):(\d{1,2})$/.exec(k || ''), l = m && D.revision && D.revision[m[1]]; return l && l[Number(m[2])] ? { niv: m[1], i: Number(m[2]), q: l[Number(m[2])] } : null; }
  function entretienRevisions(s) {
    var R = rg(), aj = jour(0), change = false; s.rev = s.rev || {};
    for (var k in s.rev) {
      var r = s.rev[k];
      if (!r || r.length < 3) { var d = jour(R.ensuite); s.rev[k] = [r && r[0] < d ? r[0] : d, r && r[1] >= 1 ? 1 : 0, jour(R.limite)]; change = true; r = s.rev[k]; }
      if (r[2] < aj) { s.relire = s.relire || {}; s.relire[k] = aj; delete s.rev[k]; change = true; }
    }
    return change;
  }
  function revue(s, k, ok) {
    var R = rg(); s.rev = s.rev || {}; var r = s.rev[k];
    if (!ok) { s.rev[k] = [jour(R.premierRetour), 0, (r && r[2]) || jour(R.limite)]; if (s.relire) delete s.relire[k]; return; }
    if (!r || r[0] > jour(0)) return;
    var b = (r[1] || 0) + 1; if (b >= R.bonnesPourSortir) delete s.rev[k]; else s.rev[k] = [jour(R.ensuite), b, r[2]];
  }
  function aConsolider(s) { var aj = jour(0), l = []; for (var k in (s.rev || {})) if (questionDe(k) && s.rev[k][0] <= aj) l.push(k); return l.sort(function (a, b) { return s.rev[a][0] < s.rev[b][0] ? -1 : 1; }); }
  function prochaineRevision(s) { var d = ''; for (var k in (s.rev || {})) if (questionDe(k) && (!d || s.rev[k][0] < d)) d = s.rev[k][0]; return d; }
  function dateFr(d) { return d.split('-').reverse().slice(0, 2).join('/'); }
  function questionDuJour(s) {
    var aj = jour(0);
    if (s.qj && s.qj.d === aj && questionDe(s.qj.k)) return s.qj.k;
    var dues = aConsolider(s); if (dues.length) return dues[0];
    var pool = [];
    IDS.forEach(function (niv) { if (nbFaits(s, niv) > 0 || s.niveau === niv || sceau(s, niv)) (D.revision[niv] || []).forEach(function (q, i) { pool.push(niv + ':' + i); }); });
    if (!pool.length) (D.revision[IDS[0]] || []).forEach(function (q, i) { pool.push(IDS[0] + ':' + i); });
    var n = 0; for (var c = 0; c < aj.length; c++) n = (n * 31 + aj.charCodeAt(c)) % 9973;
    return pool.length ? pool[n % pool.length] : '';
  }
  function carteQuestion(k, rel, fini) {
    var x = questionDe(k), box = h('div', 'fo-qj-q'); if (!x) return box;
    box.appendChild(h('p', 'fo-qj-texte', [x.q.question]));
    box.appendChild(h('p', 'fo-note', ['Niveau ' + nomNiveau(x.niv)]));
    var l = h('div', 'fo-choix-liste'), ex = h('p', 'fo-expl'); ex.hidden = true;
    x.q.choix.forEach(function (c, j) {
      var b = h('button', 'fo-choix', [c]); b.type = 'button';
      b.addEventListener('click', function () {
        var ok = j === x.q.bonne, bs = l.querySelectorAll('button');
        for (var t = 0; t < bs.length; t++) { bs[t].disabled = true; if (t === x.q.bonne) bs[t].classList.add('juste'); }
        if (!ok) b.classList.add('faux');
        ex.textContent = (ok ? 'Juste. ' : 'Pas tout à fait. ') + x.q.explication;
        if (x.q.article) { ex.appendChild(txt(' ')); ex.appendChild(lien(rel + 'blog/' + x.q.article + '/', '', 'Relire l’article')); }
        ex.hidden = false; fini(ok);
      });
      l.appendChild(b);
    });
    box.appendChild(l); box.appendChild(ex);
    return box;
  }
  var revenu = false;
  if (/^#p=[A-Za-z0-9_-]{1,3000}$/.test(location.hash)) {
    var duCompte = decode(location.hash.slice(3));
    if (duCompte && typeof duCompte === 'object') { ecrire(fusion(lire(), duCompte)); revenu = true; }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {  }
  }

  function medaille(niv, gagne) {
    var m = svg((D.sceaux && D.sceaux[niv]) || D.sceauSvg || '', 'fo-sceau' + (gagne ? ' gagne' : '')), mt = metal(niv);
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
  function imageSceau(niv) {
    var mt = metal(niv);
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1080;
    var x = c.getContext && c.getContext('2d'); if (!x) return null;
    x.fillStyle = '#0b1220'; x.fillRect(0, 0, 1080, 1080);
    var g = x.createRadialGradient(540, 430, 40, 540, 430, 260); g.addColorStop(0, mt.clair); g.addColorStop(.55, mt.milieu); g.addColorStop(1, mt.sombre);
    x.fillStyle = g; x.beginPath(); x.arc(540, 430, 250, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#0b1220';
    [[540, 260, 600, 370, 480, 370], [470, 390, 610, 390, 680, 520, 400, 520], [390, 540, 690, 540, 750, 640, 330, 640]].forEach(function (p) {
      x.beginPath(); x.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill();
    });
    x.textAlign = 'center'; x.fillStyle = mt.milieu; x.font = 'bold 40px Georgia, serif';
    x.fillText('LE PARCOURS STONE', 540, 770);
    x.fillStyle = '#eef1f7'; x.font = 'bold 72px Georgia, serif';
    x.fillText('Sceau ' + nomNiveau(niv), 540, 860);
    x.fillStyle = '#b3bdd0'; x.font = '36px Georgia, serif';
    x.fillText('Apprendre la bourse, pierre après pierre', 540, 930);
    x.fillText((D.domaine || '').replace(/^https?:\/\//, '') + '/formation/', 540, 990);
    return c;
  }
  function boutonPartage(niv) {
    var b = h('button', 'btn second fo-partage', ['Partager mon sceau']); b.type = 'button';
    b.addEventListener('click', function () {
      var texte = 'J\'ai obtenu le sceau ' + nomNiveau(niv) + ' du Parcours STONE. Apprends la bourse pas à pas : ' + (D.domaine || '') + '/formation/';
      function lienWa() { window.open('https://wa.me/?text=' + encodeURIComponent(texte), '_blank', 'noopener'); }
      var c = imageSceau(niv);
      if (!c || !c.toBlob || !navigator.canShare || !window.File) return lienWa();
      c.toBlob(function (blob) {
        var f = blob && new File([blob], 'sceau-' + niv + '.png', { type: 'image/png' });
        if (f && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: texte }).catch(function () {  });
        else lienWa();
      }, 'image/png');
    });
    return b;
  }
  function bulle(texte) { var a = h('aside', 'fo-pierre'); a.appendChild(svg(D.pierreSvg || '', 'fo-pierre-dessin')); a.appendChild(h('p', '', [h('b', '', ['La Pierre']), ' ' + texte])); return a; }

  if (D.page === 'accueil') {
    var s = etat();
    var mot = document.getElementById('fo-bulle');
    var su = suite(s, '');
    if (s.niveau) {
      var bloc = document.getElementById('fo-suite');
      var total = D.totaux[su.niveau] || 0, faits = Math.min(nbFaits(s, su.niveau), total);
      if (su.fin && tousLesSceaux(s)) {
        bloc.appendChild(h('small', '', ['Ton parcours']));
        bloc.appendChild(h('b', '', ['Toutes les pierres ouvertes sont posées']));
        var ms = h('div', 'fo-medailles'); IDS.forEach(function (n) { if (quizOuvert(n)) ms.appendChild(medaille(n, sceau(s, n))); }); bloc.appendChild(ms);
        bloc.appendChild(h('span', '', [su.texte]));
        var pf = h('p', 'fo-actions'); pf.appendChild(lien(su.href, 'btn', 'Revoir un niveau')); pf.appendChild(txt(' ')); pf.appendChild(boutonPartage(IDS.filter(quizOuvert).slice(-1)[0])); bloc.appendChild(pf);
        if (mot) mot.textContent = 'Toutes les pierres ouvertes sont posées. La suite arrive.';
      } else {
        bloc.appendChild(h('small', '', ['Ton parcours · niveau ' + nomNiveau(su.niveau)]));
        bloc.appendChild(h('b', '', [su.fin ? su.texte : su.bouton + ' : ' + su.texte]));
        var mr = minutes(su.niveau, s);
        bloc.appendChild(h('span', '', [fait(faits) + sur(total, su.niveau) + marque(s, su.niveau) + (mr ? ' · ' + duree(mr) + ' restantes' : '')]));
        var br = h('span', 'fo-barre'), ri = h('i'); ri.style.width = (total ? Math.round(faits / total * 100) : 0) + '%'; br.appendChild(ri); bloc.appendChild(br);
        var p = h('p', 'fo-actions'); p.appendChild(lien(su.href, 'btn fo-gros', su.bouton)); bloc.appendChild(p);
        if (mot) mot.textContent = su.fin ? su.texte : 'Ta prochaine pierre : ' + su.texte + '.';
      }
      bloc.hidden = false;
      var st = document.querySelectorAll('[data-sans-test]'); for (var k = 0; k < st.length; k++) st[k].hidden = true;
    }
    var zj = document.getElementById('fo-jour');
    if (zj && D.revision) {
      var dessinerJour = function () {
        var s2 = etat(), k = questionDuJour(s2), aj = jour(0), fait1 = s2.qj && s2.qj.d === aj;
        zj.innerHTML = ''; if (!k) { zj.hidden = true; return; }
        zj.appendChild(h('small', '', ['Question du jour · 30 secondes']));
        var reste1 = function (s3) {
          var n = aConsolider(s3).length, pz = h('p', 'fo-note');
          if (n) { pz.appendChild(txt(pluriel(n, 'pierre') + ' à consolider : ')); pz.appendChild(lien('espace/#consolider', '', 'les revoir dans Mon espace')); pz.appendChild(txt('.')); }
          else pz.appendChild(txt('Prochaine question demain.'));
          return pz;
        };
        if (fait1) {
          var x = questionDe(s2.qj.k);
          zj.appendChild(h('b', '', [s2.qj.ok ? 'Faite et juste.' : 'Faite. Elle reviendra dans 2 jours.']));
          if (x) zj.appendChild(h('span', '', [x.q.question]));
          zj.appendChild(reste1(s2));
        } else {
          zj.appendChild(carteQuestion(k, '../', function (ok) {
            var s3 = etat(); revue(s3, k, ok); s3.qj = { d: aj, k: k, ok: ok }; ecrire(s3);
            zj.appendChild(bulle(ok ? 'Juste. Une pierre bien posée tient longtemps.' : 'Pas grave : elle reviendra dans 2 jours, et tu la sauras.'));
            zj.appendChild(reste1(s3));
          }));
        }
        zj.hidden = false;
      };
      dessinerJour();
    }
    var commence = IDS.some(function (n) { return nbFaits(s, n) > 0; });
    var allume = [!!s.niveau, !!s.livre || commence, commence, IDS.some(function (n) { return sceau(s, n); }), tousLesSceaux(s)];
    var pas = document.querySelectorAll('.fo-chemin li'), ici = false;
    for (var e = 0; e < pas.length; e++) {
      if (allume[e]) pas[e].classList.add('allume');
      else if (!ici && !pas[e].classList.contains('bientot')) { pas[e].classList.add('ici'); ici = true; }
    }
    var marques = document.querySelectorAll('.fo-avance');
    for (var i = 0; i < marques.length; i++) {
      var niv = marques[i].getAttribute('data-niveau'), t = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), t), carte = marques[i].closest ? marques[i].closest('.fo-niv') : null;
      if (!debloque(s, niv)) { marques[i].textContent = 'Se débloque avec le sceau ' + nomNiveau(IDS[IDS.indexOf(niv) - 1]); marques[i].className = 'fo-avance fo-cadenas'; marques[i].hidden = false; if (carte) carte.classList.add('ferme'); }
      else if (f || s.sceaux[niv]) {
        var mn = minutes(niv, s);
        marques[i].textContent = fait(f) + sur(t, niv) + marque(s, niv) + (mn ? ' · ' + duree(mn) + ' restantes' : ''); marques[i].hidden = false;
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
      if (i0 > 0) { var r = h('button', 'btn second fo-retour', ['Question précédente']); r.type = 'button'; r.addEventListener('click', function () { i0--; question(); }); zone.appendChild(r); }
      titre.focus();
    };
    var resultat = function () {
      var pts = val(0, 'points') + val(1, 'points');
      var niv = pts <= 2 ? D.niveaux[0].id : (pts <= 4 ? D.niveaux[1].id : D.niveaux[2].id);
      var calmeT = 1, temps = 0, motT = '', court = false;
      D.test.forEach(function (q, k) {
        if (q.calme) calmeT = q.calme[rep[k]];
        if (q.temps) temps = q.temps[rep[k]];
        if (q.mots) motT = q.mots[rep[k]];
        if (k === 2 && rep[k] === 0) court = true;
      });
      var rythme = calmeT && temps ? 'fond' : 'pas';
      try { sessionStorage.removeItem(EN_COURS); } catch (e) {  }
      var s = etat(); s.niveau = niv; s.rythme = rythme; s.date = new Date().toISOString().slice(0, 10); ecrire(s);
      zone.innerHTML = '';
      zone.appendChild(medaille(niv, false));
      var t = h('h2', 'fo-resultat', ['Ton point de départ : ' + nomNiveau(niv)]); t.tabIndex = -1; zone.appendChild(t);
      if (D.pour && D.pour[niv]) zone.appendChild(h('p', '', [h('b', '', ['Pour qui : ']), D.pour[niv]]));
      zone.appendChild(h('p', '', [h('b', '', ['À la fin, tu sauras : ']), D.descriptions[niv] || '']));
      var m = minutes(niv, s); if (m) zone.appendChild(h('p', 'fo-note', [nomNiveau(niv) + (repere(niv) ? ', ' + repere(niv) : '') + ' : ' + duree(m) + '.']));
      var R = D.rythmes[rythme];
      zone.appendChild(h('div', 'carte fo-carte', [h('small', '', ['Ton rythme']), h('b', '', [R.nom]), h('span', '', [R.texte])]));
      if (court && D.messages && D.messages.horizonCourt) zone.appendChild(h('p', 'fo-chantier', [D.messages.horizonCourt]));
      if (motT && D.definitions[motT]) zone.appendChild(h('div', 'carte fo-carte', [h('small', '', ['Le mot que tu voulais comprendre']), h('b', '', [D.definitions[motT].terme]), h('span', '', [D.definitions[motT].definition])]));
      var p = h('p', 'fo-actions'); p.appendChild(lien('../' + adresseNiveau(niv) + '/', 'btn fo-gros', 'Commencer le niveau ' + nomNiveau(niv)));
      zone.appendChild(p);
      var p2 = h('p', 'fo-actions'); var again = h('button', 'btn second', ['Refaire le test']); again.type = 'button';
      again.addEventListener('click', function () { rep = []; i0 = 0; question(); }); p2.appendChild(again); p2.appendChild(txt(' ')); p2.appendChild(lien('../espace/', 'btn second', 'Mon espace'));
      zone.appendChild(p2);
      t.focus();
    };
    question();
  }

  if (D.page === 'niveau') {
    var N = D.niveau;
    var ouvertIci = debloque(etat(), N);
    var scelleAvant = sceau(etat(), N);
    if (!ouvertIci) {
      var prec = IDS[IDS.indexOf(N) - 1], v = document.getElementById('fo-verrou');
      v.appendChild(h('b', '', ['Quiz verrouillé']));
      v.appendChild(h('p', '', ['Il s\'ouvre avec le sceau ' + nomNiveau(prec) + ', ou si le test t\'y place. Tu peux déjà lire.']));
      var pv = h('p', 'fo-actions'); pv.appendChild(lien('../' + adresseNiveau(prec) + '/', 'btn', 'Aller au niveau ' + nomNiveau(prec))); pv.appendChild(txt(' ')); pv.appendChild(lien('../test/', 'btn second', 'Je connais déjà : passer le test'));
      v.appendChild(pv);
      v.hidden = false;
      var lc = document.querySelector('.fo-contenus'); if (lc) lc.classList.add('fo-ferme');
    }
    var zq = document.getElementById('fo-quiz-zone');
    if (!ouvertIci || !quizOuvert(N)) {
      if (zq) zq.hidden = true;
      if (ouvertIci) { var qa = document.getElementById('fo-quiz-attente'); if (qa) qa.hidden = false; }
    }
    var prochain = function (s) { var l = (D.contenus[N] || []), f = s.faits[N] || {}; for (var k = 0; k < l.length; k++) if (!f[l[k].id]) return l[k]; return null; };
    var barreBas = function (s) {
      var bb = document.getElementById('fo-bas'); if (!bb) return;
      bb.innerHTML = '';
      bb.appendChild(lien('../', 'fo-bas-retour', '‹ Le Parcours'));
      var pr = ouvertIci ? prochain(s) : null;
      if (pr) bb.appendChild(lien('#c-' + pr.id, 'fo-bas-suite', 'Suivant : ' + pr.titre + ' ›'));
      else if (ouvertIci && quizOuvert(N) && !quizOk(s, N)) bb.appendChild(lien('#quiz', 'fo-bas-suite', 'Passer le quiz ›'));
      else if (D.suivant && sceau(s, N)) bb.appendChild(lien('../' + adresseNiveau(D.suivant) + '/', 'fo-bas-suite', 'Niveau ' + nomNiveau(D.suivant) + ' ›'));
      bb.hidden = false;
    };
    var celebrer = function () {
      var sc = document.getElementById('fo-score'); if (!sc || sc.querySelector('.fo-celebre')) return;
      var z = h('div', 'fo-celebre');
      z.appendChild(medaille(N, true));
      z.appendChild(h('p', 'fo-score-titre', ['Tu obtiens le sceau ' + nomNiveau(N) + '.']));
      z.appendChild(bulle('Une pierre de plus. Elle porte la suivante.'));
      var i = IDS.indexOf(N), ps = h('p', 'fo-actions');
      if (i < IDS.length - 1) ps.appendChild(lien('../' + adresseNiveau(IDS[i + 1]) + '/', 'btn', nomNiveau(IDS[i + 1]) + ' est débloqué'));
      ps.appendChild(boutonPartage(N));
      z.appendChild(ps);
      sc.insertBefore(z, sc.firstChild);
      sc.hidden = false;
      if (zq) zq.hidden = false;
      eclats(N, null, 160);
    };
    var progression = function () {
      var s = etat(), total = D.totaux[N] || 0, f = Math.min(nbFaits(s, N), total);
      var tx = document.getElementById('fo-prog-texte'), br = document.getElementById('fo-prog-barre');
      var m = minutes(N, s);
      if (tx) tx.textContent = ouvertIci ? fait(f) + sur(total, N) + marque(s, N) + (m ? ' · ' + duree(m) + ' restantes' : '') : '';
      var pg0 = tx && tx.parentNode; if (pg0 && pg0.classList && pg0.classList.contains('fo-prog')) pg0.hidden = !ouvertIci;
      if (br) br.style.width = (total && ouvertIci ? Math.round(f / total * 100) : 0) + '%';
      var bs = document.querySelectorAll('[data-fait]');
      for (var i = 0; i < bs.length; i++) {
        var on = !!(s.faits[N] && s.faits[N][bs[i].getAttribute('data-fait')]);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        var mot2 = bs[i].querySelector('.fo-fait-mot'); if (mot2) mot2.textContent = on ? L('posee') : L('poser');
        var li = bs[i].closest ? bs[i].closest('.fo-contenu') : null; if (li) li.classList.toggle('fait', on);
      }
      barreBas(s);
      var sv = document.getElementById('fo-suivant'); if (sv) sv.hidden = !sceau(s, N);
      if (!scelleAvant && sceau(s, N)) { scelleAvant = true; celebrer(); }
    };
    var marquer = function (id, valeur) {
      var s = etat(); s.faits[N] = s.faits[N] || {};
      s.faits[N][id] = valeur === undefined ? !s.faits[N][id] : valeur;
      s.dernier = { niveau: N, id: id, date: new Date().toISOString().slice(0, 16) };
      ecrire(s); progression();
      return s.faits[N][id];
    };
    var idVideo = function (url) { var m = /(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([A-Za-z0-9_-]{6,20})/.exec(url || ''); return m ? m[1] : ''; };
    document.addEventListener('click', function (e) {
      var cible = e.target && e.target.closest ? e.target : null;
      if (!cible) return;
      var b = cible.closest('[data-fait]');
      if (b && ouvertIci) {
        var on = marquer(b.getAttribute('data-fait'));
        if (on) eclats(N, b, 26);
        if (on) { var tot = D.totaux[N] || 0, nf = Math.min(nbFaits(etat(), N), tot), mi = Math.ceil(tot / 2);
          if (tot >= 4 && nf === mi) { var vieille = document.querySelector('.fo-pierre-mi'); if (vieille) vieille.remove();
            var bm = bulle('À mi-chemin ! Plus que ' + (tot - nf) + (tot - nf > 1 ? ' pierres' : ' pierre') + ' pour finir le niveau.'); bm.classList.add('fo-pierre-mi');
            var lim = b.closest ? b.closest('.fo-contenu') : null; if (lim) lim.appendChild(bm); } }
        if (on) { var pr = prochain(etat()); if (pr) { var vers = document.getElementById('c-' + pr.id); if (vers) setTimeout(function () { vers.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' }); }, 350); } }
        return;
      }
      var vb = cible.closest('[data-video]');
      if (vb) {
        var id = idVideo(vb.getAttribute('data-video')), cadre = vb.closest('.fo-contenu');
        if (!id) return;
        e.preventDefault();
        var lecteur = h('div', 'fo-lecteur'), fr = document.createElement('iframe');
        fr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
        fr.title = vb.getAttribute('data-titre') || 'Vidéo'; fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; fr.allowFullscreen = true;
        lecteur.appendChild(fr);
        var liens = vb.closest('.fo-liens');
        liens.parentNode.insertBefore(lecteur, liens);
        vb.hidden = true;
        if (ouvertIci && cadre) marquer(cadre.getAttribute('data-id'), true);
        return;
      }
      var a = cible.closest('.fo-liens a'), li = a ? a.closest('[data-id]') : null;
      if (li && ouvertIci && /\/blog\//.test(a.getAttribute('href') || '')) marquer(li.getAttribute('data-id'), true);
    });
    progression();

    var form = document.getElementById('fo-quiz');
    if (form) {
      var qs = form.querySelectorAll('.fo-q'), q0 = 0, pied = document.getElementById('fo-quiz-pas'), voir = document.getElementById('fo-voir');
      var montrer = function () {
        for (var k = 0; k < qs.length; k++) qs[k].hidden = k !== q0;
        pied.innerHTML = '';
        pied.appendChild(h('p', 'fo-note', ['Question ' + (q0 + 1) + ' sur ' + qs.length]));
        var barre = h('span', 'fo-barre'), rempli = h('i'); rempli.style.width = Math.round((q0 + 1) / qs.length * 100) + '%'; barre.appendChild(rempli); pied.appendChild(barre);
        var act = h('p', 'fo-actions');
        if (q0 > 0) { var r = h('button', 'btn second', ['Question précédente']); r.type = 'button'; r.addEventListener('click', function () { q0--; montrer(); }); act.appendChild(r); }
        if (q0 < qs.length - 1) {
          var sv = h('button', 'btn', ['Question suivante']); sv.type = 'button';
          sv.disabled = !qs[q0].querySelector('input:checked');
          sv.addEventListener('click', function () { q0++; montrer(); var l = qs[q0].querySelector('legend'); if (l) { l.tabIndex = -1; l.focus(); } });
          act.appendChild(sv);
        }
        pied.appendChild(act);
        if (voir) voir.hidden = q0 < qs.length - 1;
      };
      var pasAPas = !!(pied && qs.length);
      if (pasAPas) { form.classList.add('pas-a-pas'); montrer(); form.addEventListener('change', function () { if (form.classList.contains('pas-a-pas')) montrer(); }); }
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
          ex.textContent = (ok ? 'Juste. ' : 'Pas tout à fait. ') + q.explication;
          if (q.article) { ex.appendChild(txt(' ')); ex.appendChild(lien('../../blog/' + q.article + '/', '', 'Relire l’article')); }
          ex.hidden = false;
        });
        var sc = document.getElementById('fo-score');
        sc.innerHTML = '';
        if (vides) { sc.appendChild(h('p', '', ['Réponds aux ' + D.quiz.length + ' questions pour voir ton résultat (' + vides + ' sans réponse).'])); sc.hidden = false; return; }
        for (var k = 0; k < qs.length; k++) qs[k].hidden = false;
        form.classList.remove('pas-a-pas'); if (pied) pied.hidden = true; if (voir) voir.hidden = true;
        var s = etat();
        D.quiz.forEach(function (q, i) { var c2 = form.querySelector('[data-q="' + i + '"] input:checked'); if (c2) revue(s, N + ':' + i, Number(c2.value) === q.bonne); });
        var gagne = bon >= 4;
        if (gagne) s.sceaux[N] = Math.max(s.sceaux[N] || 0, bon);
        ecrire(s);
        sc.appendChild(h('p', 'fo-score-chiffre', [bon + ' sur ' + D.quiz.length]));
        if (!gagne) { sc.appendChild(h('p', '', ['Il en faut 4. Relis les explications, puis réessaie.'])); sc.appendChild(bulle(bon >= 3 ? 'Presque. Une pierre se taille en plusieurs coups.' : 'Pas encore. Relis tranquillement, la pierre attend.')); }
        else if (!sceau(s, N)) sc.appendChild(h('p', '', ['Quiz réussi. Encore ' + pluriel(reste(s, N), 'contenu') + ' et le sceau est à toi.']));
        var refaire = h('button', gagne ? 'btn second' : 'btn', [gagne ? 'Refaire le quiz' : 'Réessayer']); refaire.type = 'button';
        refaire.addEventListener('click', function () {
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
        sc.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
      });
    }
  }

  if (D.page === 'espace') {
    var z = document.getElementById('fo-espace');
    var dessiner = function () {
      var s = etat();
      z.innerHTML = '';
      if (revenu) z.appendChild(h('p', 'fo-info fo-plein', ['Ta progression est revenue de ton compte et s\'ajoute à celle de cet appareil.']));
      var colA = h('section', 'fo-esp-col'), colB = h('section', 'fo-esp-col'), z0 = z;
      z0.appendChild(colA); z0.appendChild(colB); z = colA;
      var profil = h('div', 'carte fo-carte');
      profil.appendChild(h('small', '', ['Ton point de départ']));
      var enCours = testEnCours();
      if (enCours) {
        profil.appendChild(h('b', '', ['Test en cours : question ' + (enCours + 1) + ' sur ' + (D.nbTest || 6)]));
        profil.appendChild(h('span', '', ['Tes réponses sont gardées sur cet appareil.']));
      } else if (s.niveau) {
        profil.appendChild(h('b', '', ['Niveau ' + nomNiveau(s.niveau) + (s.rythme && D.rythmes[s.rythme] ? ' · ' + D.rythmes[s.rythme].nom : '')]));
        if (s.date) profil.appendChild(h('span', '', ['Test passé le ' + s.date.split('-').reverse().join('/') + '.']));
      } else {
        profil.appendChild(h('b', '', ['Pas encore de test']));
        profil.appendChild(h('span', '', ['Six questions pour savoir par où commencer.']));
      }
      var pp = h('p', 'fo-actions'); pp.appendChild(lien('../test/', enCours ? 'btn' : 'btn second', enCours ? 'Reprendre le test' : (s.niveau ? 'Refaire le test' : 'Passer le test'))); profil.appendChild(pp);
      z.appendChild(profil);

      var su = suite(s, '../');
      var rep2 = h('div', 'carte fo-carte');
      rep2.appendChild(h('small', '', ['Là où tu en es']));
      rep2.appendChild(h('b', '', [su.fin || /^Le quiz/.test(su.texte) ? su.texte : 'Prochain contenu : ' + su.texte]));
      rep2.appendChild(h('span', '', ['Niveau ' + nomNiveau(su.niveau) + '.']));
      var pr = h('p', 'fo-actions'); pr.appendChild(lien(su.href, 'btn', su.bouton)); rep2.appendChild(pr);
      z.appendChild(rep2);

      var rz = h('div', 'carte fo-carte'); rz.id = 'consolider';
      rz.appendChild(h('small', '', [L('aConsolider')]));
      var dues = aConsolider(s), proche = prochaineRevision(s);
      if (dues.length) {
        rz.appendChild(h('b', '', [pluriel(dues.length, 'question') + ' à revoir aujourd’hui']));
        rz.appendChild(h('span', '', [rythmeEnClair()]));
        var go = h('button', 'btn', [L('consolider')]); go.type = 'button'; var pg = h('p', 'fo-actions'); pg.appendChild(go); rz.appendChild(pg);
        go.addEventListener('click', function () {
          var file = aConsolider(etat()), pos = 0, bons = 0;
          var suivante = function () {
            rz.innerHTML = ''; rz.appendChild(h('small', '', [L('aConsolider') + ' · ' + (pos + 1) + ' sur ' + file.length]));
            rz.appendChild(carteQuestion(file[pos], '../', function (ok) {
              var s4 = etat(); revue(s4, file[pos], ok); ecrire(s4); if (ok) bons++;
              var pn = h('p', 'fo-actions'), nx = h('button', 'btn', [pos + 1 < file.length ? 'Question suivante' : 'Terminer']); nx.type = 'button';
              nx.addEventListener('click', function () { pos++; if (pos < file.length) suivante(); else { dessiner(); var r2 = document.getElementById('consolider'); if (r2) { r2.insertBefore(bulle(bons === file.length ? (file.length > 1 ? 'Ces pierres tiennent mieux maintenant.' : 'Cette pierre tient mieux maintenant.') : bons + ' sur ' + file.length + (file.length - bons > 1 ? ' : les autres reviennent dans ' : ' : l’autre revient dans ') + rg().premierRetour + ' jours.'), r2.children[1] || null); r2.scrollIntoView({ block: 'center' }); } } });
              pn.appendChild(nx); rz.appendChild(pn);
            }));
          };
          suivante();
        });
      } else if (proche) {
        rz.appendChild(h('b', '', ['Rien à revoir aujourd’hui']));
        rz.appendChild(h('span', '', ['Prochaine révision le ' + dateFr(proche) + '. ' + rythmeEnClair()]));
      } else {
        rz.appendChild(h('b', '', ['Rien à revoir pour l’instant']));
        rz.appendChild(h('span', '', ['Une question ratée au quiz ou à la question du jour revient ici. ' + rythmeEnClair()]));
      }
      z.appendChild(rz);
      var rl = Object.keys(s.relire || {}).filter(questionDe);
      if (rl.length) {
        var ra = h('div', 'carte fo-carte'); ra.id = 'relire'; ra.appendChild(h('small', '', [L('aRelire')]));
        ra.appendChild(bulle(rl.length > 1 ? 'Ces pierres demandent une relecture tranquille. Rien ne presse : elles t’attendent ici.' : 'Cette pierre demande une relecture tranquille. Rien ne presse : elle t’attend ici.'));
        var ul = h('ul', 'fo-relire'); rl.forEach(function (k) { var q = questionDe(k), li = h('li', '', [q.q.question + ' ']); if (q.q.article) li.appendChild(lien('../../blog/' + q.q.article + '/', '', 'Relire l’article')); ul.appendChild(li); });
        ra.appendChild(ul); z.appendChild(ra);
      }

      z = colB;
      z.appendChild(h('h2', '', ['Tes sceaux']));
      var med = h('div', 'fo-medailles fo-medailles-regle'); IDS.forEach(function (n) {
        if (!quizOuvert(n)) return;
        var g = sceau(s, n), m = medaille(n, g);
        m.appendChild(h('span', 'fo-regle', [g ? 'Obtenu' : (quizOk(s, n) ? 'Quiz réussi, encore ' + pluriel(reste(s, n), 'contenu') : 'À gagner')]));
        med.appendChild(m);
      }); z.appendChild(med);
      z.appendChild(h('p', 'fo-regle-une', ['Un sceau : 4 bonnes réponses sur 5 au quiz de son niveau, et la moitié de ses contenus faits.']));
      var scelles = IDS.filter(function (n) { return sceau(s, n); });
      z.appendChild(h('p', 'fo-note', [scelles.length ? pluriel(scelles.length, 'sceau').replace('sceaus', 'sceaux') + ' sur ' + IDS.filter(quizOuvert).length + '.' : 'Ton premier sceau t\'attend : ' + nomNiveau(IDS[0]) + '.']));
      if (scelles.length) { var pa = h('p', 'fo-actions'); pa.appendChild(boutonPartage(scelles[scelles.length - 1])); z.appendChild(pa); }

      z.appendChild(h('h2', '', ['Tes niveaux']));
      var liste = h('div', 'carte');
      IDS.forEach(function (niv, k) {
        var total = D.totaux[niv] || 0, f = Math.min(nbFaits(s, niv), total), a = lien('../' + adresseNiveau(niv) + '/', 'fo-esp-niv', '');
        a.appendChild(h('b', '', [nomNiveau(niv)]));
        var m = minutes(niv, s), ouvre = debloque(s, niv);
        var etatNiv = !ouvre ? 'Verrouillé : il faut le sceau ' + nomNiveau(IDS[k - 1]) : fait(f) + sur(total, niv) + (sceau(s, niv) ? ' · sceau obtenu (' + s.sceaux[niv] + ' sur 5)' : (marque(s, niv) || (quizOuvert(niv) ? ' · sceau à gagner' : ' · en construction'))) + (m ? ' · ' + duree(m) + ' restantes' : '');
        a.appendChild(h('span', sceau(s, niv) ? 'fo-ok' : '', [etatNiv]));
        var b = h('span', 'fo-barre'), ri = h('i'); ri.style.width = (total && ouvre ? Math.round(f / total * 100) : 0) + '%'; b.appendChild(ri); a.appendChild(b);
        liste.appendChild(a);
      });
      z.appendChild(liste);
      z = z0;

      var cx = document.getElementById('fo-connexion');
      if (cx) {
        if (D.espace) { cx.href = D.espace + '?app=parcours&p=' + encode(s); document.getElementById('fo-compte').hidden = false; }
        else document.getElementById('fo-compte').hidden = true;
      }
    };
    dessiner();
    var eff = document.getElementById('fo-effacer');
    if (eff) eff.addEventListener('click', function () {
      if (!window.confirm('Effacer ta progression sur cet appareil ? Celle gardée dans ton compte ne change pas.')) return;
      try { localStorage.removeItem(CLE); } catch (e) {  }
      revenu = false; dessiner();
    });
  }
  if (window.__STONE_BANC__) window.__STONE_BANC__.regles = { etat: etat, sceau: sceau, debloque: debloque, marque: marque, fusion: fusion, revue: revue, aConsolider: aConsolider, entretienRevisions: entretienRevisions, questionDuJour: questionDuJour, jour: jour };
})();
