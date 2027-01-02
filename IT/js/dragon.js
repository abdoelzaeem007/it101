// تنين الآي تي: مساعد استخدام الموقع (أسئلة جاهزة)
(function(){
  const tab=id=>()=>window.switchTab(id);
  const gear=()=>{scrollTo(0,0);document.getElementById('btn-settings').click()};
  const click=s=>()=>{const e=document.querySelector(s);if(e){e.scrollIntoView({block:'center'});e.click()}};
  const see=s=>()=>{window.switchTab('dashboard');setTimeout(()=>{const e=document.querySelector(s);if(e)e.scrollIntoView({behavior:'smooth',block:'center'})},100)};
  const QA=[
   ['التثبيت والتشغيل','Install & offline',[
    ['📲 إزاي أنزّل المنصة على الشاشة الرئيسية؟','📲 How do I add it to my home screen?','أندرويد (Chrome): دوس ⋮ وبعدين "إضافة إلى الشاشة الرئيسية".\nآيفون (Safari): دوس زرار المشاركة وبعدين "إضافة إلى الشاشة الرئيسية".','Android (Chrome): tap ⋮ then "Add to Home screen".\niPhone (Safari): tap Share then "Add to Home Screen".'],
    ['📴 هل الموقع يشتغل من غير نت؟','📴 Does it work offline?','أيوه، بعد أول فتحة بالنت. المحاضرات لازم تفتحها مرة وإنت متصل الأول.','Yes, after the first visit. Open the lectures once while online first.'],
    ['🔄 التحديث مش ظاهر، أعمل إيه؟','🔄 I can’t see the update','اتأكد إنك متصل بالنت، واقفل الموقع وافتحه تاني أو اعمل refresh.','Check your connection, then close and reopen the site or refresh.']]],
   ['المذاكرة والامتحان','Study & exam',[
    ['⏱️ إزاي أبدأ امتحان تجريبي؟','⏱️ How do I start a mock exam?','افتح "الامتحان" من الشريط، اختار العدد والمحاور، وابدأ.','Open "Exam" in the bar, choose the number and topics, then start.',()=>(document.querySelector('[data-bnav="exam"]')).click()],
    ['❌ بنك الأخطاء بيشتغل إزاي؟','❌ How does the mistakes bank work?','أي سؤال تغلط فيه بيدخل البنك، ومبيخرجش غير لما تحله صح مرتين ورا بعض.','Wrong answers go to the bank and leave after two correct answers in a row.',tab('mistakes')],
    ['🚩 إزاي أعلّم على سؤال وأرجعله؟','🚩 How do I flag a question?','وإنت في الامتحان دوس "🚩 راجعه بعدين" تحت السؤال.','During an exam, tap "🚩 Flag for later" under the question.'],
    ['📊 أشوف تقدمي منين؟','📊 Where is my progress?','من "المزيد" وبعدين "تقدمي".','Open "More", then "My progress".',tab('progress')]]],
   ['الملفات','Files',[
    ['📚 إزاي أنزّل الملخصات؟','📚 How do I download summaries?','افتح "الملخصات" ودوس ⬇️.','Open "Summaries" and tap ⬇️.',tab('summaries')],
    ['📑 فين المحاضرات وإزاي أحمّلها؟','📑 Where are the lectures?','من "المزيد" وبعدين "المحاضرات"، ودوس ⬇️ للتحميل.','Open "More", then "Lectures". Tap ⬇️ to download.',tab('lectures')]]],
   ['الإعدادات والتواصل','Settings & contact',[
    ['🌐 إزاي أغيّر اللغة؟','🌐 How do I change the language?','دوس ⚙️ فوق، وبعدين زرار اللغة.','Tap ⚙️ at the top, then the language button.',gear],
    ['🔠 إزاي أكبّر الخط؟','🔠 How do I enlarge the text?','دوس ⚙️ وبعدين أ+ أو أ−.','Tap ⚙️, then A+ or A−.',gear],
    ['🐞 لقيت إجابة غلط، أبلّغ إزاي؟','🐞 How do I report a wrong answer?','دوس "⚠️ بلّغ عن خطأ" عند السؤال نفسه.','Tap the "Report a mistake" (⚠️) button on that question.'],
    ['💌 إزاي أقيّم المنصة أو أشاركها؟','💌 How do I rate or share it?','في الصفحة الرئيسية هتلاقي "قيّمنا" و"شارك المنصة".','Find "Feedback" and "Share" on the home page.',see('.share-btn:last-of-type')]]]
  ];
  // التنين مرسوم بالكامل SVG + CSS (من غير صور)
  const GRAD=`<svg width="0" height="0" style="position:absolute"><linearGradient id="dgR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2553f"/><stop offset="1" stop-color="#b91c1c"/></linearGradient></svg>`,LIE=`<svg class="lie" viewBox="0 0 160 70"><g stroke="#7f1d1d" stroke-width="1.5" stroke-linejoin="round"><g class="tail"><path d="M112 40C142 34 156 50 142 60c-6 5-18 5-24 1 12 1 20-3 19-8-2-7-14-5-25 0z" fill="url(#dgR)"/><path d="M118 61l-12-3 6 9z" fill="#fbbf24"/></g><g class="breath"><path d="M62 32l6-9 5 8 7-9 5 9 8-7 3 10 9-4v11z" fill="#fbbf24"/><path d="M48 62C44 38 64 28 88 30s36 16 34 32z" fill="url(#dgR)"/><path d="M58 62c4-9 40-11 52 0z" fill="#fcd38d"/><path d="M68 36q26-12 46 10l-12-3-4 8-8-9-6 7z" fill="#fb8a5c"/></g><path d="M30 25C24 10 30 6 38 4c-4 8-1 14 3 19zM46 24c0-14 8-18 16-19-7 7-7 13-7 22z" fill="#fbbf24"/><path d="M8 56C4 46 14 42 24 40c4-18 34-22 42-2 8 18-8 27-28 27S11 65 8 56z" fill="url(#dgR)"/><path class="lid" d="M29 46q6 5 12 0M50 44q5 4 10 0" fill="none" stroke-width="2"/><g class="peek"><g class="open"><ellipse cx="35" cy="45" rx="5" ry="5.75" fill="#fff" stroke="#7f1d1d"/><circle class="iris" cx="36" cy="46" r="3.25" fill="#b45309"/><circle cx="36" cy="46" r="1.6" fill="#111"/><circle cx="37" cy="44" r="1.0" fill="#fff"/></g></g><path d="M13 52h.5M21 50h.5" stroke-width="3" stroke-linecap="round"/><path d="M50 66q2-8 11-6t8 6zM94 66q2-8 11-6t8 6z" fill="url(#dgR)"/></g></svg>`,UP=`<svg class="up" viewBox="0 0 120 112"><g stroke="#7f1d1d" stroke-width="1.5" stroke-linejoin="round"><path class="wl" d="M44 62C24 30 10 34 3 30c0 20 4 32 12 42 5-6 10-5 13 1 4-5 10-4 16 2z" fill="#fb8a5c"/><path class="wr" d="M76 62c20-32 34-28 41-32 0 20-4 32-12 42-5-6-10-5-13 1-4-5-10-4-16 2z" fill="#fb8a5c"/><g class="tail"><path d="M72 92c20 14 38 8 38-10-6 10-18 10-28 0z" fill="url(#dgR)"/><path d="M110 85l-8-11 14-2z" fill="#fbbf24"/></g><ellipse cx="60" cy="82" rx="22" ry="24" fill="url(#dgR)"/><ellipse cx="60" cy="86" rx="13" ry="18" fill="#fcd38d"/><path d="M49 80h22M48 87h24M50 94h20" fill="none" stroke="#d9963f"/><path d="M40 106q0-10 11-9t9 9zM60 106q0-10 11-9t9 9z" fill="url(#dgR)"/><g class="head"><path d="M42 22C32 12 32 6 36 1c1 9 8 11 16 15zM78 22c10-10 10-16 6-21-1 9-8 11-16 15z" fill="#fbbf24"/><path d="M36 36l-13-4 10 12zM84 36l13-4-10 12z" fill="#fbbf24"/><ellipse cx="60" cy="37" rx="27" ry="25" fill="url(#dgR)"/><g class="open"><ellipse cx="49" cy="33" rx="7" ry="8.049999999999999" fill="#fff" stroke="#7f1d1d"/><circle class="iris" cx="50" cy="34" r="4.55" fill="#b45309"/><circle cx="50" cy="34" r="2.24" fill="#111"/><circle cx="51" cy="32" r="1.4000000000000001" fill="#fff"/></g><g class="open"><ellipse cx="71" cy="33" rx="7" ry="8.049999999999999" fill="#fff" stroke="#7f1d1d"/><circle class="iris" cx="72" cy="34" r="4.55" fill="#b45309"/><circle cx="72" cy="34" r="2.24" fill="#111"/><circle cx="73" cy="32" r="1.4000000000000001" fill="#fff"/></g><path class="shut" d="M43 34q6-6 12 0M65 34q6-6 12 0" fill="none" stroke-width="2.2"/><ellipse cx="60" cy="50" rx="17" ry="10" fill="#ef4434"/><path d="M54 47h.5M66 47h.5" stroke-width="3" stroke-linecap="round"/><path d="M50 53q10 7 20 0" fill="none"/></g><path class="arm" d="M42 74q-8 10 4 13t8-6z" fill="url(#dgR)"/><path class="arm2" d="M78 74q8 10-4 13t-8-6z" fill="url(#dgR)"/><g class="flame" stroke="none"><path d="M54 56C38 62 24 62 8 78c16-2 14 8 28 6-4-6 14-4 22-24z" fill="#f97316"/><path d="M55 57c-12 6-18 8-26 18 12-2 20 0 27-16z" fill="#fde047"/></g></g></svg>`;
  document.body.insertAdjacentHTML('beforeend',GRAD);
  document.head.insertAdjacentHTML('beforeend',`<style>
#dg-btn{position:fixed;left:14px;bottom:calc(94px + env(safe-area-inset-bottom,0px));width:118px;border:0;background:none;padding:0;cursor:pointer;z-index:206;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}
#dg-btn .dg-art{display:block;width:100%}.dg-art svg{display:block;width:100%;overflow:visible}
.dg-art[data-p=sleep] .up,.dg-art:not([data-p=sleep]) .lie{display:none}
.lie .breath{animation:dgbr 3s ease-in-out infinite;transform-origin:85px 62px}.lie .tail{animation:dgtl 5s ease-in-out infinite;transform-origin:115px 50px}
.lie .peek{display:none}#dg-btn.peeking .lie .peek{display:inline}#dg-btn.peeking .lie .lid{display:none}#dg-btn.peeking .lie{animation:dgsh .7s ease 2}
.up .shut,.up .flame{display:none}[data-p=fire] .flame{display:inline;animation:dgfire .18s linear infinite alternate;transform-origin:55px 56px}[data-p=fire] .open{display:none}[data-p=fire] .shut{display:inline}
[data-p=fly] .iris{animation:dggold 1s ease-out}
.wl{animation:dgw .7s ease-in-out infinite;transform-origin:44px 66px}.wr{animation:dgw2 .7s ease-in-out infinite;transform-origin:76px 66px}.up .tail{animation:dgtl 3s ease-in-out infinite;transform-origin:74px 92px}
.up .arm,.up .head{transition:transform .25s}#dg-btn.think .arm{transform:translate(11px,-16px)}#dg-btn.think .head{transform:rotate(7deg);transform-origin:60px 58px}
.dg-flame{position:fixed;z-index:208;pointer-events:none;font-size:34px;animation:dgburst .75s ease-out forwards}
@keyframes dgburst{from{transform:translate(-50%,-50%) scale(.3);opacity:1}to{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.7) rotate(var(--r));opacity:0}}
#dg-box.burn{animation:dgreveal .6s ease-out,dgglow .5s ease-in-out infinite alternate}#dg-box{border:3px solid #f97316;animation:dgglow .9s ease-in-out infinite alternate}
@keyframes dgreveal{from{clip-path:circle(0 at 50% 0)}to{clip-path:circle(150% at 50% 0)}}
@keyframes dgglow{from{box-shadow:0 0 10px #f97316,0 0 22px #dc2626aa;border-color:#f97316}to{box-shadow:0 0 18px #fbbf24,0 0 38px #f97316cc;border-color:#fbbf24}}
@media(prefers-reduced-motion:reduce){#dg-box,#dg-box.burn{animation:none}.dg-flame{display:none}}
.dg-smoke{position:fixed;font-size:26px;z-index:207;pointer-events:none;animation:dgz 1s ease-out forwards}
#dg-btn i{position:absolute;top:-16px;left:8px;font:bold 16px sans-serif;color:#60a5fa;pointer-events:none;animation:dgz 2.4s ease-out infinite}
#dg-btn.awake i,#dg-btn.spin i,#dg-btn.sit i{display:none}#dg-btn.awake{width:88px}
#dg-btn.spin{width:130px}#dg-btn.spin .dg-art{animation:dgs .6s ease-in-out}
#dg-btn.sit{width:84px;left:calc(50% - 42px)}#dg-btn.sit .dg-art{animation:dgfl 2.4s ease-in-out infinite}
#dg-tip{position:fixed;left:70px;bottom:calc(142px + env(safe-area-inset-bottom,0px));max-width:220px;background:#1f2937;color:#f1f5f9;border:1px solid #f97316;border-radius:12px 12px 12px 2px;padding:7px 11px;font-size:.8rem;z-index:169;cursor:pointer}
#dg-tip[hidden]{display:none}
#dg-box{position:fixed;left:8px;right:8px;max-width:440px;bottom:calc(8px + env(safe-area-inset-bottom,0px));height:min(68vh,560px);max-height:max(340px,calc(100% - 236px));display:flex;flex-direction:column;background:#f4f4f2;color:#1f2937;border-radius:20px;z-index:205;box-shadow:0 0 18px #f9731688,0 16px 44px rgba(0,0,0,.5);overflow:hidden}
#dg-box[hidden],#dg-btn[hidden]{display:none}
body:has(#dg-box:not([hidden])) .floating-bottom-nav{visibility:hidden!important}
#dg-head{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#991b1b,#dc2626);color:#fff;padding:14px}
#dg-av{width:46px;height:46px;border-radius:50%;background:#fbbf24;display:flex;align-items:center;justify-content:center;font-size:26px}
#dg-name{flex:1;line-height:1.5}#dg-name b{display:block;font-size:1.05rem}#dg-name small::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;margin-inline-end:6px}
#dg-head button{background:none;border:0;color:#fff;font-size:24px;cursor:pointer;padding:4px 8px}
#dg-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
#dg-log>*{flex:none}.dg-m{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:11px 14px;white-space:pre-line;font-size:.98rem;line-height:1.7;max-width:90%;align-self:flex-start}.dg-me{background:#991b1b;color:#fff;border:0;align-self:flex-end}
.dg-chips{display:flex;flex-wrap:wrap;gap:8px}
.dg-q,.dg-go{background:#fff;color:#7f1d1d;border:1px solid #f59e0b;border-radius:22px;padding:9px 14px;font:inherit;font-size:.9rem;cursor:pointer;text-align:start}
.dg-go{background:#dc2626;color:#fff;border-color:#dc2626;align-self:flex-start}
#dg-form{display:flex;gap:8px;padding:10px 12px 4px;background:#fff;border-top:1px solid #e5e7eb}
#dg-in{flex:1;min-width:0;border:2px solid #f59e0b;border-radius:24px;padding:10px 16px;font:inherit;font-size:16px;background:#fff;color:#1f2937}
#dg-send{width:46px;height:46px;border-radius:50%;border:0;background:#fbbf24;color:#7f1d1d;font-size:20px;cursor:pointer}
#dg-note{background:#fff;color:#6b7280;font-size:.72rem;text-align:center;padding:4px 8px 8px}
@keyframes dgbr{50%{transform:scaleY(1.07)}}@keyframes dgtl{0%,80%,100%{transform:none}86%{transform:rotate(-7deg)}93%{transform:rotate(4deg)}}@keyframes dgsh{30%{transform:rotate(-3deg)}70%{transform:rotate(2deg)}}@keyframes dgfire{to{transform:scale(1.25)}}@keyframes dggold{from{fill:#fde047;filter:drop-shadow(0 0 6px #fde047)}}@keyframes dgw{50%{transform:rotate(16deg)}}@keyframes dgw2{50%{transform:rotate(-16deg)}}@keyframes dgfl{50%{transform:translateY(-5px)}}@keyframes dgz{from{opacity:0;transform:translate(0,8px)}40%{opacity:1}to{opacity:0;transform:translate(14px,-14px)}}@keyframes dgs{from{transform:rotate(0) scale(.7)}to{transform:rotate(360deg) scale(1)}}
@media(prefers-reduced-motion:reduce){.dg-art,.dg-art *,#dg-btn *{animation:none!important}}
</style>`);
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  const btn=el('button'),box=el('div'),log=el('div'),head=el('div'),title=el('b'),x=el('button',null,'×'),av=el('span',null,'🐉'),name=el('div'),status=el('small'),redo=el('button',null,'↺'),form=el('form'),input=el('input'),send=el('button',null,'➤'),note=el('div'),fx=el('i',null,'Zzz'),img=el('span','dg-art'),tip=el('div');
  btn.id='dg-btn';btn.type='button';img.innerHTML=LIE+UP;btn.append(img,fx);tip.id='dg-tip';tip.hidden=true;
  box.id='dg-box';box.hidden=true;box.setAttribute('role','dialog');head.id='dg-head';log.id='dg-log';x.type='button';redo.type='button';av.id='dg-av';name.id='dg-name';form.id='dg-form';input.id='dg-in';input.autocomplete='off';send.id='dg-send';note.id='dg-note';
  name.append(title,status);head.append(av,name,redo,x);form.append(input,send);box.append(head,log,form,note);document.body.append(box,btn,tip);
  const en=()=>appState.expLang==='en';
  const ALL=QA.flatMap(c=>c[2]);
  // كلمات مفتاحية لكل سؤال بنفس ترتيبه
  const KEYS=['شاشه رئيسيه تطبيق انزل ثبت install app home screen','نت انترنت اوفلاين offline internet','تحديث refresh update','امتحان اختبار exam mock','اخطاء غلطاتي mistake','اعلم علامه ارجعله flag mark','تقدم مستوي progress','ملخص summar','محاضر lecture pdf','لغه عربي انجليزي language english arabic','خط اكبر اصغر font size zoom','غلط خطا ابلغ بلغ report wrong','قيم تقييم شارك اقتراح rate share feedback'].map(k=>k.split(' '));
  const norm=t=>t.toLowerCase().replace(/[\u064B-\u065F]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  function find(text){
    const t=norm(text);let best=null,max=0;
    ALL.forEach((q,i)=>{const score=KEYS[i].reduce((a,k)=>a+(t.includes(k)?k.length:0),0);if(score>max){max=score;best=q}});
    return best;
  }
  let page=0;
  function chips(){
    const wrap=el('div','dg-chips');
    [0,1,2,3,4,5].map(i=>ALL[(page*6+i)%ALL.length]).forEach(q=>{const b=el('button','dg-q',en()?q[1]:q[0]);b.type='button';b.onclick=e=>{e.stopPropagation();ask(q)};wrap.appendChild(b)});
    const more=el('button','dg-q',en()?'↻ More questions':'↻ أسئلة تانية');more.type='button';
    more.onclick=e=>{e.stopPropagation();page=(page+1)%3;const next=chips();wrap.replaceWith(next);next.scrollIntoView({block:'nearest'})};
    wrap.appendChild(more);return wrap;
  }
  function start(){
    log.textContent='';box.dir=en()?'ltr':'rtl';page=0;
    title.textContent=en()?'IT Dragon':'تنين الآي تي';status.textContent=en()?'Online — replies instantly':'متاح الآن — يرد فوراً';
    x.setAttribute('aria-label',en()?'Close':'إغلاق');redo.setAttribute('aria-label',en()?'Restart':'ابدأ من جديد');send.setAttribute('aria-label',en()?'Send':'إرسال');
    input.placeholder=en()?'Type your question…':'اكتب سؤالك هنا…';note.textContent=en()?'Automated answers about using the platform':'إجابات آلية عن استخدام المنصة';
    log.appendChild(el('div','dg-m',en()?'Hi 👋 I’m the IT Dragon 🔥\nAsk me how to use the platform.':'أهلاً 👋 أنا تنين الآي تي 🔥\nاسألني عن أي حاجة في استخدام المنصة.'));
    log.appendChild(chips());log.scrollTop=0;
  }
  function ask(q,typed){
    const me=el('div','dg-m dg-me',typed||(en()?q[1]:q[0])),wait=el('div','dg-m','💨 …');me.dir='auto';
    log.append(me,wait);me.scrollIntoView({block:'nearest'});
    setTimeout(()=>{
      wait.textContent=q?(en()?q[3]:q[2]):(en()?'I only answer questions about using the platform. Pick one below 👇':'أنا بجاوب عن استخدام المنصة بس. اختار سؤال من دول 👇');
      if(q&&q[4]){const g=el('button','dg-go',en()?'Take me there 🐉':'وديني هناك 🐉');g.type='button';g.onclick=e=>{e.stopPropagation();close();q[4]()};log.appendChild(g)}
      log.appendChild(chips());
      log.scrollTop+=me.getBoundingClientRect().top-log.getBoundingClientRect().top-8;
    },500);
  }
  redo.onclick=start;
  form.onsubmit=e=>{e.preventDefault();const t=input.value.trim();if(!t)return;input.value='';btn.classList.remove('think');ask(find(t),t)};
  input.onkeydown=e=>e.stopPropagation();
  input.oninput=()=>btn.classList.toggle('think',!!input.value);
  const perch=()=>{if(!box.hidden)btn.style.bottom=(innerHeight-box.getBoundingClientRect().top-14)+'px'};
  addEventListener('resize',perch);
  let timers=[];
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  const stop=()=>{timers.forEach(clearTimeout);timers=[]};
  function pose(name,cls){img.dataset.p=name;btn.className=cls;btn.style.bottom=''}
  const TIPS=[['محتاج مساعدة؟ 🐉','Need help? 🐉'],['مش عارف حاجة في الموقع؟ دوس عليا!','Lost on the site? Tap me!'],['لو وقفت في حاجة وإنت بتحل، أنا هنا 🔥','Stuck? I’m right here 🔥'],['عايز المحاضرات؟ أنا أوديك 📑','Looking for the lectures? 📑']];
  let n=0;
  // نايم، وكل 40 ثانية يقول رسالة صغيرة
  function sleep(){
    stop();tip.hidden=true;pose('sleep','');
    later(function say(){
      if(!btn.hidden){tip.textContent=TIPS[n++%TIPS.length][en()?1:0];tip.dir=en()?'ltr':'rtl';tip.hidden=false;btn.classList.add('peeking');later(()=>{tip.hidden=true;btn.classList.remove('peeking')},5000)}
      later(say,40000);
    },12000);
  }
  function burst(){
    const r=box.getBoundingClientRect();
    for(let i=0;i<18;i++){
      const f=el('span','dg-flame',i%5===4?'✨':'🔥');
      f.style.left=r.left+r.width/2+'px';f.style.top=r.top+'px';
      f.style.setProperty('--x',(Math.random()-.5)*r.width*1.1+'px');f.style.setProperty('--y',(Math.random()*.6-.2)*r.height+'px');f.style.setProperty('--r',(Math.random()-.5)*90+'deg');
      document.body.appendChild(f);setTimeout(()=>f.remove(),800);
    }
    box.classList.add('burn');setTimeout(()=>box.classList.remove('burn'),700);
  }
  function smoke(){const r=btn.getBoundingClientRect(),m=el('div','dg-smoke','💨');m.style.left=r.left+r.width/2+'px';m.style.top=r.top+'px';document.body.appendChild(m);setTimeout(()=>m.remove(),1000)}
  function close(){if(!box.hidden&&!btn.hidden)smoke();box.hidden=true;sleep()}
  function open(){
    stop();tip.hidden=true;pose('fly','awake');
    later(()=>pose('fire','spin'),200);
    later(()=>{
      start();box.hidden=false;burst();pose('fly','sit');
      perch();
    },800);
  }
  btn.setAttribute('aria-label','تنين الآي تي');
  btn.onclick=()=>box.hidden?open():close();
  tip.onclick=open;
  x.onclick=close;
  // يستخبى في الملخصات والمحاضرات ووضع التركيز والقائمة
  const hide=()=>{const c=document.body.classList,h=c.contains('sum-page')||c.contains('lec-page')||c.contains('focus')||!!document.querySelector('.nav-tabs.open');if(btn.hidden===h)return;btn.hidden=h;if(h)close();else sleep()};
  new MutationObserver(hide).observe(document.body,{attributes:true,attributeFilter:['class']});
  const nav=document.querySelector('.nav-tabs');if(nav)new MutationObserver(hide).observe(nav,{attributes:true,attributeFilter:['class']});
  // تصغير التنين من الإعدادات
  document.head.insertAdjacentHTML('beforeend',`<style>
body.dg-mini #dg-btn{width:64px}body.dg-mini #dg-btn.awake{width:56px}body.dg-mini #dg-btn.spin{width:90px}body.dg-mini #dg-btn.sit{width:60px;left:calc(50% - 30px)}body.dg-mini #dg-tip{left:50px;bottom:calc(126px + env(safe-area-inset-bottom,0px))}
#dg-mood{position:fixed;left:12px;right:12px;max-width:340px;bottom:calc(100px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:10px;background:#1f2937;color:#f1f5f9;border:2px solid #f97316;border-radius:18px;padding:10px 12px;z-index:220;cursor:pointer}
#dg-mood .dg-art{width:84px;flex:none;animation:dgfl 1s ease-in-out infinite}#dg-mood em{font-style:normal;position:absolute;top:-18px;font-size:22px;animation:dgz 1.4s ease-out infinite}
@media(prefers-reduced-motion:reduce){#dg-mood *{animation:none!important}}
</style>`);
  let mini=false;try{mini=localStorage.getItem('it101-dragon-mini')==='1'}catch(e){}
  const size=el('button','btn btn-sm');size.type='button';
  function label(){
    document.body.classList.toggle('dg-mini',mini);
    size.textContent=en()?(mini?'🐉 Dragon: small':'🐉 Dragon: normal'):(mini?'🐉 التنين: صغير':'🐉 التنين: عادي');
  }
  size.onclick=()=>{mini=!mini;try{localStorage.setItem('it101-dragon-mini',mini?'1':'0')}catch(e){}label();perch()};
  const settings=document.getElementById('settings-menu');
  if(settings){settings.appendChild(size);document.getElementById('btn-settings').addEventListener('click',label);document.getElementById('btn-lang').addEventListener('click',()=>setTimeout(label))}
  label();
  // مزاج التنين بعد تسليم الامتحان
  function mood(pct){
    const old=document.getElementById('dg-mood');if(old)old.remove();
    const good=pct>=70,m=el('div'),i=el('span','dg-art');m.id='dg-mood';m.dir=en()?'ltr':'rtl';i.innerHTML=good?UP:LIE;i.dataset.p=good?'fly':'sleep';
    const text=good?(en()?`🔥 ${pct}%! Great job, champion!`:`🔥 ${pct}%! عاش يا وحش!`):(en()?`${pct}% — you can do it 💪 Review your mistakes and try again.`:`${pct}%، ولا يهمك 💪 راجع أخطاءك وجرب تاني.`);
    m.append(i,el('div',null,text));
    if(good)['8%','45%','85%'].forEach((x,k)=>{const sp=el('em',null,k===1?'❤️':'✨');sp.style.left=x;sp.style.animationDelay=k*.3+'s';m.appendChild(sp)});
    m.onclick=()=>m.remove();document.body.appendChild(m);setTimeout(()=>m.remove(),6000);
  }
  const submit=window.submitExam;
  if(submit)window.submitExam=function(){
    const before=appState.examsCompleted;submit.apply(this,arguments);
    if(appState.examsCompleted>before)mood(appState.examHistory[0].percent);
  };
  sleep();hide();
})();
