const VERSION = 'b206d318';
const PORTEE = new URL('./', self.location.href).pathname;
const ETIQUETTE = PORTEE.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'racine';
const CACHE = 'stone-contenu-' + ETIQUETTE + '-' + VERSION;
const ANCIEN = new RegExp('^stone-contenu-' + ETIQUETTE + '-');
const PAGE_HORS_LIGNE = new URL('./offline.html', self.location.href).href;
const MAX_ENTREES = 250;
const PRECACHE = [["/formation/apprenti/",true],["/icons/favicon.ico",false],["/icons/favicon.svg",false],["/blog/style.css?v=ad1fc55b",false],["/formation/formation.css?v=41b4079a",false],["/univers/jetons.css?v=104be470",false],["/univers/entete_pied.css?v=104be470",false],["/univers/stone_centre.css?v=104be470",false],["/univers/nouveautes.css?v=299a3423",false],["/univers/entete_pied.js?v=104be470",false],["/univers/stone_centre.js?v=104be470",false],["/univers/nouveautes.js?v=299a3423",false],["/univers/installer.css?v=e69b1590",false],["/univers/installer.js?v=e69b1590",false],["/blog/un-seul-lecteur.js?v=09a9d8ff",false],["/blog/favoris.js?v=09a9d8ff",false],["/formation/pierre.js?v=8f9598cf",false],["/formation/formation.js?v=8f9598cf",false],["/formation/batisseur/",true],["/formation/",true],["/formation/sculpteur/",true],["/formation/test/",true],["/blog/manrope-latin.woff2",false],["/hors-ligne.js?v=75fe0edd",false],["/formation/manifest.webmanifest",false]];
const ORIGINE = self.location.origin;
const CLE_PRECACHE = (u, page) => (page ? ORIGINE + new URL(u, self.location.href).pathname : new URL(u, self.location.href).href);
const PROTEGES = new Set(PRECACHE.map(([u, page]) => CLE_PRECACHE(u, page)));
const AILLEURS = /^\/(invest|invest-next|perso|tout)(\/|$)/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE_HORS_LIGNE, '/blog/manrope-latin.woff2'])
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
