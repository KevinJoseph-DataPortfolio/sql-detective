// Réseau d'abord (les mises à jour arrivent seules), cache en secours hors ligne.
var CACHE = 'sqd-v1';
var CDN = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/';
var SHELL = ['./','index.html','style.css','app.js','data.js','puzzles.js','manifest.webmanifest','icon-192.png',
  'guide-debutant-sql.html','comment-jouer.html','a-propos.html', CDN+'sql-wasm.js', CDN+'sql-wasm.wasm'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET' || e.request.url.indexOf('plausible.io') !== -1) return;
  e.respondWith(fetch(e.request).then(function(res){
    if(res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); }
    return res;
  }).catch(function(){
    return caches.match(e.request, {ignoreSearch:true}).then(function(hit){ return hit || Response.error(); });
  }));
});
