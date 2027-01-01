(function (w, d) {
  'use strict';
  if (w.StoneNouveautes) return;
  var CLE = 'STONE_NOUVEAUTES_LUES', MAX_LUES = 120;
  var script = d.currentScript;
  var base = script && script.src ? new URL('../', script.src).href : new URL('/', w.location.href).href;
  var etat = { fil: null, reglage: null, boutons: [], panneau: null, ouvert: null, relais: null };
  function relais() { var r = etat.relais; return r && r.actif() ? r : null; }

  function lire() { try { var v = JSON.parse(w.localStorage.getItem(CLE) || '{}'); return Array.isArray(v.lues) ? v.lues.filter(function (x) { return typeof x === 'string'; }) : []; } catch (e) { return []; } }
  function ecrire(l) { try { w.localStorage.setItem(CLE, JSON.stringify({ v: 1, lues: l.slice(-MAX_LUES) })); } catch (e) {  } }
  function ajouter(ids) {
    var l = lire(), n = 0;
    ids.forEach(function (id) { if (typeof id === 'string' && /^[a-z0-9:-]{1,90}$/.test(id) && l.indexOf(id) === -1) { l.push(id); n++; } });
    if (n) { ecrire(l); changer(); }
    return n;
  }
  function nonLues() { if (!etat.fil) return []; var l = lire(); return etat.fil.entrees.filter(function (e) { return l.indexOf(e.id) === -1; }); }

  function noeud(nom, classe, texte) { var e = d.createElement(nom); if (classe) e.className = classe; if (texte != null) e.textContent = texte; return e; }
  var NS = 'http://www.w3.org/2000/svg';
  function svg(chemins, classe) {
    var s = d.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); if (classe) s.setAttribute('class', classe);
    chemins.forEach(function (c) { var p = d.createElementNS(NS, c[0]); for (var k in c[1]) p.setAttribute(k, c[1][k]); s.appendChild(p); });
    return s;
  }
  var CLOCHE = [['path', { d: 'M12 3a5 5 0 0 0-5 5v3.2c0 .9-.3 1.7-.9 2.4L5 15h14l-1.1-1.4a3.7 3.7 0 0 1-.9-2.4V8a5 5 0 0 0-5-5z', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }], ['path', { d: 'M10 18.2a2.1 2.1 0 0 0 4 0', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round' }]];
  var FORMES = {
    pyramide: [['path', { d: 'M12 4 21 19H3z', fill: 'currentColor' }]],
    bloc_ciseau: [['rect', { x: '4', y: '9', width: '11', height: '10', rx: '1.5', fill: 'currentColor' }], ['path', { d: 'M15 4l5 5', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' }]],
    blocs_maillet: [['rect', { x: '3', y: '13', width: '8', height: '7', rx: '1.2', fill: 'currentColor' }], ['rect', { x: '12', y: '13', width: '8', height: '7', rx: '1.2', fill: 'currentColor' }], ['rect', { x: '7.5', y: '5', width: '8', height: '6', rx: '1.2', fill: 'currentColor' }]],
    pierre: [['path', { d: 'M5 17 7 9l5-4 6 3 2 8-4 3H8z', fill: 'currentColor' }]],
    sceau_bronze: [['circle', { cx: '12', cy: '12', r: '8', fill: 'currentColor' }]],
    sceau_argent: [['circle', { cx: '12', cy: '12', r: '8', fill: 'currentColor' }]],
    sceau_or: [['circle', { cx: '12', cy: '12', r: '8', fill: 'currentColor' }]]
  };
  function glyphe(nom) { return svg(FORMES[nom] || FORMES.pierre, 'sn-glyphe sn-' + String(nom).replace(/[^a-z_]/g, '')); }

  function jourCourt(date) { try { return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(new Date(date + 'T12:00:00')); } catch (e) { return date; } }

  function pastille(b, n) {
    var p = b.querySelector('.sn-pastille'), R = etat.reglage ? etat.reglage.cloche : null;
    if (!p) return;
    p.hidden = !n;
    p.setAttribute('data-n', String(n)); p.textContent = '';
    var lib = R ? R.libelleBouton : '';
    b.setAttribute('aria-label', lib + (n && R && R.libelleNouveau ? ' : ' + R.libelleNouveau : ''));
  }
  function changer() {
    var n = nonLues().length, r = relais();
    etat.boutons.forEach(function (b) { pastille(b, r && r.nonLues !== null ? (r.nonLues ? 1 : 0) : n); });
    if (etat.ouvert) dessiner();
    try { w.dispatchEvent(new CustomEvent('stone:nouveautes', { detail: { nonLues: n } })); } catch (e) {  }
  }

  function dessiner() {
    var P = etat.panneau, R = etat.reglage.cloche, lues = lire();
    P.textContent = '';
    var tete = noeud('div', 'sn-tete'); tete.appendChild(noeud('h2', 'sn-titre', R.titre)); P.appendChild(tete);
    var liste = noeud('ul', 'sn-liste');
    if (!etat.fil.entrees.length) liste.appendChild(noeud('li', 'sn-vide', R.vide));
    etat.fil.entrees.forEach(function (e) {
      var nonLue = lues.indexOf(e.id) === -1, li = noeud('li'), a = noeud('a', 'sn-entree' + (nonLue ? ' sn-non-lue' : ''));
      a.href = new URL(e.lien.replace(/^\//, ''), base).href; a.setAttribute('data-id', e.id);
      a.appendChild(glyphe(e.symbole));
      var t = noeud('span', 'sn-texte'); t.appendChild(noeud('small', null, (etat.reglage.types[e.type] || '') + ' · ' + jourCourt(e.date))); t.appendChild(noeud('b', null, e.titre));
      a.appendChild(t);
      a.addEventListener('click', function () { ajouter([e.id]); });
      li.appendChild(a); liste.appendChild(li);
    });
    P.appendChild(liste);
    var pied = noeud('div', 'sn-pied');
    if (nonLues().length) { var tout = noeud('button', 'sn-lien', R.toutLu); tout.type = 'button'; tout.addEventListener('click', function () { ajouter(etat.fil.entrees.map(function (e) { return e.id; })); }); pied.appendChild(tout); }
    var f = noeud('button', 'sn-lien', R.fermer); f.type = 'button'; f.addEventListener('click', fermer); pied.appendChild(f);
    P.appendChild(pied);
  }
  function placer(b) {
    var r = b.getBoundingClientRect(), P = etat.panneau;
    if (w.innerWidth < 600) { P.style.left = '8px'; P.style.right = '8px'; P.style.top = Math.round(r.bottom + 8) + 'px'; P.style.width = 'auto'; return; }
    P.style.width = ''; P.style.left = 'auto'; P.style.right = Math.max(8, Math.round(w.innerWidth - r.right)) + 'px'; P.style.top = Math.round(r.bottom + 8) + 'px';
  }
  function ouvrir(b) {
    if (!etat.fil || !etat.reglage) return;
    if (!etat.panneau) {
      var P = noeud('div', 'sn-panneau'); P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', etat.reglage.cloche.titre); P.hidden = true; d.body.appendChild(P); etat.panneau = P;
      d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && etat.ouvert) fermer(); });
      d.addEventListener('click', function (ev) {
        if (!etat.ouvert) return;
        if (!etat.panneau.contains(ev.target) && !etat.ouvert.contains(ev.target)) fermer(false);
      });
      d.addEventListener('click', function (ev) {
        var a = etat.ouvert && etat.poussee && ev.target.closest && ev.target.closest('a[href]');
        if (a && simple(ev, a)) { ev.preventDefault(); partir(a.href); }
      }, true);
      w.addEventListener('resize', function () { if (etat.ouvert) placer(etat.ouvert); });
    }
    etat.ouvert = b; b.setAttribute('aria-expanded', 'true'); dessiner(); etat.panneau.hidden = false; placer(b);
    try { w.history.pushState({ stoneCloche: 1 }, '', w.location.href); etat.poussee = true; } catch (e) { etat.poussee = false; }
    var premier = etat.panneau.querySelector('a, button'); if (premier) premier.focus();
  }
  var attendPop = null;
  function notre() { try { return !!(w.history.state && w.history.state.stoneCloche); } catch (e) { return false; } }
  function retirerEntree(suite) {
    var la = etat.poussee && notre(); etat.poussee = false;
    if (!la) { if (suite) suite(); return; }
    var fait = false, f = function () { if (fait) return; fait = true; if (attendPop === f) attendPop = null; if (suite) suite(); };
    attendPop = f; try { w.history.back(); } catch (e) { f(); } setTimeout(f, 400);
  }
  function simple(ev, a) { return !ev.defaultPrevented && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && !ev.altKey && ev.button === 0 && !a.target && !a.hasAttribute('download') && /^https?:/.test(a.href); }
  function partir(vers) { var b = etat.ouvert; etat.panneau.hidden = true; b.setAttribute('aria-expanded', 'false'); etat.ouvert = null; retirerEntree(function () { if (typeof w.STONE_EP_ALLER === 'function') w.STONE_EP_ALLER(vers); else w.location.assign(vers); }); }
  w.addEventListener('popstate', function () {
    if (attendPop) { attendPop(); return; }
    if (etat.ouvert) { if (!notre()) { etat.poussee = false; fermer(); } return; }
    if (notre()) w.history.back();
  });
  function fermer(rendreFocus) {
    var b = etat.ouvert; if (!b) return;
    retirerEntree();
    etat.panneau.hidden = true; b.setAttribute('aria-expanded', 'false'); etat.ouvert = null;
    if (rendreFocus !== false) b.focus();
  }

  function monter(b) {
    if (b.getAttribute('data-sn') === '1') return;
    b.setAttribute('data-sn', '1'); b.classList.add('sn-cloche'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.appendChild(svg(CLOCHE, 'sn-icone')); var p = noeud('span', 'sn-pastille'); p.setAttribute('data-badge', ''); p.hidden = true; b.appendChild(p);
    b.addEventListener('click', function () { var r = relais(); if (etat.ouvert === b) fermer(); else if (r) { etat.relaye = b; r.ouvrir(); } else ouvrir(b); });
    etat.boutons.push(b); pastille(b, nonLues().length);
  }
  function monterTous() { Array.prototype.forEach.call(d.querySelectorAll('[data-stone-cloche]'), monter); }

  function depuisParcours() { try { var v = JSON.parse(w.localStorage.getItem('stone_parcours_v1') || '{}'); if (Array.isArray(v.nl)) ajouter(v.nl); } catch (e) {  } }
  function charger() {
    var j = function (f) { return w.fetch(new URL(f, base).href, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(f); return r.json(); }); };
    return Promise.all([j('nouveautes.json'), j('nouveautes-reglage.json')]).then(function (v) {
      if (!v[0] || !Array.isArray(v[0].entrees)) throw new Error('fil');
      etat.fil = v[0]; etat.reglage = v[1]; depuisParcours(); monterTous(); changer();
    }).catch(function () {  });
  }
  w.addEventListener('storage', function (ev) { if (ev.key === CLE) changer(); });
  w.StoneNouveautes = { relayer: function (r) { etat.relais = r || null; changer(); }, visible: function () { return !!etat.fil && !!etat.reglage && etat.boutons.some(function (b) { return b.getClientRects().length > 0; }); }, rendreFocus: function () { if (etat.relaye) etat.relaye.focus(); etat.relaye = null; }, lues: lire, fusionner: function (ids) { return ajouter(ids); }, connues: function (ids) { return etat.fil ? ids.filter(function (id) { return etat.fil.entrees.some(function (e) { return e.id === id; }); }) : []; }, nonLues: function () { return nonLues().map(function (e) { return e.id; }); }, ouvrir: function () { var b = etat.boutons[0]; if (b) ouvrir(b); } };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', charger); else charger();
})(window, document);
