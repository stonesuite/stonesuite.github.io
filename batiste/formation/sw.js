const VERSION = 'd18fb688';
const PORTEE = new URL('./', self.location.href).pathname;
const ETIQUETTE = PORTEE.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'racine';
const CACHE = 'stone-contenu-' + ETIQUETTE + '-' + VERSION;
const ANCIEN = new RegExp('^stone-contenu-' + ETIQUETTE + '-');
const PAGE_HORS_LIGNE = new URL('./offline.html', self.location.href).href;
const MAX_ENTREES = 250;
const PRECACHE = [["/batiste/formation/apprenti/",true],["/batiste/icons/favicon.ico",false],["/batiste/icons/favicon.svg",false],["/batiste/blog/style.css?v=f492f72a",false],["/batiste/formation/formation.css?v=54c4acdd",false],["/batiste/univers/jetons.css?v=50e1638e",false],["/batiste/univers/entete_pied.css?v=50e1638e",false],["/batiste/univers/nouveautes.css?v=8ef1f063",false],["/batiste/univers/entete_pied.js?v=50e1638e",false],["/batiste/univers/nouveautes.js?v=8ef1f063",false],["/batiste/univers/installer.css?v=08653986",false],["/batiste/univers/installer.js?v=08653986",false],["/batiste/blog/un-seul-lecteur.js?v=5c866ca7",false],["/batiste/blog/favoris.js?v=5c866ca7",false],["/batiste/formation/pierre.js?v=d49f7eff",false],["/batiste/formation/formation.js?v=d49f7eff",false],["/batiste/formation/batisseur/",true],["/batiste/formation/",true],["/batiste/formation/sculpteur/",true],["/batiste/formation/test/",true],["/batiste/blog/manrope-latin.woff2",false],["/batiste/hors-ligne.js?v=6b5665af",false],["/batiste/formation/manifest.webmanifest",false]];
const ORIGINE = self.location.origin;
const CLE_PRECACHE = (u, page) => (page ? ORIGINE + new URL(u, self.location.href).pathname : new URL(u, self.location.href).href);
const PROTEGES = new Set(PRECACHE.map(([u, page]) => CLE_PRECACHE(u, page)));
const AILLEURS = /^\/(invest|invest-next|perso|tout)(\/|$)/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE_HORS_LIGNE, '/batiste/blog/manrope-latin.woff2'])
    .then(() => Promise.all(PRECACHE.map(([u, page]) => fetch(new Request(new URL(u, self.location.href).href)).then((rep) => (gardable(rep) ? c.put(new Request(CLE_PRECACHE(u, page)), rep) : null)).catch(() => null)))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => ANCIEN.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const clePage = (url) => new Request(url.origin + url.pathname);
const gardable = (rep) => rep && rep.ok && rep.status === 200 && rep.type === 'basic' && !rep.redirected;
const media = (req) => req.headers.has('range') || req.destination === 'audio' || req.destination === 'video' || /\.(mp3|m4a|mp4|wav)$/i.test(new URL(req.url).pathname);

function garder(cle, rep) {
  return caches.open(CACHE).then((c) => c.put(cle, rep).then(() => c.keys()).then((ks) => { const libres = ks.filter((k) => !PROTEGES.has(k.url)); return Promise.all(libres.slice(0, Math.max(0, ks.length - MAX_ENTREES)).map((k) => c.delete(k))); }));
}

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type !== 'GARDER' || !Array.isArray(d.urls)) return;
  e.waitUntil(Promise.all(d.urls.slice(0, 80).map((u) => {
    let url; try { url = new URL(u, self.location.href); } catch (x) { return null; }
    if (url.origin !== self.location.origin || AILLEURS.test(url.pathname)) return null;
    const req = new Request(url.href);
    if (media(req)) return null;
    const cle = (url.pathname.endsWith('/') || url.pathname.endsWith('.html')) ? clePage(url) : req;
    return fetch(req).then((rep) => (gardable(rep) ? garder(cle, rep) : null)).catch(() => null);
  })));
});

self.addEventListener('fetch', (e) => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || AILLEURS.test(url.pathname) || media(req)) return;
  if (req.mode === 'navigate') {
    if (!url.pathname.startsWith(PORTEE)) return;
    e.respondWith(fetch(req).then((rep) => { if (gardable(rep)) { const copie = rep.clone(); e.waitUntil(garder(clePage(url), copie)); } return rep; })
      .catch(() => caches.match(clePage(url)).then((c) => c || caches.match(PAGE_HORS_LIGNE))));
    return;
  }
  if (url.searchParams.has('v')) {
    e.respondWith(caches.match(req).then((c) => c || fetch(req).then((rep) => { if (gardable(rep)) e.waitUntil(garder(req, rep.clone())); return rep; })));
    return;
  }
  if (['style', 'script', 'font', 'image', 'manifest'].includes(req.destination) || /\.(json|woff2|png|svg|jpg|webmanifest)$/i.test(url.pathname)) {
    e.respondWith(caches.match(req).then((c) => {
      const reseau = fetch(req).then((rep) => { if (gardable(rep)) e.waitUntil(garder(req, rep.clone())); return rep; }).catch(() => c);
      return c || reseau;
    }));
  }
});
