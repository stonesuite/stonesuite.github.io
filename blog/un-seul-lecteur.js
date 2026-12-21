(function () {
  if (window.UnSeulLecteur) return;
  var ORIGINE_YT = /^https:\/\/www\.youtube(-nocookie)?\.com$/;
  var ouverts = [];
  var R = (function () { try { return {"delaiSecondes":8,"textes":{"charge":"La vidéo se charge…","repli":"La vidéo ne démarre pas ?","lien":"Ouvrir sur YouTube"},"adresseYouTube":"https://www.youtube.com/watch?v={id}","vignette":"https://i.ytimg.com/vi/{id}/hqdefault.jpg"}; } catch (e) { return null; } })() || { delaiSecondes: 8, textes: { charge: '', repli: '', lien: 'YouTube' }, adresseYouTube: 'https://www.youtube.com/watch?v={id}', vignette: '' };
  var idDe = function (f) { var m = /\/embed\/([A-Za-z0-9_-]{6,20})/.exec(f.src || ''); return m ? m[1] : ''; };
  var styleMis = false;
  var poserStyle = function () {
    if (styleMis) return; styleMis = true;
    var st = document.createElement('style');
    st.textContent = '.usl-attente{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:10px;background:#000 center/cover no-repeat;color:#fff;font-size:var(--t2,15px);text-align:center;padding:16px}'
      + '.usl-attente::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.55)}.usl-attente>*{position:relative}'
      + '.usl-attente[hidden]{display:none}.usl-repli{position:absolute;left:0;right:0;bottom:0;z-index:2;margin:0;padding:12px 14px;background:rgba(0,0,0,.82);color:#fff;font-size:var(--t2,15px);text-align:center}'
      + '.usl-repli a{display:inline-flex;align-items:center;min-height:44px;margin-left:6px;color:#fff;font-weight:800;text-decoration:underline}.usl-repli a:focus-visible{outline:2px solid #fff;outline-offset:2px}'
      + '.usl-zone>iframe{position:relative;z-index:1}';
    document.head.appendChild(st);
  };
  var veilles = [];
  var veiller = function (zone) {
    var f = zone && zone.querySelector('iframe[src*="youtube"]'); if (!f || f.__uslVeille) return;
    var id = idDe(f); if (!id) return;
    poserStyle(); f.__uslVeille = true;
    if (getComputedStyle(zone).position === 'static') zone.style.position = 'relative';
    zone.classList.add('usl-zone');
    var att = document.createElement('div'); att.className = 'usl-attente'; att.setAttribute('aria-hidden', 'true');
    if (R.vignette) att.style.backgroundImage = 'url("' + R.vignette.replace('{id}', id) + '")';
    var p = document.createElement('p'); p.textContent = R.textes.charge; att.appendChild(p);
    zone.insertBefore(att, f);
    var v = { f: f, att: att, repli: null, pret: false };
    v.minuteur = setTimeout(function () {
      if (v.pret || !f.isConnected) return;
      var r = document.createElement('p'); r.className = 'usl-repli'; r.setAttribute('role', 'status');
      r.appendChild(document.createTextNode(R.textes.repli + ' '));
      var a = document.createElement('a'); a.href = R.adresseYouTube.replace('{id}', idDe(f) || id); a.target = '_blank'; a.rel = 'noopener'; a.textContent = R.textes.lien; r.appendChild(a);
      zone.appendChild(r); v.repli = r;
    }, Math.max(1, +R.delaiSecondes || 8) * 1000);
    veilles = veilles.filter(function (x) { return x.f.isConnected; }); veilles.push(v);
  };
  var api = {
    ouvrir: function (zone, replier) {
      api.replier(zone);
      ouverts = ouverts.filter(function (o) { return o.zone !== zone; });
      ouverts.push({ zone: zone, replier: replier });
      veiller(zone);
    },
    veiller: veiller,
    replier: function (sauf) {
      var restes = [];
      for (var i = 0; i < ouverts.length; i++) {
        if (ouverts[i].zone === sauf) { restes.push(ouverts[i]); continue; }
        try { ouverts[i].replier(); } catch (e) {}
      }
      ouverts = restes;
    },
    _poster: function (f, m) { try { f.contentWindow.postMessage(m, '*'); } catch (e) {} },
    iframes: function () { return document.querySelectorAll('iframe[src*="youtube"]'); },
    pauser: function (sauf) {
      var med = document.querySelectorAll('audio,video'), i;
      for (i = 0; i < med.length; i++) if (med[i] !== sauf && !med[i].paused) med[i].pause();
      var fr = api.iframes();
      for (i = 0; i < fr.length; i++) if (fr[i] !== sauf) api._poster(fr[i], JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }));
    }
  };
  document.addEventListener('play', function (e) {
    var c = e.target;
    if (c && (c.tagName === 'AUDIO' || c.tagName === 'VIDEO')) api.pauser(c);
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
  });
  window.UnSeulLecteur = api;
})();
