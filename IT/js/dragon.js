// تنين الآي تي: مساعد استخدام الموقع (أسئلة جاهزة)
(function(){
  /* ===== التخصيص =====
     ألوان التنين والإطار الناري ورسائل المساعدة، غيّرها من هنا */
  const COLORS={body1:'#ff5a36',body2:'#a80f1c',belly:'#ffb52e',horn:'#ffd873',line:'#4a0509',
    fire1:'#f97316',fire2:'#fbbf24',zzz:'#38bdf8'};
  const MESSAGES=[ // [عربي, English]
    ['محتاج مساعدة في سؤال؟','Need help with a question?'],
    ['معلق في مسألة Binary؟ دوس عليا!','Stuck on Binary? Tap me!'],
    ['عايز ألخصلك الجزء ده؟','Want a summary of this part?'],
    ['لو بتحل Exam، أنا هنا لو وقفت!','Taking an exam? I’m here if you get stuck!']];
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
#dg-box{border:3px solid #f97316;animation:dgglow .9s ease-in-out infinite alternate}
@keyframes dgglow{from{box-shadow:0 0 10px #f97316,0 0 22px #dc2626aa;border-color:#f97316}to{box-shadow:0 0 18px #fbbf24,0 0 38px #f97316cc;border-color:#fbbf24}}
@media(prefers-reduced-motion:reduce){#dg-box{animation:none}}
.dg-smoke{position:fixed;font-size:26px;z-index:207;pointer-events:none;animation:dgz 1s ease-out forwards}
#dg-btn i{position:absolute;top:-16px;left:8px;font:bold 16px sans-serif;color:#60a5fa;pointer-events:none;animation:dgz 2.4s ease-out infinite}
#dg-btn.awake i,#dg-btn.sit i{display:none}#dg-btn.awake{width:88px}
#dg-btn.sit{width:84px;left:calc(50% - 42px)}#dg-btn.sit .dg-art{animation:dgfl 2.4s ease-in-out infinite}
#dg-tip{position:fixed;left:70px;bottom:calc(142px + env(safe-area-inset-bottom,0px));max-width:220px;background:#1f2937;color:#f1f5f9;border:1px solid #f97316;border-radius:12px 12px 12px 2px;padding:7px 11px;font-size:.8rem;z-index:169;cursor:pointer}
#dg-tip[hidden]{display:none}
#dg-btn.nap{pointer-events:none}.nap .long *{pointer-events:visiblePainted}#dg-btn.peeking .lie.long{animation:none}.long .tip{animation:dgtl 4s ease-in-out infinite;transform-origin:334px 53px}.nap i{left:20px!important}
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
@keyframes dgbr{50%{transform:scaleY(1.07)}}@keyframes dgtl{0%,80%,100%{transform:none}86%{transform:rotate(-7deg)}93%{transform:rotate(4deg)}}@keyframes dgsh{30%{transform:rotate(-3deg)}70%{transform:rotate(2deg)}}@keyframes dgfire{to{transform:scale(1.25)}}@keyframes dggold{from{fill:#fde047;filter:drop-shadow(0 0 6px #fde047)}}@keyframes dgw{50%{transform:rotate(16deg)}}@keyframes dgw2{50%{transform:rotate(-16deg)}}@keyframes dgfl{50%{transform:translateY(-5px)}}@keyframes dgz{from{opacity:0;transform:translate(0,8px)}40%{opacity:1}to{opacity:0;transform:translate(14px,-14px)}}
@media(prefers-reduced-motion:reduce){.dg-art,.dg-art *,#dg-btn *{animation:none!important}}
</style>`);
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  const btn=el('button'),box=el('div'),log=el('div'),head=el('div'),title=el('b'),x=el('button',null,'×'),av=el('span'),name=el('div'),status=el('small'),redo=el('button',null,'↺'),form=el('form'),input=el('input'),send=el('button',null,'➤'),note=el('div'),fx=el('i',null,'Zzz'),img=el('span','dg-art'),tip=el('div');
  btn.id='dg-btn';btn.type='button';btn.append(img,fx);tip.id='dg-tip';tip.hidden=true;
  box.id='dg-box';box.hidden=true;box.setAttribute('role','dialog');head.id='dg-head';log.id='dg-log';x.type='button';redo.type='button';av.id='dg-av';name.id='dg-name';form.id='dg-form';input.id='dg-in';input.autocomplete='off';send.id='dg-send';note.id='dg-note';
  name.append(title,status);head.append(av,name,redo,x);form.append(input,send);box.append(head,log,form,note);document.body.append(box,btn,tip);
  const en=()=>typeof appState!=='undefined'&&appState.expLang==='en';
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
    title.textContent=en()?'Your smart assistant':'مساعدك الذكي';status.textContent=en()?'Online — replies instantly':'متاح الآن — يرد فوراً';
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
  // وهو صاحي: الشات فوق الشريط والتنين ساند عليه
  const perch=()=>{
    if(box.hidden)return;
    box.style.bottom=(innerHeight-navTop()+6)+'px';
    const n=seat();box.style.left=n.left+'px';box.style.right='auto';box.style.width=n.w+'px';
    const r=box.getBoundingClientRect(),w=r.width*(document.body.classList.contains('dg-mini')?.55:.72);
    btn.style.width=w+'px';btn.style.left=r.left+(r.width-w)/2+'px';btn.style.bottom=(innerHeight-r.top-10)+'px';
  };
  addEventListener('resize',perch);
  let timers=[];
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  const stop=()=>{timers.forEach(clearTimeout);timers=[]};
  const navTop=()=>{const n=document.querySelector('.floating-bottom-nav'),r=n&&n.getBoundingClientRect();return r&&r.width&&r.top>innerHeight/2?r.top:innerHeight-8};
  // مكان الشريط السفلي: التنين بياخد نفس عرضه وبيقعد على حرفه
  const seat=()=>{const n=document.querySelector('.floating-bottom-nav'),r=n&&n.getBoundingClientRect();
    return r&&r.width&&r.top>innerHeight/2?{left:r.left,w:r.width,bottom:innerHeight-r.top-6}:{left:8,w:Math.min(innerWidth-16,400),bottom:0}};
  function lay(){
    if(img.dataset.p!=='sleep')return;
    const n=seat(),w=n.w*(document.body.classList.contains('dg-mini')?.65:1);
    btn.style.width=w+'px';btn.style.left=n.left+(n.w-w)/2+'px';btn.style.bottom=n.bottom+'px';
    tip.style.left=n.left+'px';tip.style.bottom=(n.bottom+w*.24+6)+'px';
  }
  addEventListener('resize',lay);
  function pose(name,cls){img.dataset.p=name;btn.className=cls;btn.style.width=btn.style.left=btn.style.bottom='';lay()}
  let n=0;
  // نايم، وكل 40 ثانية يقول رسالة صغيرة
  function sleep(){
    stop();tip.hidden=true;pose('sleep','nap');
    later(function say(){
      if(!btn.hidden){tip.textContent=MESSAGES[n=(n+1+Math.floor(Math.random()*(MESSAGES.length-1)))%MESSAGES.length][en()?1:0];tip.dir=en()?'ltr':'rtl';tip.hidden=false;btn.classList.add('peeking');later(()=>{tip.hidden=true;btn.classList.remove('peeking')},5000)}
      later(say,30000+Math.random()*15000);
    },30000+Math.random()*15000);
  }
  function smoke(){const r=btn.getBoundingClientRect(),m=el('div','dg-smoke','💨');m.style.left=r.left+r.width/2+'px';m.style.top=r.top+'px';document.body.appendChild(m);setTimeout(()=>m.remove(),1000)}
  function close(){
    cancelOpen();
    if(box.hidden||btn.hidden){box.hidden=true;return sleep()}
    const from=btn.getBoundingClientRect();
    box.hidden=true;sleep();
    if(!still())fly(from,-1,450,0);
  }
  /* ===== رسم التنين =====
     عايز تستخدم صورة/SVG أو Lottie بدل الرسم؟ غيّر drawDragon، أو حط العنصر
     مكان art جوه img (مثال Lottie: lottie.loadAnimation({container:img,path:'dragon.json'}))
     وبدّل الحالات حسب img.dataset.p : sleep / fly / sit */
  // x,y للرأس، ميل الرأس، 3 نقط للجسم، فتحة العين، فرد الجناح
  const POSE={sleep:[54,94,-.22, 150,66, 245,146, 374,104, 0,.05],
    fly:[120,48,-.1, 180,110, 270,20, 360,80, 1,1],
    sit:[200,50,0, 120,140, 330,140, 322,74, 1,.55]};
  const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
  function drawDragon(g,P,t){
    const[hx,hy0,tilt,ax,ay,bx,by,cx,cy,eye,wing]=P,C=COLORS;
    const br=Math.sin(t/700),hy=hy0+br*1.2,wag=Math.pow(Math.max(0,Math.sin(t/900)),8)*16*Math.sin(t/90);
    const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,Math.max(.1,r),0,7);g.fill()};
    const shape=(d,f,lw=1.5)=>{const q=new Path2D(d);g.fillStyle=f;g.fill(q);if(lw){g.lineWidth=lw;g.strokeStyle=C.line;g.lineJoin='round';g.stroke(q)}};
    const a=[hx+8,hy+12],d=[cx,cy-wag],N=70,S=[];
    for(let i=0;i<=N;i++){
      const f=i/N,u=1-f,q=[0,1].map(j=>u*u*u*a[j]+3*u*u*f*[ax,ay][j]+3*u*f*f*[bx,by][j]+f*f*f*d[j]);
      S.push({x:q[0],y:q[1],r:(15.5*(1-f*.8))*(1+br*.07*Math.sin(Math.PI*Math.min(1,f*2.2)))});
    }
    const wingAt=(s,dir,c)=>{const y=s.y-s.r*.6,L=30+wing*30,H=8+wing*36;
      shape(`M${s.x} ${y}Q${s.x+dir*L*.3} ${y-H*1.3} ${s.x+dir*L} ${y-H}Q${s.x+dir*L*.78} ${y-H*.55} ${s.x+dir*L*.82} ${y-H*.2}Q${s.x+dir*L*.55} ${y-H*.35} ${s.x+dir*L*.5} ${y+2}Q${s.x+dir*L*.3} ${y-H*.2} ${s.x} ${y+8}Z`,c)};
    wingAt(S[20],.8,C.body2);
    // شوك الضهر، وبعدين إطار الجسم، وبعدين التدرج
    for(let i=8;i<N-4;i+=5){const q=S[i];shape(`M${q.x-5} ${q.y-q.r*.7}L${q.x+2} ${q.y-q.r-7*(1-i/N)-3}L${q.x+6} ${q.y-q.r*.7}Z`,C.belly,1)}
    S.forEach(q=>dot(q.x,q.y,q.r+1.6,C.line));
    const gr=g.createLinearGradient(0,30,0,130);gr.addColorStop(0,C.body1);gr.addColorStop(1,C.body2);
    S.forEach(q=>dot(q.x,q.y,q.r,gr));
    for(let i=3;i<N-6;i++){const q=S[i];dot(q.x,q.y+q.r*.46,q.r*.46,i%4?C.belly:'#e8831c')}
    for(let i=7;i<N-8;i+=4){const q=S[i];g.strokeStyle='#7a0712aa';g.lineWidth=1;g.beginPath();g.arc(q.x,q.y-q.r*.35,q.r*.32,.2,2.9);g.stroke()}
    const e=S[N];shape(`M${e.x-2} ${e.y}q8 -18 22 -14q-8 5 -3 10q-7 0 -2 12q-9 -2 -17 -8Z`,C.fire1);
    [15,44].forEach(i=>{const q=S[i],y=q.y+q.r*.65;shape(`M${q.x-9} ${y+3}q0 -11 9 -11t9 11z`,gr);[-5,0,5].forEach(o=>dot(q.x+o,y+3,1.7,C.horn))});
    wingAt(S[25],1,gr);
    // رأس Chibi كبير بيبص للمستخدم
    g.save();g.translate(hx,hy);g.rotate(tilt);
    [-1,1].forEach(k=>{shape(`M${k*8} -20Q${k*14} -42 ${k*29} -43Q${k*21} -32 ${k*22} -14Z`,C.horn);shape(`M${k*22} -6L${k*39} -15L${k*33} -2L${k*38} 7L${k*21} 9Z`,C.fire1)});
    shape('M0 -26C20 -26 30 -12 28 3C26 18 14 22 0 22S-26 18 -28 3C-30 -12 -20 -26 0 -26Z',gr);
    g.fillStyle=C.body1;g.beginPath();g.ellipse(0,11,18,11,0,0,7);g.fill();
    [-6,6].forEach(x=>dot(x,8,1.8,C.line));
    g.strokeStyle=C.line;g.lineWidth=1.8;g.beginPath();g.moveTo(-9,15);g.quadraticCurveTo(0,20,9,15);g.stroke();
    const blink=eye>.5&&t%4200<130;
    [-12,12].forEach(x=>{
      if(eye>.5&&!blink){dot(x,-7,8.2,C.line);dot(x,-7,6.8,'#fff');dot(x,-6,4.8,'#f59e0b');dot(x,-6,2.8,'#140000');dot(x+2,-9,1.8,'#fff')}
      else{g.beginPath();g.moveTo(x-6,-7);g.quadraticCurveTo(x,-1,x+6,-7);g.stroke()}
    });
    shape('M-6 -24L0 -34L6 -24Z',C.belly,1);
    g.restore();
    // Zzz
    if(eye<.4)for(let i=0;i<3;i++){const f=(t/2600+i/3)%1;g.globalAlpha=Math.sin(Math.PI*f)*(1-eye*2.5);g.fillStyle=C.zzz;g.font=`bold ${9+f*10}px sans-serif`;g.strokeStyle='#0b1120';g.lineWidth=3;g.strokeText('Z',hx+14+f*30,hy-32-f*30);g.fillText('Z',hx+14+f*30,hy-32-f*30);g.globalAlpha=1}
  }
  let cur=POSE.sleep.slice(),anim=null,timersO=[];
  const art=el('canvas'),ag=art.getContext('2d');art.width=1000;art.height=325;img.append(art);
  (function idle(t){
    requestAnimationFrame(idle);
    if(btn.hidden||document.hidden)return;
    let to=POSE[img.dataset.p]||POSE.sit;
    if(btn.classList.contains('think'))to=mix(to,to.map((v,i)=>i===2?.22:v),1);
    cur=mix(cur,to,img.dataset.p==='fly'?.35:.14);
    ag.setTransform(2.5,0,0,2.5,0,0);ag.clearRect(0,0,400,130);drawDragon(ag,cur,t||0);
  })();
  const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  // دفعة نار سريعة حوالين إطار الشات
  function burst(){
    const r=box.getBoundingClientRect();
    for(let i=0;i<34;i++){
      const s=el('span','dg-spark'),side=i%3;
      s.style.left=(side===0?r.left+Math.random()*r.width:side===1?r.left:r.right)+'px';
      s.style.top=(side===0?r.top:r.top+Math.random()*r.height*.7)+'px';
      s.style.setProperty('--x',(Math.random()-.5)*50+'px');s.style.setProperty('--y',-20-Math.random()*50+'px');
      document.body.appendChild(s);setTimeout(()=>s.remove(),600);
    }
    // النفثة نفسها: من بُق التنين لحد الإطار
    const m=btn.getBoundingClientRect(),mx=m.left+m.width*.46,my=m.top+m.height*.5;
    for(let i=0;i<14;i++){
      const s=el('span','dg-spark');s.style.left=mx+'px';s.style.top=my+'px';s.style.animationDelay=i*12+'ms';s.style.animationFillMode='both';
      s.style.setProperty('--x',r.left+Math.random()*r.width-mx+'px');s.style.setProperty('--y',r.top+Math.random()*30-my+'px');
      document.body.appendChild(s);setTimeout(()=>s.remove(),800);
    }
  }
  // طيران ولفة من المكان القديم للمكان الحالي
  function fly(from,dir,duration,delay){
    const to=btn.getBoundingClientRect(),dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2,k=from.width/to.width;
    anim=btn.animate([{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(0deg)`},
      {transform:`translate(${dx*.45}px,${dy*.45-70}px) scale(.75) rotate(${200*dir}deg)`,offset:.55},
      {transform:`translate(0,0) scale(1) rotate(${360*dir}deg)`}],{duration,delay,easing:'cubic-bezier(.4,0,.2,1)',fill:'backwards'});
  }
  const cancelOpen=()=>{timersO.forEach(clearTimeout);timersO=[];if(anim)anim.cancel();box.style.visibility=''};
  function open(){
    cancelOpen();stop();tip.hidden=true;
    const from=btn.getBoundingClientRect();
    start();box.hidden=false;
    pose('fly','awake');perch();               // أ) يصحى ويفرد جناحاته
    if(still()){pose('sit','sit');return perch()}
    box.style.visibility='hidden';
    fly(from,1,300,100);                       // ب) قفزة ولفة
    timersO.push(setTimeout(()=>{              // ج) النار تكشف الشات
      box.style.visibility='';burst();
      box.animate([{clipPath:'circle(0% at 50% 0%)',filter:'brightness(2.2)'},{clipPath:'circle(150% at 50% 0%)',filter:'none'}],{duration:220,easing:'ease-out'});
    },400),setTimeout(()=>{pose('sit','sit');perch()},620)); // د) يستقر فوق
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
body.dg-mini #dg-btn{width:64px}body.dg-mini #dg-btn.awake{width:56px}body.dg-mini #dg-btn.sit{width:60px;left:calc(50% - 30px)}body.dg-mini #dg-tip{left:50px;bottom:calc(126px + env(safe-area-inset-bottom,0px))}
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
  size.onclick=()=>{mini=!mini;try{localStorage.setItem('it101-dragon-mini',mini?'1':'0')}catch(e){}label();perch();lay()};
  const settings=document.getElementById('settings-menu');
  if(settings){settings.appendChild(size);document.getElementById('btn-settings').addEventListener('click',label);document.getElementById('btn-lang').addEventListener('click',()=>setTimeout(label))}
  label();
  // مزاج التنين بعد تسليم الامتحان
  function mood(pct){
    const old=document.getElementById('dg-mood');if(old)old.remove();
    const good=pct>=70,m=el('div'),i=el('span','dg-art');m.id='dg-mood';m.dir=en()?'ltr':'rtl';const mc=el('canvas');mc.width=400;mc.height=130;drawDragon(mc.getContext('2d'),POSE[good?'sit':'sleep'],0);i.append(mc);i.dataset.p=good?'fly':'sleep';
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
  document.head.insertAdjacentHTML('beforeend',`<style>
#dg-btn{filter:drop-shadow(0 0 10px #f9731699);z-index:206}#dg-btn img{display:block;width:100%}
#dg-btn.nap{pointer-events:auto}#dg-btn.sit{pointer-events:none}#dg-btn.sit .dg-art{animation:none}
#dg-btn [data-p=sleep] .perch,#dg-btn .dg-art:not([data-p=sleep]) .sleep{display:none}
.dg-art .sleep{animation:dgbr 3.5s ease-in-out infinite;transform-origin:50% 100%}
@keyframes dgbr{50%{transform:scaleY(1.04)}}
#dg-btn i{top:-8px;left:38%!important;font-size:22px;text-shadow:0 0 8px #3b82f6}
body:has(#dg-box:not([hidden])) .floating-bottom-nav{visibility:visible!important}
#dg-box{height:min(58vh,500px);max-height:max(300px,calc(100% - 270px));background:#0f1730;color:#e5e7eb;border:3px solid #f97316}
#dg-head{background:#141d3a}#dg-av{background:#7f1d1d url(img/dragon/face.webp) center/cover;border:2px solid #f59e0b}
.dg-m,.dg-q{background:#222d4d;color:#f1f5f9;border-color:#3b4770}.dg-me{background:#991b1b}
#dg-form,#dg-note{background:#0f1730;border-color:#2b365c;color:#94a3b8}#dg-in{background:#16203f;color:#f1f5f9;border-color:#3b4770}
#dg-send{background:#2563eb;color:#fff}
#dg-show{position:fixed;inset:0;z-index:230;overflow:hidden;touch-action:none}
#dg-show img{position:absolute;left:0;filter:drop-shadow(0 0 18px #f97316aa)}
#dg-show b{position:absolute;left:16%;font:900 48px sans-serif;color:#fbbf24}
#dg-show span{position:absolute;inset:0;opacity:0;background:linear-gradient(#0000,#f97316 25%,#fde047 50%,#dc2626 75%,#0000)}
#dg-btn,#dg-btn.nap,#dg-show img{filter:drop-shadow(0 5px 4px #000a)}
#dg-btn.nap{z-index:1001}#dg-show{z-index:1002;pointer-events:auto}
#dg-btn,#dg-btn.nap,#dg-btn.sit{pointer-events:none;filter:drop-shadow(0 5px 4px #000a)}
#dg-btn .dg-art canvas{display:block;width:100%}#dg-btn .dg-art{animation:none;position:relative}
#dg-btn.nap .dg-art::after{content:'';position:absolute;left:0;right:0;bottom:0;height:48%;pointer-events:auto}
#dg-btn.nap i{top:34%;left:16%!important}
</style>`);
  (function(){const c=el('canvas');c.width=c.height=92;const g=c.getContext('2d');g.scale(1.15,1.15);g.translate(-160,-6);drawDragon(g,POSE.sit,500);
    av.style.backgroundImage=`url(${c.toDataURL()})`})();
  document.head.insertAdjacentHTML('beforeend',`<style>
:root{--dg-fire1:${COLORS.fire1};--dg-fire2:${COLORS.fire2}}
#dg-btn i{display:none}#dg-btn .dg-art canvas,#dg-mood canvas{display:block;width:100%}
#dg-btn.nap .dg-art::after{height:55%}
#dg-av{background-color:#16203f}
#dg-box{border:2px solid var(--dg-fire1);animation:dgframe .8s ease-in-out infinite alternate}
@keyframes dgframe{from{box-shadow:0 0 8px var(--dg-fire1),0 0 18px #dc262688}to{box-shadow:0 0 14px var(--dg-fire2),0 0 30px var(--dg-fire1)}}
#dg-tip{background:#0f1730e6;border:1.5px solid var(--dg-fire1);box-shadow:0 0 10px #f9731699;border-radius:14px 14px 14px 3px;z-index:1001}
.dg-spark{position:fixed;z-index:1003;width:16px;height:22px;border-radius:50% 50% 50% 50%/65% 65% 35% 35%;pointer-events:none;background:radial-gradient(#fff7ae,var(--dg-fire2) 35%,var(--dg-fire1) 65%,#dc262600);animation:dgspark .55s ease-out forwards}
@keyframes dgspark{to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
@media(prefers-reduced-motion:reduce){#dg-box{animation:none}}
</style>`);
  sleep();hide();
})();
