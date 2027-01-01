const SHELL_PREFIX = 'stone-pwa-shell-';
const SHELL_VERSION = 'v138';
const SHELL_BUILD = 'glmndhbhmkpa';

function scopeTag(scope) {
  let chemin = '/';
  try { chemin = new URL(scope).pathname; } catch (e) {  }
  const tag = chemin.replace(/^\/+|\/+$/g, '').replace(/[^A-Za-z0-9]+/g, '-').toLowerCase();
  return tag || 'racine';
}
const SHELL_SCOPE = (self.registration && self.registration.scope) || new URL('./', self.location.href).href;
const VARIANT_PREFIX = `${SHELL_PREFIX}${scopeTag(SHELL_SCOPE)}-`;
const SHELL_CACHE = `${VARIANT_PREFIX}${SHELL_VERSION}-${SHELL_BUILD}`;
const OWN_CACHE_RE = new RegExp('^' + VARIANT_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + 'v\\d+-[a-z0-9]+$');
const LEGACY_SHARED_CACHE = /^stone-pwa-shell-v\d+$/;
const SHELL_FILES = [
  './',
  './index.html',
  './config.js',
  './coque-reglage.json',
  './offline.html',
  './manifest.webmanifest',
  './icons/stone-192.png',
  './icons/stone-512.png',
  './icons/stone-maskable-192.png',
  './icons/stone-maskable-512.png',
  './icons/stone-badge-96.png',
];
const OWN_URLS = SHELL_FILES.map((file) => new URL(file, self.location.href).href);


function releaseLegacy(key) {
  return caches.open(key).then((cache) => cache.keys().then((requests) => Promise.all(
    requests.filter((req) => OWN_URLS.includes(req.url)).map((req) => cache.delete(req)),
  )).then(() => cache.keys())).then((left) => (left.length ? null : caches.delete(key)));
}

const HABILLAGE = /\.(?:css|js|woff2)$/i;
const HABILLAGE_ATTENTE_MS = 4000;
function habillageDeLAccueil(cache) {
  return cache.match('./index.html').then((page) => page.text()).then((html) => Promise.all(
    [...new Set([...html.matchAll(/(?:href|src)="([^":?]+\.(?:css|js)\?v=[^"]+)"/g)].map((m) => m[1]))]
      .map((lien) => cache.add(new URL(lien, self.location.href).href).catch(() => null)),
  )).catch(() => null);
}
function garderHabillage(request, response) {
  const chemin = new URL(request.url).pathname;
  return caches.open(SHELL_CACHE).then((cache) => cache.put(request, response).then(() => cache.keys()).then((cles) => Promise.all(
    cles.filter((cle) => cle.url !== request.url && new URL(cle.url).pathname === chemin).map((cle) => cache.delete(cle)),
  ))).catch(() => null);
}
function habiller(event, request) {
  return caches.match(request).then((exact) => {
    if (exact) return exact;
    const reseau = fetch(request).then((response) => {
      if (!response.ok) throw new Error('habillage ' + response.status);
      const garde = garderHabillage(request, response.clone());
      try { event.waitUntil(garde); } catch (e) {  }
      return response;
    });
    return caches.match(request, { ignoreSearch: true }).then((avant) => {
      if (!avant) return reseau.catch(() => fetch(request));
      return Promise.race([reseau.catch(() => avant), new Promise((rendre) => { setTimeout(() => rendre(avant), HABILLAGE_ATTENTE_MS); })]);
    });
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_FILES).then(() => habillageDeLAccueil(cache))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((key) => {
      if (OWN_CACHE_RE.test(key) && key !== SHELL_CACHE) return caches.delete(key);
      if (LEGACY_SHARED_CACHE.test(key)) return releaseLegacy(key);
      return null;
    }))).then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

function textesPush() {
  return fetch(new URL('./push.json', self.location.href), { cache: 'no-store' })
    .then((reponse) => (reponse.ok ? reponse.json() : Promise.reject(new Error('push.json absent'))))
    .catch(() => ({ titre: 'Stone', texte: '', univers: '' }));
}

self.addEventListener('push', (event) => {
  event.waitUntil(textesPush().then((t) => self.registration.showNotification(t.titre, {
    body: t.texte,
    icon: new URL('./icons/stone-192.png', self.location.href).href,
    badge: new URL('./icons/stone-badge-96.png', self.location.href).href,
    tag: 'stone-push',
    renotify: true,
    data: { univers: t.univers },
  })));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const univers = String(event.notification.data?.univers || '').replace(/[^a-z]/g, '');
  const cible = SHELL_SCOPE + '?' + (univers ? 'u=' + univers + '&' : '') + 'go=notifs';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenetres) => {
    const ouverte = fenetres.find((f) => new URL(f.url).href.split('?')[0].replace(/index\.html$/, '') === SHELL_SCOPE);
    if (!ouverte) return self.clients.openWindow(cible);
    const devant = typeof ouverte.focus === 'function' ? Promise.resolve(ouverte.focus()).catch(() => ouverte) : Promise.resolve(ouverte);
    return devant.then((f) => {
      const fenetre = f && typeof f.postMessage === 'function' ? f : ouverte;
      if (typeof fenetre.postMessage === 'function') fenetre.postMessage({ type: 'STONE_OUVRIR', go: 'notifs' });
    });
  }).catch(() => self.clients.openWindow(cible)));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const scopePath = new URL('./', self.location.href).pathname;
  if (request.mode === 'navigate') {
    const porte = url.pathname === scopePath || url.pathname === scopePath + 'index.html';
    const replis = porte ? ['./index.html', './offline.html'] : ['./offline.html', './index.html'];
    event.respondWith(fetch(request).catch(() => caches.match(replis[0]).then((page) => page || caches.match(replis[1]))));
    return;
  }

  const relative = './' + url.pathname.slice(scopePath.length);
  if (!SHELL_FILES.includes(relative) && !SHELL_FILES.includes(relative + '/')) {
    if (HABILLAGE.test(url.pathname) && (url.searchParams.has('v') || url.pathname.endsWith('.woff2'))) event.respondWith(habiller(event, request));
    return;
  }

  if (relative === './config.js') {
    event.respondWith(
      fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
        return response;
      }).catch(() => caches.match(request)),
    );
    return;
  }

  event.respondWith(caches.match(request).then((cached) => cached || fetch(request)));
});
