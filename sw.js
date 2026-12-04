const C="linea-justa-v6",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
try{importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyC-YfADYR0k0l7xMDjHJGHnwOvB6CrZhg8",authDomain:"linea-justa-53ce9.firebaseapp.com",projectId:"linea-justa-53ce9",storageBucket:"linea-justa-53ce9.firebasestorage.app",messagingSenderId:"233050529312",appId:"1:233050529312:web:f9483bb03470dbcbada645"});
firebase.messaging().onBackgroundMessage(p=>{const d=p.data||{};return self.registration.showNotification(d.title||"Línea Justa",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.tag})})}catch(e){}
// Si un archivo falta, la instalación NO se rompe (antes un solo 404 dejaba la app sin avisos).
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(u=>c.add(u)))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
// Datos del servidor (cuotas diarias): siempre de la red; el caché solo si no hay internet.
if(u.pathname.includes("/data/")){e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true})));return}
e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(C).then(ch=>ch.put(r,c))}return x}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus"in c)return c.focus()}return clients.openWindow("./")}))});
