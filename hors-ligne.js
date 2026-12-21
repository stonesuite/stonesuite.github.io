(function () {
  var s = document.currentScript;
  if (!s || !('serviceWorker' in navigator)) return;
  try { var fk = s.getAttribute('data-face-cle'), fv = s.getAttribute('data-face'); if (fk && fv) localStorage.setItem(fk, fv); } catch (e) {}
  var sw = new URL(s.getAttribute('data-sw'), location.href).href;
  var portee = new URL(s.getAttribute('data-portee'), location.href).pathname;
  var garder = function (reg) {
    var cible = reg.active || reg.waiting || reg.installing;
    if (!cible) return;
    var urls = [location.href.split('#')[0]];
    try { performance.getEntriesByType('resource').forEach(function (r) { urls.push(r.name); }); } catch (e) {}
    cible.postMessage({ type: 'GARDER', urls: urls });
  };
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(sw, { scope: portee, updateViaCache: 'none' }).then(function () { return navigator.serviceWorker.ready; }).then(garder).catch(function () {});
  });
})();
