(function (w, d) {
  'use strict';
  var h = d.documentElement;
  var ARIA = {"versClair":"Passer au thème clair","versNuit":"Passer au thème sombre"};
  function libelle(t) { return t === 'clair' ? ARIA.versNuit : ARIA.versClair; }
  function courant() { var t = h.getAttribute('data-theme'); if (t === 'clair' || t === 'nuit') return t; return 'clair'; }
  function syncMeta() { Array.prototype.forEach.call(d.querySelectorAll('meta[name=theme-color]'), function (m) { m.removeAttribute('media'); m.setAttribute('content', getComputedStyle(h).getPropertyValue('--fond').trim() || m.getAttribute('content')); }); }
  function pose(t) {
    h.setAttribute('data-theme', t);
    try { w.localStorage.setItem('STONE_THEME_SITE', t); w.localStorage.setItem('STONE_GUIDE_THEME', t); } catch (e) {  }
    try { w.sessionStorage.setItem('stone_blog_theme', t); } catch (e) {  }
    Array.prototype.forEach.call(d.querySelectorAll('meta[name=theme-color]'), function (m) { m.removeAttribute('media'); m.setAttribute('content', getComputedStyle(h).getPropertyValue('--fond').trim() || m.getAttribute('content')); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-ep-theme]'), function (b) { b.removeAttribute('aria-pressed'); b.setAttribute('aria-label', libelle(t)); });
  }
  function monte() {
    syncMeta();
    Array.prototype.forEach.call(d.querySelectorAll('[data-ep-theme]'), function (b) {
      b.removeAttribute('aria-pressed'); b.setAttribute('aria-label', libelle(courant()));
      b.addEventListener('click', function () { pose(courant() === 'clair' ? 'nuit' : 'clair'); });
    });
  }
  var AVATARS = {"soleil":{"nom":"Soleil","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#f1d9a6\"/>\u003ccircle cx=\"32\" cy=\"32\" r=\"11\" fill=\"#8a6420\"/>\u003cg stroke=\"#8a6420\" stroke-width=\"4\" stroke-linecap=\"round\">\u003cpath d=\"M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M49 15l-4 4M19 45l-4 4\"/>\u003c/g>\u003c/svg>"},"montagne":{"nom":"Montagne","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#cfe0d8\"/>\u003cpath d=\"M8 50 26 20l10 16 6-9 14 23z\" fill=\"#24493d\"/>\u003ccircle cx=\"46\" cy=\"18\" r=\"5\" fill=\"#24493d\"/>\u003c/svg>"},"feuille":{"nom":"Feuille","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#d8e8c4\"/>\u003cpath d=\"M16 48C14 26 28 14 50 14c0 22-12 36-34 34z\" fill=\"#3b5c1f\"/>\u003cpath d=\"M16 48 38 26\" stroke=\"#d8e8c4\" stroke-width=\"3\" stroke-linecap=\"round\"/>\u003c/svg>"},"etoile":{"nom":"Étoile","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#e0d5f0\"/>\u003cpath d=\"M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z\" fill=\"#47307a\"/>\u003c/svg>"},"vague":{"nom":"Vague","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#cfe3f2\"/>\u003cpath d=\"M6 28c8-10 14 10 22 0s14 10 22 0 8 6 8 6v20H6z\" fill=\"#1d4e7a\"/>\u003cpath d=\"M6 18c8-10 14 10 22 0s14 10 22 0\" fill=\"none\" stroke=\"#1d4e7a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003c/svg>"},"flamme":{"nom":"Flamme","svg":"\u003csvg viewBox=\"0 0 64 64\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#f5d3c6\"/>\u003cpath d=\"M32 8c2 12 16 16 16 32a16 16 0 0 1-32 0c0-8 5-11 8-16 1 5 4 7 6 7 2-8-2-14 2-23z\" fill=\"#8a3a1d\"/>\u003c/svg>"}};
  function avatar() {
    var id = ''; try { id = (JSON.parse(w.localStorage.getItem('stone_parcours_v1') || '{}') || {}).av || ''; } catch (e) {  }
    Array.prototype.forEach.call(d.querySelectorAll('[data-ep-avatar]'), function (a) {
      var ic = a.querySelector('.ep-av'); if (!ic) { ic = d.createElement('span'); ic.className = 'ep-av'; var s0 = a.querySelector('svg'); if (s0) { a.insertBefore(ic, s0); ic.appendChild(s0); } else a.insertBefore(ic, a.firstChild); ic.setAttribute('data-icone', ic.innerHTML); }
      var x = AVATARS[id];
      ic.innerHTML = x ? x.svg : ic.getAttribute('data-icone'); ic.className = 'ep-av' + (x ? ' choisi' : '');
    });
  }
  w.STONE_EP_AVATAR = avatar;
  var RETOUR = {"chemin":"/invest/","pas":4,"departs":{"portfolio":"portfolio","market":"market","ajouter":"operation"}};
  var racine = d.currentScript && d.currentScript.src ? new URL('../', d.currentScript.src).pathname : '/';
  function revenir(adresse) {
    var N = w.navigation, u, vers, i, l;
    if (!RETOUR || !N || !N.entries || !N.currentEntry || !N.traverseTo) return false;
    try { u = new URL(adresse, w.location.href); } catch (e) { return false; }
    var chemin = racine + RETOUR.chemin.slice(1); vers = RETOUR.departs[u.searchParams.get('go')];
    if (!vers || u.origin !== w.location.origin || u.pathname !== chemin || w.location.pathname === chemin) return false;
    l = N.entries();
    for (i = N.currentEntry.index - 1; i >= 0 && i >= N.currentEntry.index - RETOUR.pas; i -= 1) {
      if (!l[i].url || new URL(l[i].url).pathname !== chemin) continue;
      try { w.sessionStorage.setItem('STONE_RETOUR_VERS', JSON.stringify({ go: u.searchParams.get('go'), ecran: vers, t: Date.now() })); } catch (e) { return false; }
      N.traverseTo(l[i].key).committed.catch(function () { w.location.assign(u.href); });
      return true;
    }
    return false;
  }
  var OUVERT = {"porte":"/invest/?u=invest&go=market","vers":"/marche/"};
  function ouverte(adresse) {
    if (!OUVERT) return '';
    try { if (w.localStorage.getItem('STONE_PWA_MEMBRE') === '1') return ''; } catch (e) {  }
    var u, p; try { u = new URL(adresse, w.location.href); p = new URL(OUVERT.porte, 'https://x/'); } catch (e) { return ''; }
    return u.origin === w.location.origin && u.pathname === racine + p.pathname.slice(1) && u.searchParams.get('go') === p.searchParams.get('go') ? racine + OUVERT.vers.slice(1) : '';
  }
  w.STONE_EP_ALLER = function (adresse) { var o = ouverte(adresse); if (o) w.location.assign(o); else if (!revenir(adresse)) w.location.assign(adresse); };
  d.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var o = ouverte(a.href); if (o) { ev.preventDefault(); w.location.assign(o); return; }
    if (revenir(a.href)) ev.preventDefault();
  });
  function tout() { monte(); avatar(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', tout); else tout();
})(window, document);
(function (w, d) {
  'use strict';
  var controles = 'button, a[href], input:not([type=hidden]), select, textarea, summary';

  function degager(cible) {
    if (!cible || !cible.matches(controles) || cible.closest('.ep-barre')) return;
    w.requestAnimationFrame(function () {
      var barre = d.querySelector('.ep-barre');
      if (!barre) return;
      var nav = barre.getBoundingClientRect();
      var bouton = cible.getBoundingClientRect();
      if (!nav.height || nav.width < w.innerWidth / 2 || !bouton.height) return;
      if (bouton.top >= w.innerHeight || bouton.bottom <= nav.top) return;
      w.scrollBy({top: Math.ceil(bouton.bottom - nav.top + 12), behavior: 'instant'});
    });
  }

  function repere() {
    var id = w.location.hash.slice(1);
    var cible;
    try { cible = id && d.getElementById(decodeURIComponent(id)); }
    catch (_) { return; }
    if (cible) degager(cible.matches(controles) ? cible : cible.querySelector(controles));
  }

  var appui = 0;
  d.addEventListener('pointerdown', function () { appui = Date.now(); }, true);
  d.addEventListener('focusin', function (e) { if (Date.now() - appui > 700) degager(e.target); });
  w.addEventListener('hashchange', repere);
  w.addEventListener('pageshow', function () {
    var actif = d.activeElement;
    if (actif && actif.matches(controles) && !actif.closest('.ep-barre')) degager(actif);
    else repere();
  });
})(window, document);
