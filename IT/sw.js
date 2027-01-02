const CACHE='it101-v10';
// ملف التنين منفصل، عشان لو ناقص باقي الموقع يتحفظ عادي
const EXTRA=['js/dragon.js',...['sleep','wake','fire','perch','face'].map(n=>`img/dragon/${n}.webp`)];
const FILES=["./", "index.html", "manifest.webmanifest", "favicon.svg", "css/style.css", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/logo.svg", "js/app-core.js", "js/exam-resume.js", "js/extras.js", "js/exam-setup.js", "js/exam-submit.js", "js/header-settings.js", "js/home-hero.js", "js/navigation.js", "js/study-tools.js", "js/summaries.js", "js/topic-map.js", "js/translation.js", "summaries/sum-bi.html", "summaries/sum-en.html"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>c.addAll(EXTRA).catch(()=>{}))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// النت الأول علشان التحديثات توصل، ولو مفيش نت نرجع للنسخة المحفوظة
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.url.includes('goatcounter.com/counter/'))return;
  // المحاضرات: من الجهاز الأول، ومتتحملش غير مرة واحدة
  if(new URL(e.request.url).pathname.endsWith('/IT101-final-content.pdf')){
    e.respondWith(caches.open('it101-lectures-v1').then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request).then(r=>{
      if(r.status===200)e.waitUntil(c.put(e.request,r.clone()));
      return r;
    }))));
    return;
  }
  // ملفات الكود دايماً بنسأل السيرفر لو فيه أحدث
  const fresh=/\.(js|css)$/.test(new URL(e.request.url).pathname)?{cache:'no-cache'}:undefined;
  e.respondWith(fetch(e.request,fresh).then(r=>{
    if(r.ok||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||Response.error())));
});
