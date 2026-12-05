/* Service worker : permet de rouvrir l'application sans Internet.
   Stratégie : on répond avec la copie locale, et on la met à jour en arrière-plan. */
var CACHE = 'monia-collecte-v3';
var FICHIERS = ['./', 'index.html', 'style.css', 'app.js', 'outils.js', 'data/phrases.csv'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (noms) {
    return Promise.all(noms.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request).then(function (copie) {
      var reseau = fetch(e.request).then(function (r) { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(function () { return copie; });
      return copie || reseau;
    });
  }));
});
