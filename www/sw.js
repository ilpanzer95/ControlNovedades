// Siempre intenta traer la versión más nueva; si no hay internet, usa la última guardada.
var C='novedades-v1';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
 var r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){
  var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});return res;
 }).catch(function(){return caches.match(r);}));
});
