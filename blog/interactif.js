(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  var nf2 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
  var fcfa = function (n) { return nf.format(Math.round(n)) + ' FCFA'; };
  var PRES = { 'trait-doux': { stroke: '#dad2c0', 'stroke-width': 2 }, 'trait-moyen': { stroke: '#8a6526', 'stroke-width': 2, 'stroke-dasharray': '6 5' },
    courbe: { fill: 'none', stroke: '#13161d', 'stroke-width': 3 }, point: { fill: '#8a6526' }, tx: { fill: '#13161d', 'font-size': 14 },
    'tx-doux': { fill: '#525a68', 'font-size': 14 }, 'tx-or': { fill: '#8a6526', 'font-size': 14 } };
  function el(nom, attrs, texte) {
    var e = document.createElementNS(NS, nom), s = PRES[attrs['class']], k;
    if (s) for (k in s) e.setAttribute(k, s[k]);
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (texte != null) e.textContent = texte;
    return e;
  }
  function sortie(racine, nom, texte) {
    var o = racine.querySelector('[data-out="' + nom + '"]');
    if (o) o.textContent = texte;
    var i = racine.querySelector('[data-in="' + nom.replace(/^v-/, '') + '"]');
    if (i && i.type === 'range') i.setAttribute('aria-valuetext', texte);
  }
  function entree(racine, nom) {
    var i = racine.querySelector('[data-in="' + nom + '"]');
    var v = i ? Number(i.value) : NaN;
    return isFinite(v) ? v : 0;
  }
  function brancher(racine, calcul) {
    var champs = racine.querySelectorAll('input');
    for (var i = 0; i < champs.length; i++) champs[i].addEventListener('input', calcul);
    calcul();
    racine.hidden = false;
  }

  function borner(racine, nom, plafond) {
    var i = racine.querySelector('[data-in="' + nom + '"]');
    if (!i || !isFinite(plafond)) return;
    if (!i.getAttribute('data-max0')) i.setAttribute('data-max0', i.max);
    var pas = Number(i.step) || 1, haut = Math.max(Number(i.min), Math.min(Number(i.getAttribute('data-max0')), Math.floor(plafond / pas) * pas));
    i.max = String(haut);
    var p = racine.querySelector('.borne');
    if (!p) { p = document.createElement('p'); p.className = 'borne petit'; p.setAttribute('role', 'status'); i.parentNode.parentNode.insertBefore(p, i.parentNode.nextSibling); }
    var touche = Number(i.value) >= haut && haut < Number(i.getAttribute('data-max0'));
    p.textContent = touche ? racine.getAttribute('data-note') : ''; p.hidden = !touche;
  }
  var reglee = function (racine) { var v = Number(racine.getAttribute('data-part')); return v > 0 ? v : NaN; };

  function dividende(racine) {
    brancher(racine, function () {
      borner(racine, 'dividende', entree(racine, 'cours') * reglee(racine));
      var cours = entree(racine, 'cours'), div = entree(racine, 'dividende'), n = entree(racine, 'actions');
      sortie(racine, 'v-cours', fcfa(cours));
      sortie(racine, 'v-dividende', fcfa(div));
      sortie(racine, 'v-actions', nf.format(n));
      var impot = Number(racine.getAttribute('data-impot')) || 0, net = div * (1 - impot), rend = cours > 0 ? (net / cours) * 100 : 0, ref = Math.max(Math.ceil((cours - net) / 5 - 1e-9) * 5, 0), taux = nf.format(Math.round(impot * 100)) + '\u00a0%';
      sortie(racine, 'rendement', part(rend));
      sortie(racine, 'brut', fcfa(div * n));
      sortie(racine, 'net', fcfa(net * n));
      sortie(racine, 'apres', fcfa(ref));
      sortie(racine, 'prix-evo', cours > 0 && ref < cours ? '−' + part((1 - ref / cours) * 100) : '0\u00a0%');
      sortie(racine, 'valeur-evo', '0\u00a0%');
      sortie(racine, 'phrase', 'La veille du détachement, l’action cote ' + fcfa(cours) + '. La Bourse repart d’un cours de référence d’environ ' + fcfa(ref) + ', et tu recevrais ' + fcfa(net) + ' net par action, après un impôt de ' + taux + '. Ce taux dépend de la société : lis l’avis de paiement.');
    });
  }

  function part(x) { return (x > 0 && x < 0.005 ? 'moins de 0,01' : (x > 0 && x < 0.1 ? nf2 : nf1).format(x)) + '\u00a0%'; }

  var SCENARIOS = { baisse_hausse: [1000, 750, 1200], hausse: [1000, 1100, 1200], baisse: [1000, 900, 800] };
  function courbe(svg, prix, moyen) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 360, H = 190, g = 44, d = 36, h = 30, b = 44;
    var min = Math.min.apply(null, prix.concat([moyen])), max = Math.max.apply(null, prix);
    var bas = min - (max - min) * 0.25 - 1, haut = max + (max - min) * 0.2 + 1;
    var X = function (i) { return g + (i * (W - g - d)) / 2; };
    var Y = function (p) { return h + ((haut - p) * (H - h - b)) / (haut - bas); };
    svg.appendChild(el('line', { x1: g - 12, y1: H - b, x2: W - d + 12, y2: H - b, class: 'trait-doux' }));
    svg.appendChild(el('line', { x1: g, y1: Y(moyen), x2: W - d, y2: Y(moyen), class: 'trait-moyen' }));
    var pts = prix.map(function (p, i) { return [X(i), Y(p)]; });
    svg.appendChild(el('polyline', { points: pts.map(function (q) { return q[0] + ',' + q[1]; }).join(' '), class: 'courbe' }));
    var ym = Y(moyen), segs = [];
    for (var k = 0; k < pts.length - 1; k++) segs.push([pts[k], pts[k + 1]]);
    segs.push([[g, ym], [W - d, ym]]);
    var prises = pts.map(function (q) { return [q[0] - 9, q[1] - 9, q[0] + 9, q[1] + 9]; });
    var libre = function (bx) {
      if (bx[0] < 2 || bx[2] > W - 2 || bx[1] < 2 || bx[3] > H - b - 3) return false;
      for (var a = 0; a < prises.length; a++) { var f = prises[a]; if (bx[0] < f[2] && bx[2] > f[0] && bx[1] < f[3] && bx[3] > f[1]) return false; }
      for (var n = 0; n < segs.length; n++) {
        var s0 = segs[n][0], s1 = segs[n][1];
        for (var u = 0; u <= 1; u += 0.01) {
          var px = s0[0] + (s1[0] - s0[0]) * u, py = s0[1] + (s1[1] - s0[1]) * u;
          if (px > bx[0] - 3 && px < bx[2] + 3 && py > bx[1] - 3 && py < bx[3] + 3) return false;
        }
      }
      return true;
    };
    var boiteTexte = function (x, y, larg, ancre) { var x0 = ancre === 'middle' ? x - larg / 2 : ancre === 'end' ? x - larg : x; return [x0 - 3, y - 13, x0 + larg + 3, y + 4]; };
    var etiquettesPoints = prix.map(function (p, i) {
      var q = pts[i], t = nf.format(p), lp = t.length * 8.2;
      var essais = [[q[0], q[1] - 13, 'middle'], [q[0], q[1] + 25, 'middle'], [q[0] + 13, q[1] + 5, 'start'], [q[0] - 13, q[1] + 5, 'end']];
      for (var dy = 21; dy <= 77; dy += 8) { essais.push([q[0], q[1] - dy, 'middle']); essais.push([q[0], q[1] + dy + 12, 'middle']); }
      var pris = essais[0];
      for (var e = 0; e < essais.length; e++) { if (libre(boiteTexte(essais[e][0], essais[e][1], lp, essais[e][2]))) { pris = essais[e]; break; } }
      prises.push(boiteTexte(pris[0], pris[1], lp, pris[2]));
      return { t: t, x: pris[0], y: pris[1], ancre: pris[2] };
    });
    var txt = 'prix moyen ' + nf.format(Math.round(moyen)), lw = txt.length * 8.2, choix = null;
    var decal = [-9, 19, -25, 35, -41, 51, -57, 67];
    for (var e2 = 0; e2 < decal.length && !choix; e2++) {
      for (var x = W - d - lw; x >= 6; x -= 6) {
        var bt = boiteTexte(x, ym + decal[e2], lw, 'start');
        if (libre(bt)) { choix = { x: x, y: ym + decal[e2], b: bt }; break; }
      }
    }
    if (!choix) choix = { x: 6, y: H - b + 40, b: boiteTexte(6, H - b + 40, lw, 'start') };
    prises.push(choix.b);
    svg.appendChild(el('rect', { x: choix.b[0], y: choix.b[1], width: choix.b[2] - choix.b[0], height: choix.b[3] - choix.b[1], rx: 4, fill: '#fffdf7', 'fill-opacity': 0.92, class: 'fond-etiq', 'data-etiquette': 'fond' }));
    svg.appendChild(el('text', { x: choix.x, y: choix.y, 'text-anchor': 'start', class: 'tx-or', 'data-etiquette': 'texte' }, txt));
    prix.forEach(function (p, i) {
      svg.appendChild(el('circle', { cx: pts[i][0], cy: pts[i][1], r: 6, class: 'point' }));
      var ep = etiquettesPoints[i];
      svg.appendChild(el('text', { x: ep.x, y: ep.y, 'text-anchor': ep.ancre, class: 'tx' }, ep.t));
      svg.appendChild(el('text', { x: pts[i][0], y: H - b + 22, 'text-anchor': 'middle', class: 'tx-doux' }, 'Mois ' + (i + 1)));
      if (i > 0) { var ev = Math.round((prix[i] / prix[i - 1] - 1) * 100); svg.appendChild(el('text', { x: pts[i][0], y: H - b + 40, 'text-anchor': 'middle', class: ev < 0 ? 'tx-baisse' : ev > 0 ? 'tx-hausse' : 'tx-doux' }, (ev > 0 ? '+' : ev < 0 ? '−' : '') + Math.abs(ev) + '\u00a0%')); }
    });
  }
  function lissage(racine) {
    var svg = racine.querySelector('svg');
    brancher(racine, function () {
      var m = entree(racine, 'montant');
      var choisi = racine.querySelector('input[name="scenario"]:checked');
      var prix = SCENARIOS[choisi ? choisi.value : 'baisse_hausse'];
      sortie(racine, 'v-montant', fcfa(m));
      var tit = 0, depense = 0;
      prix.forEach(function (p) { var t = Math.floor(m / p); tit += t; depense += t * p; });
      var moyen = tit > 0 ? depense / tit : prix[0];
      var coup = Math.floor((3 * m) / prix[0]);
      var titres = function (n) { return n + (n > 1 ? ' titres' : ' titre'); };
      sortie(racine, 'petit', titres(tit));
      sortie(racine, 'moyen', tit > 0 ? fcfa(moyen) : 'aucun titre');
      sortie(racine, 'coup', titres(coup));
      sortie(racine, 'phrase', 'Avec ' + fcfa(m) + ' par mois pendant trois mois, achetés au prix du mois, tu obtiens ' + titres(tit) + '. En investissant ' + fcfa(3 * m) + ' d’un coup au mois 1, tu en obtiens ' + coup + '. Seuls des titres entiers s’achètent. ' + (3 * m - depense || 3 * m - coup * prix[0] ? 'Il te reste ' + fcfa(3 * m - depense) + ' dans le premier cas, ' + fcfa(3 * m - coup * prix[0]) + ' dans le second.' : 'Ici, il ne reste rien.'));
      courbe(svg, prix, moyen);
    });
  }

  function frais(racine) {
    brancher(racine, function () {
      borner(racine, 'frais', entree(racine, 'montant') * reglee(racine));
      var montant = entree(racine, 'montant'), f = entree(racine, 'frais');
      sortie(racine, 'v-montant', fcfa(montant));
      sortie(racine, 'v-frais', fcfa(f));
      var pc = montant > 0 ? (f / montant) * 100 : 0;
      sortie(racine, 'un', part(pc) + ' du montant');
      sortie(racine, 'trois', part(pc) + ' (' + fcfa(3 * f) + ' en tout)');
      sortie(racine, 'phrase', 'Si ta SGI prend ' + fcfa(f) + ' par ordre, un achat de ' + fcfa(montant) + ' te coûte ' + part(pc) + ' en frais. Trois achats de ce montant te coûteraient trois fois ces frais.');
    });
  }

  function chaqueMois(racine) {
    var cfg; try { cfg = JSON.parse(racine.getAttribute('data-config')); } catch (e) { return; }
    var pc1 = function (x) { return nf1.format(x * 100) + '\u00a0%'; };
    var rep = function (t, v) { return String(t).replace(/\{([a-z_]+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); };
    var zone = racine.querySelector('[data-out="resultats"]');
    brancher(racine, function () {
      borner(racine, 'lignes', Math.floor(entree(racine, 'montant') / reglee(racine)));
      var montant = entree(racine, 'montant'), n = Math.max(1, Math.round(entree(racine, 'lignes'))), ordre = montant / n, v = {}, html = '';
      sortie(racine, 'v-montant', fcfa(montant));
      sortie(racine, 'v-lignes', String(n));
      cfg.baremes.forEach(function (b) {
        var parOrdre = Math.max(b.courtage * ordre, b.minimum) + ordre * cfg.bourse, mois = parOrdre * n, part = montant > 0 ? mois / montant : 0;
        v['part_' + b.id] = pc1(part); v['minimum_' + b.id] = fcfa(b.minimum);
        html += '<div><span>' + b.libelle + rep(cfg.texte.ajout || '', { bourse: pc1(cfg.bourse) }) + '</span><b>' + rep(cfg.texte.mois, { frais: fcfa(mois), part: pc1(part) }) + '</b></div>';
      });
      zone.innerHTML = html;
      v.montant = fcfa(montant); v.ordre = fcfa(ordre);
      v.lignes = n === 1 ? cfg.texte.lignes_une : rep(cfg.texte.lignes_plusieurs, { n: n });
      sortie(racine, 'phrase', rep(cfg.texte.phrase, v));
    });
  }

  function taille(racine) {
    brancher(racine, function () {
      var cours = entree(racine, 'cours'), titres = entree(racine, 'titres'), capi = cours * titres;
      var lis = function (n) { return n >= 1e9 ? nf1.format(n / 1e9) + ' milliards de FCFA' : nf.format(Math.round(n / 1e6)) + ' millions de FCFA'; };
      sortie(racine, 'v-cours', fcfa(cours));
      sortie(racine, 'v-titres', titres >= 1e6 ? nf1.format(titres / 1e6) + ' millions' : nf.format(titres));
      sortie(racine, 'capi', lis(capi));
      sortie(racine, 'phrase', 'Si une action cote ' + fcfa(cours) + ' et que la société compte ' + nf.format(titres) + ' actions, le marché valorise toute la société à ' + lis(capi) + '.');
    });
  }

  function formats() {
    var barre = document.querySelector('[data-formats]');
    if (!barre) return;
    var boutons = barre.querySelectorAll('button');
    var montrer = function (quoi) {
      for (var i = 0; i < boutons.length; i++) boutons[i].setAttribute('aria-pressed', boutons[i].getAttribute('data-format') === quoi ? 'true' : 'false');
      var p = document.querySelectorAll('[data-panneau]');
      for (var j = 0; j < p.length; j++) p[j].hidden = p[j].getAttribute('data-panneau') !== quoi;
    };
    for (var i = 0; i < boutons.length; i++) boutons[i].addEventListener('click', function () { montrer(this.getAttribute('data-format')); });
    montrer('lire');
    barre.hidden = false;
  }

  function video() {
    var lier = function (zone) {
      var b = zone.querySelector('[data-video-lancer]');
      if (!b) return;
      b.addEventListener('click', function () {
        var id = zone.getAttribute('data-video');
        if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
        var f = document.createElement('iframe');
        var u = 'https://www.youtube-nocookie.com/embed/' + id + '?enablejsapi=1&autoplay=1&mute=0&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3';
        if (window.UnSeulLecteur && window.UnSeulLecteur.recharger) f.setAttribute('data-usl-src', u); else f.src = u;
        f.title = 'Vidéo : ' + (zone.getAttribute('data-titre') || '');
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.setAttribute('allowfullscreen', '');
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        var avant = zone.innerHTML;
        zone.innerHTML = '';
        zone.appendChild(f);
        if (window.UnSeulLecteur) window.UnSeulLecteur.ouvrir(zone, function () { zone.innerHTML = avant; lier(zone); });
      });
    };
    var zones = document.querySelectorAll('[data-video]');
    for (var z = 0; z < zones.length; z++) lier(zones[z]);
  }

  function podcast() {
    var zone = document.querySelector('[data-podcast]');
    var a = zone && zone.querySelector('audio');
    if (!a) return;
    a.removeAttribute('controls');
    var t = function (s) { s = isFinite(s) ? Math.max(0, Math.floor(s)) : 0; return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
    var ctrl = document.createElement('div');
    ctrl.className = 'pc-ctrl';
    ctrl.innerHTML = '<button type="button" class="pc-retour" aria-label="Reculer de 15 secondes">−15 s</button><button type="button" class="pc-jouer" aria-label="Lecture">▶</button><button type="button" class="pc-avance" aria-label="Avancer de 30 secondes">+30 s</button><div class="pc-barre"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Position dans l’épisode"><div class="pc-temps"><span class="pc-ecoule">0:00</span><span class="pc-total">0:00</span></div></div><button type="button" class="pc-vitesse" aria-label="Vitesse de lecture">Vitesse 1×</button>';
    zone.appendChild(ctrl);
    var jouer = ctrl.querySelector('.pc-jouer'), retour = ctrl.querySelector('.pc-retour'), vit = ctrl.querySelector('.pc-vitesse'), avance = ctrl.querySelector('.pc-avance'), barre = ctrl.querySelector('input'), ec = ctrl.querySelector('.pc-ecoule'), tot = ctrl.querySelector('.pc-total');
    var mini = document.createElement('div');
    mini.className = 'pc-mini'; mini.hidden = true;
    mini.innerHTML = '<span></span><button type="button" aria-label="Pause">❚❚</button>';
    mini.querySelector('span').textContent = zone.getAttribute('data-titre') || 'Épisode audio';
    document.body.appendChild(mini);
    var minib = mini.querySelector('button'), glisse = false, visible = true;
    var vitesses = [1, 1.25, 1.5], vi = 0;
    var maj = function () {
      var d = a.duration;
      ec.textContent = t(a.currentTime); tot.textContent = t(d);
      if (!glisse && isFinite(d) && d > 0) barre.value = Math.round(a.currentTime / d * 1000);
      barre.setAttribute('aria-valuetext', t(a.currentTime) + ' sur ' + t(d));
      var joue = !a.paused;
      jouer.textContent = joue ? '❚❚' : '▶'; jouer.setAttribute('aria-label', joue ? 'Pause' : 'Lecture');
      minib.textContent = joue ? '❚❚' : '▶'; minib.setAttribute('aria-label', joue ? 'Pause' : 'Lecture');
      mini.hidden = !(joue && !visible);
    };
    var bascule = function () { if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); } else a.pause(); };
    jouer.addEventListener('click', bascule); minib.addEventListener('click', bascule);
    retour.addEventListener('click', function () { a.currentTime = Math.max(0, a.currentTime - 15); maj(); });
    avance.addEventListener('click', function () { a.currentTime = Math.min(isFinite(a.duration) ? a.duration : a.currentTime + 30, a.currentTime + 30); maj(); });
    vit.addEventListener('click', function () { vi = (vi + 1) % vitesses.length; a.playbackRate = vitesses[vi]; vit.textContent = 'Vitesse ' + String(vitesses[vi]).replace('.', ',') + '×'; });
    barre.addEventListener('input', function () { glisse = true; if (isFinite(a.duration)) { a.currentTime = a.duration * barre.value / 1000; } maj(); });
    barre.addEventListener('change', function () { glisse = false; });
    ['timeupdate', 'loadedmetadata', 'durationchange', 'play', 'pause', 'ended'].forEach(function (e) { a.addEventListener(e, maj); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting && !zone.closest('[hidden]'); maj(); }).observe(zone);
    maj();
  }

  function chercheMot() {
    var zone = document.querySelector('[data-lex-rech]'), champ = zone && zone.querySelector('input'); if (!champ) return;
    var plat = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
    var mots = [].slice.call(document.querySelectorAll('.lex dt')).map(function (dt) { return { dt: dt, dd: dt.nextElementSibling, t: plat(dt.textContent + ' ' + (dt.getAttribute('data-cherche') || '')), d: plat(dt.nextElementSibling.textContent) }; });
    var lettres = document.querySelector('.lex-lettres'), rien = document.querySelector('[data-lex-rien]');
    var R = window.STONE_RECHERCHE, renvoi = rien.querySelector('[data-renvoi]');
    var alias = JSON.parse(rien.getAttribute('data-alias') || '{}');
    function actualiser(enregistrer) {
      var q = plat(champ.value).split(/\s+/).filter(Boolean).map(function (m) { return m.length > 3 ? m.replace(/[sx]$/, '') : m; });
      var dans = function (x) { return q.every(function (m) { return x.indexOf(m) >= 0; }); };
      var titre = mots.some(function (m) { return dans(m.t); });
      var résultats = mots.filter(function (m) { return dans(titre ? m.t : m.d); });
      if (!résultats.length && q.length && R) résultats = mots.filter(function (m) { return R.corrige(m.t, q, alias); });
      if (!résultats.length && q.length && R) résultats = mots.filter(function (m) { return R.corrige(m.d, q, alias); });
      mots.forEach(function (m) { m.dt.hidden = m.dd.hidden = résultats.indexOf(m) < 0; });
      lettres.hidden = q.length > 0; rien.hidden = résultats.length > 0;
      if (renvoi) renvoi.href = '../#q=' + encodeURIComponent(champ.value);
      if (enregistrer) history.replaceState(null, '', location.pathname + location.search + (champ.value ? '#q=' + encodeURIComponent(champ.value) : ''));
    }
    if (location.hash.indexOf('#q=') === 0) champ.value = new URLSearchParams(location.hash.slice(1)).get('q') || '';
    champ.addEventListener('input', function () { actualiser(true); });
    actualiser(false);
    zone.hidden = false;
  }

  function quiz() {
    var q = document.querySelectorAll('[data-quiz]');
    for (var i = 0; i < q.length; i++) (function (bloc) {
      var b = bloc.querySelectorAll('button'), rep = bloc.querySelector('.reponse');
      for (var j = 0; j < b.length; j++) b[j].addEventListener('click', function () {
        for (var k = 0; k < b.length; k++) { b[k].disabled = true; if (b[k].hasAttribute('data-bon')) b[k].className = 'bon'; }
        if (!this.hasAttribute('data-bon')) this.className = 'faux';
        rep.textContent = (this.hasAttribute('data-bon') ? 'Bien vu. ' : 'Pas tout à fait. ') + rep.textContent;
        rep.hidden = false; rep.tabIndex = -1; rep.focus({ preventScroll: true });
      });
      bloc.hidden = false;
    })(q[i]);
  }

  function lexique() {
    var bulle = null;
    var fermer = function () { if (bulle) { bulle.parentNode.removeChild(bulle); bulle = null; } };
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('a.mot') : null;
      if (!a) { if (bulle && !bulle.contains(ev.target)) fermer(); return; }
      ev.preventDefault(); fermer();
      bulle = document.createElement('div'); bulle.className = 'bulle'; bulle.setAttribute('role', 'dialog'); bulle.setAttribute('aria-label', 'Définition');
      var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Fermer'); x.addEventListener('click', fermer);
      var t = document.createElement('b'); t.textContent = a.getAttribute('data-terme');
      var d = document.createElement('span'); d.textContent = a.getAttribute('data-def') + ' ';
      var l = document.createElement('a'); l.href = a.href; l.textContent = 'Tout le lexique';
      bulle.appendChild(x); bulle.appendChild(t); bulle.appendChild(d); bulle.appendChild(l);
      document.body.appendChild(bulle); x.focus();
      var guide = document.querySelector('[data-stone-bulle]'); if (guide) guide.hidden = true;
    });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') fermer(); });
  }

  function progression() {
    var CLE = 'stoneBlogLus', lus = [];
    try { lus = JSON.parse(window.localStorage.getItem(CLE) || '[]'); if (!Array.isArray(lus)) lus = []; } catch (e) { lus = []; }
    var art = document.querySelector('[data-article]'), finArt = document.querySelector('[data-fin]');
    if (art && finArt && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        var s = art.getAttribute('data-article');
        if (lus.indexOf(s) < 0) { lus.push(s); try { window.localStorage.setItem(CLE, JSON.stringify(lus)); } catch (e) {  } }
        io.disconnect();
      });
      io.observe(finArt);
    }
    var pas = document.querySelectorAll('.parcours [data-slug]'), faits = 0;
    for (var i = 0; i < pas.length; i++) if (lus.indexOf(pas[i].getAttribute('data-slug')) >= 0) { pas[i].className += ' lu'; faits++; }
    var barre = document.querySelector('[data-avance]'), texte = document.querySelector('[data-avance-texte]');
    if (barre && pas.length && faits > 0) {
      barre.firstChild.style.width = Math.round((faits / pas.length) * 100) + '%'; barre.hidden = false;
      texte.textContent = faits >= pas.length ? 'Parcours terminé. Bravo, tu as posé les premières pierres.' : faits + ' étape' + (faits > 1 ? 's' : '') + ' sur ' + pas.length + ' déjà lue' + (faits > 1 ? 's' : '') + '.';
      texte.hidden = false;
    }
  }

  var blocs = document.querySelectorAll('[data-calc]');
  for (var i = 0; i < blocs.length; i++) {
    var type = blocs[i].getAttribute('data-calc');
    if (type === 'dividende') dividende(blocs[i]);
    else if (type === 'lissage') lissage(blocs[i]);
    else if (type === 'frais') frais(blocs[i]);
    else if (type === 'taille') taille(blocs[i]);
    else if (type === 'chaque-mois') chaqueMois(blocs[i]);
  }
  function retour() {
    var liens = document.querySelectorAll('[data-retour]');
    for (var i = 0; i < liens.length; i++) liens[i].addEventListener('click', function (e) {
      try {
        var ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.origin === location.origin && /^\/invest(\/|$)/.test(ref.pathname) && window.history.length > 1) { e.preventDefault(); window.history.back(); }
      } catch (x) {  }
    });
  }
  function partage() {
    var zones = document.querySelectorAll('[data-partage-zone]');
    for (var i = 0; i < zones.length; i++) (function (z) {
      var b = z.querySelector('[data-partage]'), c = z.querySelector('[data-copier]'), info = z.querySelector('[data-partage-info]');
      if (!b) return;
      var lien = b.getAttribute('data-lien'), titre = b.getAttribute('data-titre');
      function dire(t) { if (info) { info.textContent = t; setTimeout(function () { info.textContent = ''; }, 4000); } }
      if (navigator.share) {
        b.addEventListener('click', function (e) {
          e.preventDefault();
          navigator.share({ title: titre, text: titre, url: lien }).catch(function (x) { if (x && x.name !== 'AbortError') window.open(b.href, '_blank', 'noopener'); });
        });
      } else if (c) { c.hidden = false; }
      if (c) c.addEventListener('click', function () {
        function ok() { dire('Lien copié.'); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lien).then(ok, function () { dire(lien); });
        else { try { var t = document.createElement('textarea'); t.value = lien; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); ok(); } catch (x) { dire(lien); } }
      });
    })(zones[i]);
  }
  var modules = [formats, video, podcast, quiz, lexique, chercheMot, progression, retour, partage];
  for (var m = 0; m < modules.length; m++) {
    try { modules[m](); } catch (e) {  }
  }
})();
