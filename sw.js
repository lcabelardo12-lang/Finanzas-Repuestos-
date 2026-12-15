var CACHE='dr-fin-v2';
var ASSETS=['./','./index.html','./manifest.json','./logo.jpg'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=e.request.url;
  if(u.indexOf('script.google.com')>=0||u.indexOf('googleusercontent.com')>=0){e.respondWith(fetch(e.request));return}
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){var c=resp.clone();caches.open(CACHE).then(function(x){x.put(e.request,c)});return resp})}));
});