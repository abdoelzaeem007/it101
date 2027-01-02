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
  // رسومات التنين (img/dragon)
  const pic=(n,c)=>`<img class="${c||n}" src="img/dragon/${n}.webp" alt="" draggable="false">`;
  ['wake','fire','perch'].forEach(n=>new Image().src=`img/dragon/${n}.webp`);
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
    const r=box.getBoundingClientRect(),w=r.width*(document.body.classList.contains('dg-mini')?.65:1);
    btn.style.width=w+'px';btn.style.left=r.left+(r.width-w)/2+'px';btn.style.bottom=(innerHeight-r.top-16)+'px';
  };
  addEventListener('resize',perch);
  let timers=[];
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  const stop=()=>{timers.forEach(clearTimeout);timers=[]};
  const navTop=()=>{const n=document.querySelector('.floating-bottom-nav'),r=n&&n.getBoundingClientRect();return r&&r.width&&r.top>innerHeight/2?r.top:innerHeight-8};
  // مكان الشريط السفلي: التنين بياخد نفس عرضه وبيقعد على حرفه
  const seat=()=>{const n=document.querySelector('.floating-bottom-nav'),r=n&&n.getBoundingClientRect();
    return r&&r.width&&r.top>innerHeight/2?{left:r.left,w:r.width,bottom:innerHeight-r.top-10}:{left:8,w:Math.min(innerWidth-16,400),bottom:0}};
  function lay(){
    if(img.dataset.p!=='sleep')return;
    const n=seat(),w=n.w*(document.body.classList.contains('dg-mini')?.65:1);
    btn.style.width=w+'px';btn.style.left=n.left+(n.w-w)/2+'px';btn.style.bottom=n.bottom+'px';
    tip.style.left=n.left+'px';tip.style.bottom=(n.bottom+w*.3+6)+'px';
  }
  addEventListener('resize',lay);
  function pose(name,cls){img.dataset.p=name;btn.className=cls;btn.style.width=btn.style.left=btn.style.bottom='';lay()}
  const TIPS=[['محتاج مساعدة؟ 🐉','Need help? 🐉'],['مش عارف حاجة في الموقع؟ دوس عليا!','Lost on the site? Tap me!'],['لو بتحل Exam ومش عارف حاجة في الموقع، أنا هنا 🔥','Taking an exam? I can help with the site 🔥'],['عايز توصل للملخصات؟ دوس عليا 📚','Want the summaries? Tap me 📚'],['عايز المحاضرات؟ أنا أوديك 📑','Looking for the lectures? 📑']];
  let n=0;
  // نايم، وكل 40 ثانية يقول رسالة صغيرة
  function sleep(){
    stop();tip.hidden=true;pose('sleep','nap');
    later(function say(){
      if(!btn.hidden){tip.textContent=TIPS[n++%TIPS.length][en()?1:0];tip.dir=en()?'ltr':'rtl';tip.hidden=false;btn.classList.add('peeking');later(()=>{tip.hidden=true;btn.classList.remove('peeking')},5000)}
      later(say,30000+Math.random()*15000);
    },12000);
  }
  function smoke(){const r=btn.getBoundingClientRect(),m=el('div','dg-smoke','💨');m.style.left=r.left+r.width/2+'px';m.style.top=r.top+'px';document.body.appendChild(m);setTimeout(()=>m.remove(),1000)}
  function close(){
    if(stopShow)stopShow();
    if(box.hidden||btn.hidden){box.hidden=true;return sleep()}
    // الإغلاق: شوية دخان ويرجع ينام
    smoke();box.hidden=true;sleep();
  }
  // تنين مرسوم بالكود بمفاصل: راس ورقبة وفك وجناحين وديل
  const POSE={ // راس x,y,زاوية, اتجاه, فك, عين, جناح, ارتفاع
    sleep:[108,170,-.06,1,0,0,0,0],wake:[112,66,.08,1,.12,1,.85,14],
    fire:[168,74,-.06,-1,1,1,1,14],perch:[108,148,-.28,1,.08,1,.4,4]};
  function drawDragon(g,P,t){
    let[hx,hy,ha,face,jaw,eye,wg,up]=P;
    const br=Math.sin(t/650),INK='#3d0508';
    hy+=br*(eye<.5?1.2:2.5);wg+=Math.sin(t/420)*.07*wg;
    const grad=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
    const shape=(d,fill,lw=1.4,line=INK)=>{const p=new Path2D(d);g.fillStyle=fill;g.fill(p);if(lw){g.lineWidth=lw;g.strokeStyle=line;g.lineJoin='round';g.stroke(p)}return p};
    const bez=(c,f)=>{const u=1-f;return[0,1].map(j=>u*u*u*c[0][j]+3*u*u*f*c[1][j]+3*u*f*f*c[2][j]+f*f*f*c[3][j])};
    // أنبوبة متدرجة (رقبة وديل) بحراشف وشوك وبطن
    function tube(c,r0,r1,spike,belly){
      const A=[],B=[],M=[],N=26,S=[];
      for(let i=0;i<=N;i++){const f=i/N,p=bez(c,f),q=bez(c,Math.min(1,f+.01)),o=bez(c,Math.max(0,f-.01)),a=Math.atan2(q[1]-o[1],q[0]-o[0]),r=r0+(r1-r0)*f,nx=-Math.sin(a),ny=Math.cos(a);
        const s=nx*spike>0?-1:1,k=(ny<0?1:-1)*spike;S.push({p,a,r,nx:nx*k,ny:ny*k});A.push([p[0]+nx*r,p[1]+ny*r]);B.unshift([p[0]-nx*r,p[1]-ny*r])}
      S.forEach((s,i)=>{if(i%2||i<1||i>N-2)return;const{p,r,nx,ny,a}=s,h=r*.75+4,tx=Math.cos(a)*5,ty=Math.sin(a)*5;
        shape(`M${p[0]+nx*r*.7-tx} ${p[1]+ny*r*.7-ty}L${p[0]+nx*(r+h)+tx} ${p[1]+ny*(r+h)+ty}L${p[0]+nx*r*.7+tx} ${p[1]+ny*r*.7+ty}Z`,'#ff9d1e',.9)});
      const body=shape('M'+A.concat(B).join('L')+'Z',grad(0,c[3][1]-30,0,c[0][1]+30,'#ff4a2a','#c4121c','#6d0610'));
      g.save();g.clip(body);scales(body);
      if(belly){S.forEach(s=>M.push([s.p[0]-s.nx*s.r*.15,s.p[1]-s.ny*s.r*.15]));
        const E=S.map(s=>[s.p[0]-s.nx*s.r*1.05,s.p[1]-s.ny*s.r*1.05]);
        shape('M'+M.concat(E.slice().reverse()).join('L')+'Z',grad(0,60,0,190,'#ffd978','#f28a1e'),.8,'#a34a0c');
        g.strokeStyle='#a34a0c';g.lineWidth=.9;S.forEach((s,i)=>{g.beginPath();g.moveTo(...M[i]);g.lineTo(...E[i]);g.stroke()})}
      g.restore();
    }
    function scales(){
      g.lineWidth=.8;
      for(let y=20,row=0;y<195;y+=5.5,row++)for(let x=20+(row%2)*4;x<400;x+=8){
        g.strokeStyle='#5a0309aa';g.beginPath();g.arc(x,y,4.2,.1,3.04);g.stroke();
        g.strokeStyle='#ff8a5a55';g.beginPath();g.arc(x,y-1,3,.5,2.4);g.stroke()}
    }
    function wing(x,y,dir,dim){
      const m=(a,b)=>a+(b-a)*wg,W=[x+dir*m(52,48),m(y-26,y-92)],
        T=[[x+dir*m(130,138),m(y+6,y-88)],[x+dir*m(118,122),m(y+30,y-34)],[x+dir*m(86,84),m(y+38,y-4)],[x+dir*m(40,36),m(y+30,y+14)]];
      let d=`M${x} ${y}Q${x+dir*16} ${W[1]+6} ${W}L${T[0]}`;
      for(let i=1;i<4;i++)d+=`Q${(T[i-1][0]+T[i][0])/2-dir*9} ${(T[i-1][1]+T[i][1])/2-13*wg-3} ${T[i]}`;
      d+=`Q${x+dir*18} ${y+6} ${x} ${y+16}Z`;
      shape(d,grad(x,W[1],x+dir*90,y+30,dim?'#7c0a12':'#e0241c',dim?'#b8330f':'#ff7a18',dim?'#5c070d':'#9b0d14'),1.6);
      g.lineCap='round';
      const bone=(a,b,w)=>{g.strokeStyle=INK;g.lineWidth=w+2;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.strokeStyle=dim?'#8e1016':'#d52a20';g.lineWidth=w;g.stroke()};
      T.slice(0,3).forEach(q=>bone(W,q,2.4));bone([x,y],W,7);
      shape(`M${W[0]-4} ${W[1]}Q${W[0]+dir*3} ${W[1]-18} ${W[0]+dir*16} ${W[1]-13}Q${W[0]+dir*5} ${W[1]-9} ${W[0]+4} ${W[1]+2}Z`,'#ffd27a',1);
    }
    function leg(x,y,front,dim){
      const c=dim?'#7e0a12':'#c9161c';
      shape(front?`M${x} ${y}C${x+30} ${y-6} ${x+34} ${y+30} ${x+12} ${182}L${x-34} 180Q${x-42} 190 ${x-28} 190L${x+6} 190Q${x-14} ${y+26} ${x} ${y}Z`
        :`M${x} ${y}C${x+46} ${y-14} ${x+62} ${y+30} ${x+30} 184L${x-18} 183Q${x-26} 190 ${x-14} 190L${x+20} 190Q${x-26} ${y+22} ${x} ${y}Z`,grad(0,y,0,190,dim?c:'#ef2f22','#6d0610'));
      const cx=front?x-31:x-16;
      [0,10,20].forEach(o=>shape(`M${cx+o} 184Q${cx+o-9} 184 ${cx+o-9} 193Q${cx+o-3} 188 ${cx+o+5} 190Z`,'#ffe2a8',.8));
    }
    const bx=232,by=156-up;
    wing(bx-4,by-26,1,true);
    if(face<0||wg>.5){g.save();wing(bx-34,by-24,-1,true);g.restore()}
    const sw=Math.sin(t/900)*7;
    tube([[286,164],[372,138+sw],[424,196],[318,184]],22,2,1);
    shape(`M318 184l-22-13 5 11-18 2 18 6-6 9z`,'#ff8a1a',1.2);
    leg(196,by,true,true);
    const body=shape(`M${bx-58} ${by-14}C${bx-30} ${by-52-br*2} ${bx+62} ${by-42-br*2} ${bx+78} ${by+4}C${bx+84} 192 ${bx-56} 196 ${bx-66} ${by+12}Z`,grad(0,by-46,0,190,'#ff4a2a','#c4121c','#5c050d'));
    g.save();g.clip(body);scales();g.restore();
    const hd=face<0?-1:1,nx=hx+24*hd,low=hy>130;
    tube([[bx-34,by+6],[bx-96,low?by+2:by-10],low?[nx+34,hy-34]:[nx+46*hd+(hd<0?40:0),hy+36],[nx,hy]],27,13,1,true);
    head();
    leg(bx+22,by+2,false,false);
    wing(bx+6,by-24,1,false);
    leg(164,by+6,true,false);
    function head(){
      g.save();g.translate(hx,hy);g.scale(Math.abs(face)<.15?.15*hd:face,1);g.rotate(ha);g.scale(1.12,1.12);
      [['M14 -14Q44 -34 74 -30Q46 -20 28 -4Z','#b0641c'],['M4 -17Q26 -48 58 -54Q34 -34 20 -11Z','#f0b85a']].forEach(a=>shape(a[0],grad(0,-50,30,0,'#ffe6a8',a[1]),1.3));
      shape('M18 -8L46 -12L30 -1L52 4L29 7L44 20L14 13Z','#ff7a14',1);
      g.save();g.translate(6,6);g.rotate(-jaw*.5);
      shape('M8 -2L-46 2Q-50 9 -40 11Q-14 18 10 12Z','#a80f18');
      if(jaw>.3)shape('M6 -1L-40 3Q-18 10 6 6Z','#ffb02e',0);
      [-40,-30,-20].forEach(x=>shape(`M${x} 3l3 -7 3 7z`,'#fff4d6',.6));
      [-24,-8].forEach(x=>shape(`M${x} 13l8 9 2 -9z`,'#ff9d1e',.8));
      g.restore();
      g.save();g.rotate(jaw*.14);
      const skull=shape('M22 -4C20 -22 2 -24 -10 -18Q-22 -10 -38 -11Q-54 -14 -58 -2Q-58 7 -48 8L-8 10Q12 16 22 -4Z',grad(0,-22,0,12,'#ff5a30','#d4161c','#8d0912'));
      g.save();g.clip(skull);g.strokeStyle='#5a030988';for(let x=-44;x<22;x+=7)for(let y=-18;y<8;y+=6){g.beginPath();g.arc(x+(y&2),y,3.4,.1,3);g.stroke()}g.restore();
      [-46,-36,-25,-15].forEach(x=>shape(`M${x} 8l2.5 7 3.5 -6z`,'#fff4d6',.6));
      shape('M-16 -17L-6 -27L-2 -18L10 -29L11 -17L24 -22L18 -9Z','#ff9d1e',1);
      shape('M-53 -8l4 -8 3 7z','#ffd27a',.8);
      g.fillStyle=INK;g.beginPath();g.ellipse(-49,-4,3,1.8,.4,0,7);g.fill();
      if(eye>.5){g.shadowColor='#ffd21e';g.shadowBlur=9;shape('M-19 -8Q-11 -17 -1 -12Q-9 -4 -19 -8Z','#ffe23a',1);g.shadowBlur=0;shape('M-10 -14q3 4 0 8q-3 -4 0 -8z','#1a0000',0)}
      else{g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-19,-9);g.quadraticCurveTo(-10,-4,-1,-11);g.stroke()}
      shape('M-25 -12Q-10 -23 6 -15Q-10 -17 -25 -12Z','#7e0a12',.8);
      g.restore();g.restore();
    }
  }
  const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
  // الاستيقاظ ← نفث النار ← ظهور المساعد
  let stopShow=null,cur=POSE.sleep.slice();
  const art=el('canvas'),ag=art.getContext('2d');art.width=880;art.height=462;
  img.append(art);
  (function idle(t){
    requestAnimationFrame(idle);
    if(btn.hidden||stopShow)return;
    let to=POSE[img.dataset.p==='sleep'?'sleep':'perch'];
    if(btn.classList.contains('peeking'))to=mix(to,POSE.wake,.35).map((v,i)=>i===5?1:v);
    if(btn.classList.contains('think'))to=to.map((v,i)=>i===2?v+.35:i===1?v-12:v);
    cur=mix(cur,to,.07);
    ag.setTransform(2.2,0,0,2.2,0,0);ag.clearRect(0,0,400,210);drawDragon(ag,cur,t||0);
  })();
  function fireShow(done){
    const W=innerWidth,H=innerHeight,n=seat(),k=n.w/400,top=H-n.bottom-210*k,dpr=Math.min(devicePixelRatio||1,2);
    const cv=el('canvas'),g=cv.getContext('2d'),parts=[];cv.id='dg-show';cv.width=W*dpr;cv.height=H*dpr;document.body.appendChild(cv);
    let t0=0,last=0,raf=0,shown=false,P=cur.slice();
    const show=()=>{if(shown)return;shown=true;box.style.visibility='';box.animate([{clipPath:'circle(0% at 70% 100%)',filter:'brightness(2.5) saturate(3)'},{clipPath:'circle(150% at 70% 100%)',filter:'none'}],{duration:900,easing:'ease-out'})};
    const end=()=>{cancelAnimationFrame(raf);clearTimeout(guard);cv.remove();show();cur=P;stopShow=null;done()};
    function frame(now){
      if(!t0)t0=last=now;
      const t=now-t0,dt=Math.min(40,now-last);last=now;
      // 0 يصحى، 1200 ياخد نفس، 1600 ينفخ، 3000 القائمة، 4200 ينتقل فوقها
      const to=t<1200?POSE.wake:t<1600?[150,56,.35,-1,.2,1,1,16]:POSE.fire;
      const face=P[3];P=mix(P,to,1-Math.exp(-dt/(t<1200?280:150)));
      if(t>1200)P[3]=face+(to[3]-face)*(1-Math.exp(-dt/90));
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
      g.fillStyle='rgba(5,10,24,'+.5*Math.min(1,t/500)+')';g.fillRect(0,0,W,H);
      g.save();g.translate(n.left,top);g.scale(k,k);drawDragon(g,P,t);g.restore();
      const a=P[2],mx=n.left+(P[0]+56*Math.cos(a))*k,my=top+(P[1]-56*Math.sin(a)+8)*k;
      if(t>1600&&t<3700)for(let i=0;i<dt*.8;i++){
        const d=-.3+(Math.random()-.5)*.55+Math.sin(t/180)*.18,v=(.2+Math.random()*.25)*k;
        parts.push({x:mx,y:my,vx:Math.cos(d)*v,vy:Math.sin(d)*v,t:0,life:500+Math.random()*450,s:(4+Math.random()*9)*k});
      }
      g.globalCompositeOperation='lighter';
      for(let i=parts.length-1;i>=0;i--){
        const p=parts[i];p.t+=dt;const f=p.t/p.life;
        if(f>=1){parts.splice(i,1);continue}
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=.00025*dt;
        const R=p.s*(.5+f*3),c=f<.18?'255,235,150':f<.45?'255,150,20':f<.75?'230,60,8':'120,15,10',q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,R);
        q.addColorStop(0,'rgba('+c+','+(1-f)*.75+')');q.addColorStop(1,'rgba('+c+',0)');
        g.fillStyle=q;g.beginPath();g.arc(p.x,p.y,R,0,7);g.fill();
      }
      g.globalCompositeOperation='source-over';
      if(t>3000)show();
      if(t<4300)raf=requestAnimationFrame(frame);else end();
    }
    const guard=setTimeout(end,6000);
    cv.onclick=e=>{e.stopPropagation();end()}; // دوسة = تخطي
    stopShow=end;raf=requestAnimationFrame(frame);
  }
  function open(){
    stop();tip.hidden=true;pose('fly','awake');
    start();box.hidden=false;perch();
    const sit=()=>{btn.style.visibility='';pose('fly','sit');perch()};
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return sit();
    box.style.visibility='hidden';btn.style.visibility='hidden';
    fireShow(sit);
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
    const good=pct>=70,m=el('div'),i=el('span','dg-art');m.id='dg-mood';m.dir=en()?'ltr':'rtl';i.innerHTML=good?pic('wake'):pic('sleep','x');i.dataset.p=good?'fly':'sleep';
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
  sleep();hide();
})();
