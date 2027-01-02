/* Ilha do Saber: funciona sem internet depois da 1.ª visita. Primeiro tenta a rede (para receber novidades). */
const CACHE = 'ilha-saber-v7';
const FICHEIROS = ['./', 'index.html', 'estilo.css', 'mundo.css', 'visual.css', 'pipo.css', 'comum.js', 'conteudos.js', 'conteudos2.js', 'conteudos3.js', 'ditado.js', 'extra.js', 'desenhos.js', 'desafios.js', 'mundo.js', 'visual.js', 'pipo.js', 'app.js', 'icone-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
