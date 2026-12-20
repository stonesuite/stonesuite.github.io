(function () {
  if (window.UnSeulLecteur) return;
  var ORIGINE_YT = /^https:\/\/www\.youtube(-nocookie)?\.com$/;
  var ouverts = [];
  var api = {
    ouvrir: function (zone, replier) {
      api.replier(zone);
      ouverts = ouverts.filter(function (o) { return o.zone !== zone; });
      ouverts.push({ zone: zone, replier: replier });
    },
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
    var etat = d.event === 'onStateChange' ? d.info : (d.event === 'infoDelivery' && d.info ? d.info.playerState : undefined);
    if (etat !== 1) return;
    var src = null, fr = api.iframes();
    for (var i = 0; i < fr.length; i++) if (fr[i].contentWindow === e.source) src = fr[i];
    api.pauser(src);
  });
  window.UnSeulLecteur = api;
})();
