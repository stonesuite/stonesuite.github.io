(function (w, d) {
  'use strict';
  var R = {"max":40,"textes":{"garder":"Garder pour plus tard","garde":"Gardé pour plus tard","titre":"Mes favoris","aide":"Ce que tu as gardé pour plus tard, à retrouver d'un geste.","vide":"Rien de gardé pour l'instant. Touche « Garder pour plus tard » sur un module ou une vidéo : tu le retrouveras ici.","retirer":"Retirer","module":"Parcours","video":"Vidéo","plein":"Tu as gardé {n} contenus : le plus ancien laisse sa place."},"icone":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 8l8-5 8 5v9l-8 5-8-5z\"/><path d=\"M4 8l8 5 8-5M12 13v9\"/></svg>"};
  var CLE = 'stone_parcours_v1', FORME = /^[mb]:[a-z0-9-]{1,60}$/, ORIGINE = Date.UTC(2026, 0, 1);
  var maintenant = function () { return Math.max(1, Math.round((Date.now() - ORIGINE) / 60000)); };
  function lire() { try { var v = JSON.parse(w.localStorage.getItem(CLE) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function ecrire(v) { try { w.localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) {  } }
  function propres(f) {
    var l = [];
    if (f && typeof f === 'object' && !Array.isArray(f)) for (var k in f) { var t = f[k]; if (FORME.test(k) && typeof t === 'number' && t % 1 === 0 && t !== 0) l.push([k, t]); }
    l.sort(function (a, b) { return (a[1] > 0) !== (b[1] > 0) ? (a[1] > 0 ? -1 : 1) : Math.abs(b[1]) - Math.abs(a[1]); });
    var o = {}; l.slice(0, R.max).forEach(function (e) { o[e[0]] = e[1]; }); return o;
  }
  function garde(cle) { var f = propres(lire().fav); return f[cle] > 0; }
  function gardes() { var f = propres(lire().fav); return Object.keys(f).filter(function (k) { return f[k] > 0; }).sort(function (a, b) { return f[b] - f[a]; }); }
  var annonce = null;
  function dire(t) {
    if (!annonce) { annonce = d.createElement('p'); annonce.className = 'st-garder-annonce'; annonce.setAttribute('role', 'status'); d.body.appendChild(annonce); }
    annonce.textContent = t; annonce.classList.add('vu'); clearTimeout(dire.t); dire.t = setTimeout(function () { annonce.classList.remove('vu'); }, 3500);
  }
  function poser(cle, oui) {
    if (!FORME.test(cle)) return false;
    var s = lire(), f = propres(s.fav), avant = gardes().length, t = maintenant();
    for (var k0 in f) if (Math.abs(f[k0]) >= t) t = Math.abs(f[k0]) + 1;
    f[cle] = oui ? t : -t;
    s.fav = propres(f); ecrire(s);
    if (oui && avant >= R.max) dire(R.textes.plein.replace('{n}', R.max));
    montrer();
    return true;
  }
  function etatBouton(b) {
    var oui = garde(b.getAttribute('data-garder')), mot = oui ? R.textes.garde : R.textes.garder, sp = b.querySelector('span');
    b.setAttribute('aria-pressed', oui ? 'true' : 'false');
    if (sp) sp.textContent = mot;
    var t = b.getAttribute('data-titre'); if (t) b.setAttribute('aria-label', mot + ' : ' + t);
  }
  var tableCourante = null, zoneCourante = null;
  function montrer() {
    Array.prototype.forEach.call(d.querySelectorAll('[data-garder]'), etatBouton);
    if (zoneCourante) remplir(zoneCourante, tableCourante);
  }
  var stylePose = false;
  function style() {
    if (stylePose) return; stylePose = true;
    var st = d.createElement('style');
    st.textContent = '.st-garder{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin:6px 0 0 8px;padding:0 16px 0 12px;border-radius:999px;border:1px solid var(--ligne,var(--doux));background:transparent;color:var(--doux);font-family:inherit;font-size:var(--t2);font-weight:600;cursor:pointer;vertical-align:top}'
      + '.st-garder svg{width:20px;height:20px;flex:none}'
      + '.partage-zone .st-garder{margin:0}'
      + '.st-garder[aria-pressed="true"]{border-color:var(--or);color:var(--or);font-weight:800}'
      + '.st-garder[aria-pressed="true"] svg path:first-child{fill:currentColor;fill-opacity:.45}'
      + '.st-garder:focus-visible{outline:3px solid var(--or);outline-offset:3px}'
      + '.st-garder-annonce{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);max-width:min(92vw,420px);margin:0;padding:12px 18px;border-radius:14px;background:var(--carte);color:var(--encre);border:1px solid var(--or);box-shadow:0 6px 24px rgba(0,0,0,.25);font-size:var(--t1);font-weight:600;opacity:0;pointer-events:none;z-index:60}'
      + '.st-garder-annonce.vu{opacity:1}'
      + '.st-favoris{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}'
      + '.st-favoris li{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:10px 0;border-top:1px solid color-mix(in srgb,var(--doux) 30%,transparent)}'
      + '.st-favoris li:first-child{border-top:0}'
      + '.st-favoris a{display:flex;flex-direction:column;gap:2px;min-height:44px;justify-content:center;color:var(--encre);text-decoration:none;font-weight:800}'
      + '.st-favoris a small{color:var(--doux);font-weight:600;font-size:var(--t1)}'
      + '.st-favoris button{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--doux);background:transparent;color:var(--doux);font-family:inherit;font-size:var(--t1);font-weight:600;cursor:pointer;flex:none}';
    d.head.appendChild(st);
  }
  function brancher() {
    style();
    Array.prototype.forEach.call(d.querySelectorAll('[data-garder]'), function (b) {
      if (b.__stGarder) return; b.__stGarder = true;
      etatBouton(b); b.hidden = false;
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); poser(b.getAttribute('data-garder'), !garde(b.getAttribute('data-garder'))); });
    });
  }
  function remplir(zone, table) {
    if (!zone) return;
    style(); zoneCourante = zone; tableCourante = table || {};
    var liste = gardes().filter(function (k) { return tableCourante[k]; });
    while (zone.firstChild) zone.removeChild(zone.firstChild);
    if (!liste.length) { var p = d.createElement('p'); p.className = 'fo-note'; p.textContent = R.textes.vide; zone.appendChild(p); return; }
    var ul = d.createElement('ul'); ul.className = 'st-favoris';
    liste.forEach(function (k) {
      var e = tableCourante[k], li = d.createElement('li'), a = d.createElement('a'), b = d.createElement('b'), s = d.createElement('small'), r = d.createElement('button');
      a.href = e.u; a.setAttribute('data-favori', k); b.textContent = e.t; s.textContent = e.k || (k.charAt(0) === 'm' ? R.textes.module : R.textes.video);
      a.appendChild(s); a.appendChild(b);
      r.type = 'button'; r.textContent = R.textes.retirer; r.setAttribute('aria-label', R.textes.retirer + ' : ' + e.t);
      r.addEventListener('click', function () { poser(k, false); var suite = zone.querySelector('a'); if (suite) suite.focus(); });
      li.appendChild(a); li.appendChild(r); ul.appendChild(li);
    });
    zone.appendChild(ul);
  }
  w.addEventListener('storage', function (e) { if (e.key === CLE) montrer(); });
  w.addEventListener('pageshow', function (e) { if (e.persisted) montrer(); });
  w.StoneFavoris = { garde: garde, gardes: gardes, poser: poser, brancher: brancher, remplir: remplir, montrer: montrer, propres: propres, reglage: R };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', brancher); else brancher();
})(window, document);
