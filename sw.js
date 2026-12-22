// Naikkan versi setiap kali fail app berubah.
const V='mengaji-v2';
const TERAS=['./','index.html','style.css','js/app.js','js/isi.js','data/surah.json','data/latihan.json','fonts/UthmanicHafs-v-3.0.ttf','fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2','fonts/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2','manifest.webmanifest','icons/icon.svg','icons/pola.svg','icons/gerbang.svg','icons/icon-192.png'];
const SURAH=Array.from({length:114},(_,i)=>`data/${i+1}.json`);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(TERAS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mengaji-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='simpan-semua')e.waitUntil((async()=>{const c=await caches.open(V);for(const u of SURAH)if(!await c.match(u))await c.add(u).catch(()=>{})})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});if(h)return h;const r=await fetch(e.request);if(r.ok&&r.status===200)c.put(e.request,r.clone());return r}))});
