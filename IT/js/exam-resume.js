
(function(){
  const KEY='it101-exam', $=id=>document.getElementById(id);
  let flags=new Set();
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
  const save=()=>{ if(!examQuestions.length)return;
    try{ if(examSubmitted)localStorage.removeItem(KEY);
      else localStorage.setItem(KEY,JSON.stringify({ids:examQuestions.map(q=>q.id),a:examAnswers,o:examOrders,i:examIdx,end:examEnd,f:[...flags]}));}catch(e){} };
  // 2: flag for later
  const render=window.renderPracticeOrExam;
  window.renderPracticeOrExam=function(){
    render();
    if($('quiz-mode').value!=='exam'||!examQuestions[examIdx])return;
    const id=examQuestions[examIdx].id;
    document.querySelectorAll('#exam-nav-grid .nav-dot').forEach((d,i)=>d.classList.toggle('flag',flags.has(examQuestions[i].id)));
    const b=document.createElement('button');b.type='button';b.className='btn flag-btn';b.setAttribute('aria-pressed',flags.has(id));
    b.textContent=flags.has(id)?'🚩 متعلّم للمراجعة (إلغاء)':'🚩 راجعه بعدين';
    b.onclick=()=>{flags.has(id)?flags.delete(id):flags.add(id);window.renderPracticeOrExam();save()};
    const next=document.querySelector('#quiz-stage [onclick="moveExam(1)"]');
    if(next)next.before(b);
  };
  const run=window.runExamSession;
  window.runExamSession=function(){flags=new Set();run();if($('resume'))$('resume').remove();save()};
  // 1: resume
  function resume(d){
    $('quiz-mode').value='exam';
    window.examCfg={cats:Object.keys(CAT_LABELS),n:d.ids.length,wrong:false};
    run();
    examQuestions=d.ids.map(id=>QUESTIONS.find(q=>q.id===id)).filter(Boolean);
    examAnswers=d.a;examOrders=d.o||{};examIdx=d.i;flags=new Set(d.f);
    examEnd=d.end;examTimerSec=Math.max(0,Math.ceil((d.end-Date.now())/1000));
    switchTab('quiz');onQuizConfigChange();updateExamTimerUI();window.renderPracticeOrExam();
    $('resume').remove();
    if(!examTimerSec)submitExam();
  }
  const d=read();
  if(d&&d.ids&&!d.ids.every(id=>QUESTIONS.some(q=>q.id===id))){
    // remove deleted questions and re-index the saved answers
    const keep=d.ids.map((id,i)=>[id,i]).filter(([id])=>QUESTIONS.some(q=>q.id===id)), a={};
    keep.forEach(([,old],n)=>{if(d.a[old]!==undefined)a[n]=d.a[old]});
    d.i=Math.max(0,Math.min(keep.filter(([,old])=>old<d.i).length,keep.length-1));
    d.ids=keep.map(([id])=>id);d.a=a;
    if(!d.ids.length)d.ids=null;
  }
  if(d&&d.ids){
    const box=document.createElement('div');box.id='resume';
    box.innerHTML='<strong>عندك امتحان ما خلصش</strong><button type="button" class="btn btn-primary">كمّل الامتحان</button><button type="button" class="btn">إلغاؤه</button>';
    $('tab-dashboard').prepend(box);
    const [go,no]=box.querySelectorAll('button');
    go.onclick=()=>resume(d);
    no.onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}box.remove()};
  }
  setInterval(save,1000);addEventListener('pagehide',save);
})();
