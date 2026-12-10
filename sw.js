// Valor Quest service worker.
// Bump VERSION whenever you change artwork or icons so phones refresh their saved copies.
// Code files (html, js, css) are always fetched fresh when online, so code updates show on the next open.
// This file never touches your saved progress, quests or letters (those live in localStorage).
const VERSION='vq-1.0.1';
const FILES=["app.js", "celine-01.webp", "celine-02.webp", "celine-03.webp", "celine-04.webp", "celine-05.webp", "celine-06.webp", "celine-07.webp", "celine-08.webp", "celine-09.webp", "celine-10.webp", "celine-11.webp", "celine-12.webp", "celine-13.webp", "celine-14.webp", "celine-15.webp", "celine-16.webp", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "isaac.webp", "manifest.webmanifest", "oakley.webp", "scene-letters-both.webp", "scene-letters-celine.webp", "scene-letters-isaac.webp", "scene-together-bridge.webp", "scene-together-fire.webp", "scene-together-hug.webp", "styles.css", "./"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const code=u.origin===location.origin&&(r.mode==='navigate'||/\.(html|js|css|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/'));
 if(code){e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));
});
