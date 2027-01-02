
(function(){
  const EN={
  'إنشاء وتطوير':'Created and developed by',
  'الملخصات الدراسية':'Summaries','المحاضرات':'Lectures',
  'IT101 — أساسيات تكنولوجيا المعلومات':'IT101 — IT Fundamentals',
  'جامعة أسيوط الأهلية • بنك الأسئلة الشامل (241 سؤال)، مختبر البوابات، البطاقات التعليمية والملخصات':'Assiut National University • Question bank (241 questions), logic gates lab, flashcards and summaries',
  '📊 تقدمي':'📊 My progress','العد التنازلي للامتحان النهائي':'Final exam countdown','الاثنين 11 يناير 2027، الساعة 11:15 ص':'Monday, 11 January 2027, 11:15 AM',
  'ميعاد الامتحان جه، بالتوفيق':'Exam time. Good luck!','يوم':'Days','ساعة':'Hours','دقيقة':'Minutes','ثانية':'Seconds','أ−':'A−','أ+':'A+','حجم الخط':'Text size',
  'امتحان تجريبي':'Mock exam','خريطة المادة':'Course map','Practice Mode (شرح فوري)':'Practice Mode (instant explanations)',
  'خروج من وضع التركيز':'Exit focus mode','اختصار: اضغط 1 – 4 لاختيار الإجابة':'Shortcut: press 1 – 4 to choose an answer',
  'الرئيسية':'Home','المذاكرة':'Study','الامتحان':'Exam','الملخصات':'Summaries','المزيد':'More',
  'هل أنت مستعد للامتحان؟':'Ready for the exam?','اختار عدد الأسئلة والمحاور اللي عايز تمتحن فيها.':'Choose the number of questions and the topics.',
  'عدد الأسئلة':'Number of questions','المحاور':'Topics','تحديد / إلغاء الكل':'Select / clear all','امتحني في أخطائي بس':'Only my mistakes',
  'افتح التدريب الحر':'Open free practice','أيوه، ابدأ الامتحان':'Yes, start the exam','لسه، رجوع':'Not yet, go back',
  'مفيش أخطاء في المحاور المختارة':'No mistakes in the selected topics',
  'ذاكر النقاط: اقرأ السؤال وخمّن، ثم افتحه لتشوف الإجابة والشرح. بعدها اختبر نفسك.':'Read each question, guess, then open it to see the answer and explanation. Then test yourself.',
  'اختبر نفسك في المحور':'Test yourself on this topic','رجوع للخريطة':'Back to the map',
  '🚩 راجعه بعدين':'🚩 Flag for later','🚩 متعلّم للمراجعة (إلغاء)':'🚩 Flagged (remove)',
  'نتيجتك':'Your score','أضعف المحاور':'Weakest topics','راجع أخطاءك':'Review your mistakes',
  'عندك امتحان ما خلصش':'You have an unfinished exam','كمّل الامتحان':'Resume exam','إلغاؤه':'Discard',
  'Bilingual Summary (عربي + إنجليزي)':'Bilingual Summary (Arabic + English)','English Summary (إنجليزي فقط)':'English Summary (English only)',
  'الإعدادات':'Settings','الأقسام الرئيسية':'Main sections','التنقل':'Navigation','اقلب البطاقة':'Flip card'
  };
  Object.values(CAT_LABELS).forEach(c=>EN[c.ar]=c.en);
  QUESTIONS.forEach(q=>EN[q.expAr.trim()]=q.expEn);
  const RULES=[
    [/^(\d+) من (\d+) سؤال$/,'$1 of $2 questions'],
    [/^(\d+) سؤال، الوقت (\d+) دقيقة$/,'$1 questions, $2 minutes'],
    [/^(\d+) من (\d+)$/,'$1 of $2'],
    [/^تمت الإجابة: (\d+) \/ (\d+)$/,'Answered: $1 / $2']
  ];
  const tr=s=>{
    const k=s.trim(); if(!/[\u0600-\u06FF]/.test(k))return s;
    if(k in EN)return s.replace(k,()=>EN[k]);
    for(const [re,to] of RULES)if(re.test(k))return s.replace(k,()=>k.replace(re,to));
    // lines such as "🔢 <topic> (0 من 2)"
    let out=k; Object.values(CAT_LABELS).forEach(c=>out=out.split(c.ar).join(c.en));
    out=out.replace(/\((\d+) من (\d+)\)/g,'($1 of $2)');
    return out===k?s:s.replace(k,()=>out);
  };
  const saved=new WeakMap(), ATTRS=['aria-label','placeholder','title'];
  const en=()=>appState.expLang==='en';
  function text(n){
    if(!n.parentElement||n.parentElement.closest('script,style'))return;
    const old=saved.get(n);
    if(en()){const t=tr(n.data);if(t!==n.data){saved.set(n,[n.data,t]);n.data=t}}
    else if(old&&n.data===old[1]){n.data=old[0];saved.delete(n)}
  }
  function element(e){
    ATTRS.forEach(a=>{const v=e.getAttribute(a);if(v===null)return;
      const key='i18n'+a.replace('-','');
      if(en()){const t=tr(v);if(t!==v){e.dataset[key]=v;e.setAttribute(a,t)}}
      else if(e.dataset[key]){e.setAttribute(a,e.dataset[key]);delete e.dataset[key]}});
    if(en()&&e.getAttribute('dir')==='rtl'&&!e.closest('.exp-box')){e.dataset.wasRtl='1';e.dir='ltr'}
    else if(!en()&&e.dataset.wasRtl){e.dir='rtl';delete e.dataset.wasRtl}
  }
  function walk(root){
    if(root.nodeType===3)return text(root);
    if(root.nodeType!==1)return;
    element(root);
    const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    let n;while((n=w.nextNode()))n.nodeType===3?text(n):element(n);
  }
  function apply(){
    const root=document.documentElement;
    root.lang=en()?'en':'ar';root.dir=en()?'ltr':'rtl';
    walk(document.body);
    document.title=en()?'IT101 — Interactive Revision Platform | Developed by Eng Abdo':'IT101 — أساسيات تكنولوجيا المعلومات | منصة المراجعة التفاعلية | إنشاء وتطوير Eng Abdo';
    const btn=document.getElementById('btn-lang');
    if(btn)btn.textContent=en()?'Language: English':'اللغة: العربية';
  }
  const render=window.applyI18n;
  window.applyI18n=function(){render.apply(this,arguments);apply()};
  new MutationObserver(list=>{ if(!en())return;
    list.forEach(m=>m.type==='childList'?m.addedNodes.forEach(walk):walk(m.target));
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
