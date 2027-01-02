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
  const svg='<svg viewBox="0 0 64 64" aria-hidden="true"><path class="dw l" d="M22 34C6 16 3 30 5 40c6-4 10-2 17 2z" fill="#991b1b"/><path class="dw r" d="M42 34c16-18 19-4 17 6-6-4-10-2-17 2z" fill="#991b1b"/><path d="M22 16l-4-12 11 8zM42 16l4-12-11 8z" fill="#fbbf24"/><ellipse cx="32" cy="44" rx="14" ry="15" fill="#dc2626"/><ellipse cx="32" cy="48" rx="8" ry="10" fill="#fca5a5"/><circle cx="32" cy="24" r="16" fill="#ef4444"/><g class="eyes"><circle cx="25" cy="21" r="4" fill="#fff"/><circle cx="39" cy="21" r="4" fill="#fff"/><circle cx="26" cy="22" r="2" fill="#111"/><circle cx="38" cy="22" r="2" fill="#111"/></g><ellipse cx="32" cy="32" rx="9" ry="6" fill="#dc2626"/><circle cx="29" cy="31" r="1.4" fill="#7f1d1d"/><circle cx="35" cy="31" r="1.4" fill="#7f1d1d"/></svg>';
  document.head.insertAdjacentHTML('beforeend',`<style>
#dg-btn{position:fixed;left:12px;bottom:calc(100px + env(safe-area-inset-bottom,0px));width:68px;height:68px;border:0;background:none;padding:0;cursor:pointer;z-index:150;animation:dgf 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(220,38,38,.5))}
#dg-btn svg{width:100%}#dg-btn i{position:absolute;top:-8px;right:-6px;font-style:normal;font-size:20px;opacity:0;pointer-events:none}
#dg-btn.fire i,#dg-btn.sleep i{opacity:1;animation:dgp .8s ease-out infinite}
.dw{animation:dgw 1s ease-in-out infinite;transform-origin:22px 38px}.dw.r{transform-origin:42px 38px;animation-name:dgw2}
.eyes{transform-origin:32px 21px;animation:dgb 4s infinite}#dg-btn.sleep .eyes{animation:none;transform:scaleY(.12)}#dg-btn.sleep .dw{animation:none}
#dg-box{position:fixed;left:10px;right:10px;max-width:380px;bottom:calc(174px + env(safe-area-inset-bottom,0px));max-height:min(60vh,460px);display:flex;flex-direction:column;background:#111827;color:#f1f5f9;border:2px solid #dc2626;border-radius:16px;z-index:160;box-shadow:0 14px 40px rgba(0,0,0,.5);overflow:hidden}
#dg-box[hidden],#dg-btn[hidden]{display:none}
#dg-head{display:flex;justify-content:space-between;align-items:center;background:#dc2626;color:#fff;padding:8px 14px;font-weight:bold}
#dg-head button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}
#dg-log{overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px}
#dg-log>*{flex:none}.dg-m{background:#1f2937;border-radius:12px;padding:8px 12px;white-space:pre-line;font-size:.9rem}.dg-me{background:#7f1d1d}
.dg-q,.dg-go{background:transparent;color:inherit;border:1px solid #ef4444;border-radius:20px;padding:7px 12px;font:inherit;font-size:.85rem;cursor:pointer;text-align:start}
.dg-go{background:#dc2626;color:#fff;align-self:flex-start}.dg-h{font-size:.75rem;color:#fca5a5;margin-top:4px}
@keyframes dgf{50%{transform:translateY(-7px)}}@keyframes dgw{50%{transform:rotate(18deg)}}@keyframes dgw2{50%{transform:rotate(-18deg)}}@keyframes dgb{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes dgp{from{transform:translateY(4px) scale(.7)}to{transform:translateY(-10px) scale(1.2)}}
@media(prefers-reduced-motion:reduce){#dg-btn,#dg-btn *{animation:none!important}}
</style>`);
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  const btn=el('button'),box=el('div'),log=el('div'),head=el('div'),title=el('span'),x=el('button',null,'×'),fx=el('i');
  btn.id='dg-btn';btn.type='button';btn.innerHTML=svg;btn.appendChild(fx);
  box.id='dg-box';box.hidden=true;box.setAttribute('role','dialog');head.id='dg-head';log.id='dg-log';x.type='button';
  head.append(title,x);box.append(head,log);document.body.append(box,btn);
  const en=()=>appState.expLang==='en';
  function menu(){
    QA.forEach(([ar,e,items])=>{
      log.appendChild(el('div','dg-h',en()?e:ar));
      items.forEach(q=>{const b=el('button','dg-q',en()?q[1]:q[0]);b.type='button';b.onclick=()=>ask(q);log.appendChild(b)});
    });
  }
  function start(){
    log.textContent='';box.dir=en()?'ltr':'rtl';
    title.textContent=en()?'🐉 IT Dragon':'🐉 تنين الآي تي';x.setAttribute('aria-label',en()?'Close':'إغلاق');
    log.appendChild(el('div','dg-m',en()?'Hi! I’m the IT Dragon 🔥 Ask me about the platform:':'أهلاً! أنا تنين الآي تي 🔥 اسألني عن المنصة:'));
    menu();log.scrollTop=0;
  }
  function ask(q){
    const me=el('div','dg-m dg-me',en()?q[1]:q[0]),wait=el('div','dg-m','💨 …');
    log.append(me,wait);me.scrollIntoView({block:'start'});
    setTimeout(()=>{
      wait.textContent=en()?q[3]:q[2];
      if(q[4]){const g=el('button','dg-go',en()?'Take me there 🐉':'وديني هناك 🐉');g.type='button';g.onclick=e=>{e.stopPropagation();close();q[4]()};log.appendChild(g)}
      const m=el('button','dg-q',en()?'↩️ Other questions':'↩️ أسئلة تانية');m.type='button';m.onclick=start;log.appendChild(m);
      log.scrollTop+=me.getBoundingClientRect().top-log.getBoundingClientRect().top-8;
    },500);
  }
  let t;
  function wake(){btn.classList.remove('sleep');fx.textContent='';clearTimeout(t);t=setTimeout(()=>{if(box.hidden){btn.classList.add('sleep');fx.textContent='💤'}},20000)}
  function close(){box.hidden=true;wake()}
  btn.setAttribute('aria-label','تنين الآي تي');
  btn.onclick=()=>{if(!box.hidden)return close();wake();fx.textContent='🔥';btn.classList.add('fire');setTimeout(()=>btn.classList.remove('fire'),900);start();box.hidden=false};
  x.onclick=close;
  // يستخبى في الملخصات والمحاضرات ووضع التركيز والقائمة
  const hide=()=>{const c=document.body.classList,h=c.contains('sum-page')||c.contains('lec-page')||c.contains('focus')||!!document.querySelector('.nav-tabs.open');if(btn.hidden!==h)btn.hidden=h;if(h)box.hidden=true};
  new MutationObserver(hide).observe(document.body,{attributes:true,attributeFilter:['class']});
  const nav=document.querySelector('.nav-tabs');if(nav)new MutationObserver(hide).observe(nav,{attributes:true,attributeFilter:['class']});
  hide();wake();
})();
