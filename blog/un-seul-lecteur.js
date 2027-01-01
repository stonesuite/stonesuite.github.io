(function () {
  if (window.UnSeulLecteur) return;
  var ORIGINE_YT = /^https:\/\/www\.youtube(-nocookie)?\.com$/;
  var ouverts = [];
  var R = (function () { try { return {"delaiSecondes":6,"textes":{"charge":"La vidéo se charge…","repli":"La vidéo met du temps à charger","reessayer":"Réessayer","lien":"Ouvrir sur YouTube","fermer":"Fermer la vidéo","fermerCourt":"Fermer"},"adresseYouTube":"https://www.youtube.com/shorts/{id}","vignette":"https://i.ytimg.com/vi/{id}/hqdefault.jpg","preconnexion":{"origines":["https://www.youtube-nocookie.com","https://i.ytimg.com","https://www.youtube.com","https://www.google.com"],"margePx":300},"ordinateur":{"seuilPx":1000,"hauteurMaxPx":680,"hauteurMinPx":420,"margeHautPx":110,"ecartPx":28,"texteMinPx":260},"suite":{"margeHautPx":8}}; } catch (e) { return null; } })() || { delaiSecondes: 6, textes: { charge: '', repli: '', reessayer: 'Réessayer', lien: 'YouTube', fermer: 'Fermer la vidéo' }, adresseYouTube: 'https://www.youtube.com/shorts/{id}', vignette: '', preconnexion: { origines: [], margePx: 300 }, ordinateur: { seuilPx: 1000, hauteurMaxPx: 680, margeHautPx: 110, hauteurMinPx: 420, ecartPx: 28, texteMinPx: 260 } };
  var idDe = function (u) { var m = /\/embed\/([A-Za-z0-9_-]{6,20})/.exec(u || ''); return m ? m[1] : ''; };
  var srcDe = function (f) { return f.getAttribute('src') || f.getAttribute('data-usl-src') || ''; };
  try { var O0 = R.ordinateur; document.documentElement.style.setProperty('--usl-hauteur', 'max(' + O0.hauteurMinPx + 'px,min(' + O0.hauteurMaxPx + 'px,calc(100vh - ' + O0.margeHautPx + 'px)))'); } catch (e) {  }
  var styleMis = false;
  var poserStyle = function () {
    if (styleMis) return; styleMis = true;
    var O = R.ordinateur, H = 'max(' + O.hauteurMinPx + 'px,min(' + O.hauteurMaxPx + 'px,calc(100vh - ' + O.margeHautPx + 'px)))';
    var st = document.createElement('style');
    st.textContent = '.usl-attente{position:absolute;inset:0;z-index:2;pointer-events:none;display:grid;place-items:center;align-content:center;gap:12px;background:#000 center/cover no-repeat;color:#fff;font-size:var(--t2,15px);text-align:center;padding:16px}'
      + '.usl-attente::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5)}.usl-attente>*{position:relative;margin:0}.usl-zone .usl-attente p{margin:0;color:#fff}'
      + '.usl-attente[hidden]{display:none}.usl-roue{width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.35);border-top-color:#fff}'
      + '@media (prefers-reduced-motion:no-preference){.usl-roue{animation:usl-tour .9s linear infinite}}@keyframes usl-tour{to{transform:rotate(360deg)}}'
      + '.usl-repli{position:absolute;left:0;right:0;bottom:0;z-index:3;margin:0;padding:12px 14px 14px;background:rgba(0,0,0,.86);color:#fff;font-size:var(--t2,15px);text-align:center}'
      + '.usl-repli p{margin:0 0 8px}.usl-repli span{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}'
      + '.usl-repli a,.usl-repli button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #fff;background:transparent;color:#fff;font:inherit;font-weight:800;text-decoration:none;cursor:pointer}'
      + '.usl-repli a{background:#fff;color:#000}.usl-repli a:focus-visible,.usl-repli button:focus-visible{outline:2px solid #fff;outline-offset:2px}'
      + '.usl-zone>iframe{display:block;position:relative;z-index:1}'
      + '.usl-avec-fermer{margin-top:60px!important;overflow:visible!important}.usl-avec-fermer>iframe{border-radius:inherit}.usl-fermer{position:absolute;bottom:100%;right:0;margin-bottom:8px;z-index:4;min-height:44px;min-width:44px;padding:0 14px;border-radius:999px;border:1px solid #fff;background:rgba(0,0,0,.78);color:#fff;font:inherit;font-size:var(--t2,15px);font-weight:800;cursor:pointer}.usl-fermer:focus-visible{outline:3px solid #fff;outline-offset:2px}'
      + '.usl-conteneur{container-type:inline-size}'
      + '@media (min-width:' + O.seuilPx + 'px){@container (min-width:' + Math.ceil(O.hauteurMinPx * 9 / 16 + O.ecartPx + O.texteMinPx) + 'px){[data-usl-carte].usl-deux{display:grid;grid-template-columns:minmax(0,calc(' + H + ' * 9 / 16)) minmax(' + O.texteMinPx + 'px,1fr);grid-template-rows:repeat(12,auto) 1fr;column-gap:' + O.ecartPx + 'px;align-items:start}'
      + '[data-usl-carte].usl-deux>*{grid-column:2}[data-usl-carte].usl-deux>.usl-zone{grid-column:1;grid-row:1/-1;width:100%;height:auto;max-width:none;aspect-ratio:9/16;margin:0}}}';
    document.head.appendChild(st);
  };
  var chaud = false;
  var prechauffer = function () {
    if (chaud) return; chaud = true;
    (R.preconnexion.origines || []).forEach(function (o) { var l = document.createElement('link'); l.rel = 'preconnect'; l.href = o; l.crossOrigin = 'anonymous'; document.head.appendChild(l); });
  };
  var guetter = function () {
    var geste = function (e) { if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; var t = e.target && e.target.closest ? e.target.closest('[data-video],[data-video-lancer]') : null; if (t) prechauffer(); };
    document.addEventListener('pointerdown', geste, true); document.addEventListener('keydown', geste, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guetter); else guetter();

  var veilles = [];
  var minuter = function (v) {
    clearTimeout(v.minuteur);
    v.minuteur = setTimeout(function () {
      if (v.pret || !v.f.isConnected || v.repli) return;
      var r = document.createElement('div'); r.className = 'usl-repli'; r.setAttribute('role', 'status');
      var p = document.createElement('p'); p.textContent = R.textes.repli; r.appendChild(p);
      var boutons = document.createElement('span');
      var re = document.createElement('button'); re.type = 'button'; re.textContent = R.textes.reessayer;
      re.addEventListener('click', function () { r.remove(); v.repli = null; v.essais++; var u = srcDe(v.f).replace(/&usl=\d+/, ''); v.f.src = u + '&usl=' + v.essais; minuter(v); });
      var a = document.createElement('a'); a.href = R.adresseYouTube.replace('{id}', idDe(srcDe(v.f)) || v.id); a.target = '_blank'; a.rel = 'noopener'; a.textContent = R.textes.lien;
      boutons.appendChild(re); boutons.appendChild(a); r.appendChild(boutons);
      v.zone.appendChild(r); v.repli = r;
    }, Math.max(1, +R.delaiSecondes || 6) * 1000);
  };
  var lancer = function (v) {
    var u = v.f.getAttribute('data-usl-src');
    if (u && !v.f.getAttribute('src')) { v.f.src = u; v.f.removeAttribute('data-usl-src'); }
    minuter(v);
  };
  var veiller = function (zone) {
    var f = zone && zone.querySelector('iframe[src*="youtube"],iframe[data-usl-src]'); if (!f || f.__uslVeille) return;
    var id = idDe(srcDe(f)); if (!id) return;
    poserStyle(); f.__uslVeille = true;
    if (getComputedStyle(zone).position === 'static') zone.style.position = 'relative';
    zone.classList.add('usl-zone');
    var carte = zone.closest && zone.closest('[data-usl-carte]'); if (carte) { carte.classList.add('usl-deux'); if (carte.parentElement) carte.parentElement.classList.add('usl-conteneur'); }
    var att = document.createElement('div'); att.className = 'usl-attente'; att.setAttribute('aria-hidden', 'true');
    if (R.vignette) att.style.backgroundImage = 'url("' + R.vignette.replace('{id}', id) + '")';
    var roue = document.createElement('span'); roue.className = 'usl-roue'; att.appendChild(roue);
    var p = document.createElement('p'); p.textContent = R.textes.charge; att.appendChild(p);
    zone.insertBefore(att, f);
    var v = { f: f, zone: zone, carte: carte, id: id, att: att, repli: null, pret: false, essais: 0 };
    veilles = veilles.filter(function (x) { if (!x.f.isConnected) { clearTimeout(x.minuteur); if (x.io) x.io.disconnect(); if (x.carte) x.carte.classList.remove('usl-deux'); return false; } return true; }); veilles.push(v);
    if (!f.getAttribute('data-usl-src') || !('IntersectionObserver' in window)) { lancer(v); return; }
    v.io = new IntersectionObserver(function (es) { for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) { v.io.disconnect(); lancer(v); return; } }, { threshold: 0.3 });
    v.io.observe(zone);
  };
  var recharger = function (f, url) {
    for (var k = 0; k < veilles.length; k++) if (veilles[k].f === f) {
      var v = veilles[k]; v.pret = false; v.id = idDe(url) || v.id; if (v.repli) { v.repli.remove(); v.repli = null; }
      if (R.vignette) v.att.style.backgroundImage = 'url("' + R.vignette.replace('{id}', v.id) + '")';
      v.att.hidden = false; f.src = url; minuter(v); return;
    }
    f.src = url;
  };
  var sauter = false;
  var visible = function () { for (var i = ouverts.length - 1; i >= 0; i--) if (ouverts[i].zone.isConnected && ouverts[i].zone.querySelector('iframe')) return ouverts[i]; return null; };
  var entree = function () { try { return !!(history.state && history.state.usl); } catch (e) { return false; } };
  var degage = function (zone) { var b = zone.querySelector('.usl-fermer'); if (b) b.remove(); zone.classList.remove('usl-avec-fermer'); };
  var fermer = function (o, parRetour) {
    if (!o) return;
    ouverts = ouverts.filter(function (x) { return x !== o; });
    degage(o.zone);
    try { o.replier(); } catch (e) {}
    window.scrollTo(0, o.y);
    var d = o.de && o.de.isConnected ? o.de : o.zone.querySelector('button'); if (d && d.focus) d.focus({ preventScroll: true });
    if (document.activeElement === document.body && o.zone.isConnected) { var c = (o.zone.closest && o.zone.closest('li,article,section')) || o.zone; if (!c.hasAttribute('tabindex')) c.setAttribute('tabindex', '-1'); c.style.outline = 'none'; c.focus({ preventScroll: true }); }
    if (!parRetour && entree()) { sauter = { y: o.y, cible: document.activeElement }; history.back(); }
  };
  window.addEventListener('popstate', function () {
    if (sauter) {
      var r = sauter; sauter = false;
      window.requestAnimationFrame(function () { window.scrollTo({ top: r.y, behavior: 'instant' }); if (r.cible && r.cible !== document.body && r.cible.isConnected) r.cible.focus({ preventScroll: true }); });
      return;
    }
    if (entree()) return;
    fermer(visible(), true);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(visible()); });
  var armer = function (o) {
    poserStyle();
    if (getComputedStyle(o.zone).position === 'static') o.zone.style.position = 'relative';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'usl-fermer'; b.textContent = '✕ ' + (R.textes.fermerCourt || R.textes.fermer || '');  b.setAttribute('aria-label', R.textes.fermer || '');
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); fermer(o); });
    o.zone.appendChild(b); o.zone.classList.add('usl-avec-fermer');
    try { if (!entree()) history.pushState({ usl: 1 }, ''); } catch (e) {  }
  };
  var api = {
    ouvrir: function (zone, replier, declencheur) {
      api.replier(zone);
      ouverts = ouverts.filter(function (o) { return o.zone !== zone; });
      var o = { zone: zone, replier: replier, y: window.scrollY, de: declencheur || null };
      ouverts.push(o);
      veiller(zone);
      armer(o);
    },
    veiller: veiller,
    recharger: recharger,
    replier: function (sauf) {
      var restes = [];
      for (var i = 0; i < ouverts.length; i++) {
        if (ouverts[i].zone === sauf) { restes.push(ouverts[i]); continue; }
        try { degage(ouverts[i].zone); ouverts[i].replier(); } catch (e) {}
      }
      ouverts = restes;
    },
    _poster: function (f, m) { try { f.contentWindow.postMessage(m, '*'); } catch (e) {} },
    iframes: function () { return document.querySelectorAll('iframe[src*="youtube"]'); },
    reglage: R,
    vitesse: function (v) {
      v = Number(v); if (!(v >= 0.25 && v <= 2)) return api._vitesse;
      api._vitesse = v; api._appliquerVitesse(); return v;
    },
    _vitesse: 0,
    _appliquerVitesse: function () {
      var v = api._vitesse; if (!v) return;
      var med = document.querySelectorAll('audio,video'), i;
      for (i = 0; i < med.length; i++) { try { med[i].playbackRate = v; } catch (e) {} }
      var fr = api.iframes();
      for (i = 0; i < fr.length; i++) api._poster(fr[i], JSON.stringify({ event: 'command', func: 'setPlaybackRate', args: [v] }));
    },
    pauser: function (sauf) {
      var med = document.querySelectorAll('audio,video'), i;
      for (i = 0; i < med.length; i++) if (med[i] !== sauf && !med[i].paused) med[i].pause();
      var fr = api.iframes();
      for (i = 0; i < fr.length; i++) if (fr[i] !== sauf) api._poster(fr[i], JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }));
    }
  };
  document.addEventListener('play', function (e) {
    var c = e.target;
    if (c && (c.tagName === 'AUDIO' || c.tagName === 'VIDEO')) { api.pauser(c); if (api._vitesse) { try { c.playbackRate = api._vitesse; } catch (x) {} } }
  }, true);
  document.addEventListener('load', function (e) {
    var f = e.target;
    if (f && f.tagName === 'IFRAME' && /youtube/.test(f.src || '')) api._poster(f, JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }));
  }, true);
  window.addEventListener('message', function (e) {
    if (!ORIGINE_YT.test(e.origin)) return;
    var d = e.data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } }
    if (!d) return;
    for (var k = 0; k < veilles.length; k++) if (veilles[k].f.contentWindow === e.source && !veilles[k].pret) {
      var v = veilles[k]; v.pret = true; clearTimeout(v.minuteur); v.att.hidden = true; if (v.repli) { v.repli.remove(); v.repli = null; }
    }
    var etat = d.event === 'onStateChange' ? d.info : (d.event === 'infoDelivery' && d.info ? d.info.playerState : undefined);
    if (etat !== 1) return;
    var src = null, fr = api.iframes();
    for (var i = 0; i < fr.length; i++) if (fr[i].contentWindow === e.source) src = fr[i];
    api.pauser(src);
    if (api._vitesse && src) api._poster(src, JSON.stringify({ event: 'command', func: 'setPlaybackRate', args: [api._vitesse] }));
  });
  window.UnSeulLecteur = api;
})();
