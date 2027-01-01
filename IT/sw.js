const CACHE='it101-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "favicon.svg", "css/style.css", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/logo.svg", "js/app-core.js", "js/exam-resume.js", "js/extras.js", "js/exam-setup.js", "js/exam-submit.js", "js/header-settings.js", "js/home-hero.js", "js/navigation.js", "js/study-tools.js", "js/summaries.js", "js/topic-map.js", "js/translation.js", "summaries/sum-bi.html", "summaries/sum-en.html"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// النت الأول علشان التحديثات توصل، ولو مفيش نت نرجع للنسخة المحفوظة
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.url.includes('goatcounter.com/counter/'))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||Response.error())));
});
