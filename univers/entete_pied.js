(function (w, d) {
  'use strict';
  var h = d.documentElement;
  function courant() { var t = h.getAttribute('data-theme'); if (t === 'clair' || t === 'nuit') return t; return 'nuit'; }
  function pose(t) {
    h.setAttribute('data-theme', t);
    try { w.localStorage.setItem('STONE_THEME_SITE', t); w.localStorage.setItem('STONE_GUIDE_THEME', t); } catch (e) {  }
    try { w.sessionStorage.setItem('stone_blog_theme', t); } catch (e) {  }
    var m = d.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', getComputedStyle(h).getPropertyValue('--fond').trim() || m.getAttribute('content'));
    Array.prototype.forEach.call(d.querySelectorAll('[data-ep-theme]'), function (b) { b.setAttribute('aria-pressed', t === 'clair' ? 'true' : 'false'); });
  }
  function monte() {
    Array.prototype.forEach.call(d.querySelectorAll('[data-ep-theme]'), function (b) {
      b.setAttribute('aria-pressed', courant() === 'clair' ? 'true' : 'false');
      b.addEventListener('click', function () { pose(courant() === 'clair' ? 'nuit' : 'clair'); });
    });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', monte); else monte();
})(window, document);
