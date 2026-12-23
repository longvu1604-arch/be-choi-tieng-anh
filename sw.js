/* Lưu toàn bộ app vào máy; mở từ bản đã lưu trước nên không cần mạng */
const V='be-choi-4041297cc7a3',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask-512.png", "baloo-latin.woff2", "baloo-viet.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('be-choi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
