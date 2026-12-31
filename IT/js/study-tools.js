
(function(){
  const $=id=>document.getElementById(id), shell=document.querySelector('.app-shell'), nav=document.querySelector('.nav-tabs');
  const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
  // 2: progress page
  const tab=document.createElement('button');
  tab.type='button';tab.className='tab-btn';tab.dataset.tab='progress';tab.textContent='📊 تقدمي';tab.onclick=()=>switchTab('progress');nav.appendChild(tab);
  const sec=document.createElement('section');sec.id='tab-progress';sec.className='tab-panel';
  sec.appendChild(document.querySelector('#tab-dashboard .kpi-grid'));shell.appendChild(sec);
  // 5: icons and colours
  const look={keywords:['📖','#6c7cff'],hardware:['💾','#e8742c'],ports:['🔌','#14a394'],software:['🧩','#b061e8'],numbers:['🔢','#d99a06'],numsys:['🧮','#2f95e0'],logic:['⚡','#2fa85a'],algo:['🔀','#e0567a']};
  const paint=()=>document.querySelectorAll('.topic').forEach(t=>{if(t.querySelector('i'))return;const l=look[t.dataset.c];if(!l)return;t.style.setProperty('--tc',l[1]);t.insertAdjacentHTML('afterbegin','<i aria-hidden="true">'+l[0]+'</i>')});
  new MutationObserver(paint).observe($('topic-map'),{childList:true});paint();
  // 6 + 7: font size and countdown
  const bar=document.createElement('div');bar.className='tools';
  bar.innerHTML='<div id="days"></div>';
  document.querySelector('#tab-dashboard .hero').before(bar);
  const timer=$('days');
  timer.innerHTML=`<div class="it-timer-wrapper">
    <div class="it-timer-badge">
      <span class="live-dot"></span>
      <span>العد التنازلي • فاينال IT101</span>
    </div>
    <div class="it-timer-grid">
      <div class="it-unit"><div class="it-val" id="t-days">00</div><div class="it-lbl">يوم</div></div>
      <span class="it-colon">:</span>
      <div class="it-unit"><div class="it-val" id="t-hours">00</div><div class="it-lbl">ساعة</div></div>
      <span class="it-colon">:</span>
      <div class="it-unit"><div class="it-val" id="t-minutes">00</div><div class="it-lbl">دقيقة</div></div>
      <span class="it-colon">:</span>
      <div class="it-unit"><div class="it-val" id="t-seconds">00</div><div class="it-lbl">ثانية</div></div>
    </div>
    <div class="it-timer-sub" id="t-sub">الاثنين 11 يناير 2027، الساعة 11:15 ص</div>
  </div>`;
  const tVals=[timer.querySelector('#t-days'),timer.querySelector('#t-hours'),timer.querySelector('#t-minutes'),timer.querySelector('#t-seconds')];
  function days(){
    const t=Math.max(0,Math.floor((new Date('2027-01-11T11:15:00+02:00')-Date.now())/1000));
    [t/86400,t/3600%24,t/60%60,t%60].forEach((v,i)=>{if(tVals[i])tVals[i].textContent=String(Math.floor(v)).padStart(2,'0');});
    if(!t){const sub=timer.querySelector('#t-sub');if(sub)sub.textContent='ميعاد الامتحان بدأ — بالتوفيق!';}
  }
  days();setInterval(days,1000);
  let size=+store('it101-size')||100;const frame=$('sum-frame');
  function font(){document.documentElement.style.fontSize=size+'%';const b=frame&&frame.contentDocument&&frame.contentDocument.body;if(b)b.style.zoom=size/100}
  bar.onclick=e=>{const f=e.target.dataset.f;if(!f)return;size=Math.min(140,Math.max(90,size+ +f));store('it101-size',size);font()};
  if(frame)frame.addEventListener('load',font);font();
  window.zoomBy=f=>{size=Math.min(150,Math.max(80,size+f));store('it101-size',size);font()};window.zoomSize=()=>size;
  // 1: exam entry
  function goExam(){
    nav.classList.remove('open');
    if(examQuestions.length&&!examSubmitted){switchTab('quiz');$('quiz-mode').value='exam';left=false;onQuizConfigChange()}else{left=false;startExamFromDash()}
    window.scrollTo({top:0});
  }
  nav.addEventListener('click',()=>nav.classList.remove('open'));
  const examTab=document.createElement('button');examTab.type='button';examTab.className='tab-btn';examTab.dataset.tab='exam';
  examTab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg><span>الامتحان</span>';
  examTab.onclick=goExam;
  nav.querySelector('[data-tab="quiz"]').after(examTab);
  // 3: focus mode
  let left=false;
  const exit=document.createElement('button');exit.type='button';exit.id='exit-focus';exit.className='btn btn-sm';exit.textContent='خروج من وضع التركيز';
  exit.onclick=()=>{left=true;sync()};
  ['switchTab','onQuizConfigChange','runExamSession'].forEach(n=>{const f=window[n];window[n]=function(){const r=f.apply(this,arguments);sync();return r}});$('exam-hud').prepend(exit);
  function sync(){
    const quiz=$('tab-quiz').classList.contains('active'),exam=$('quiz-mode').value==='exam';
    document.body.classList.toggle('focus',quiz&&exam&&examQuestions.length>0&&!examSubmitted&&!left);
    nav.querySelectorAll('.tab-btn').forEach(b=>{if(b.dataset.tab==='exam')b.classList.toggle('active',quiz&&exam);else if(b.dataset.tab==='quiz'&&quiz&&exam)b.classList.remove('active')});
    $('result-card').classList.toggle('on',exam&&examSubmitted&&examQuestions.length>0);
  }
  // 4: result screen
  const card=document.createElement('div');card.id='result-card';$('exam-hud').before(card);
  sync();
  const submit=window.submitExam;
  window.submitExam=function(){
    if(examSubmitted||!examQuestions.length)return;
    submit();left=false;
    const by={};let score=0;
    examQuestions.forEach((q,i)=>{const c=by[q.cat]=by[q.cat]||[0,0];c[1]++;if(examAnswers[i]===q.ans){c[0]++;score++}});
    const weak=Object.entries(by).filter(([,v])=>v[0]<v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,2);
    card.innerHTML='<div>نتيجتك</div><b>'+Math.round(score/examQuestions.length*100)+'%</b><div>'+score+' من '+examQuestions.length+'</div>'+
      (weak.length?'<strong>أضعف المحاور</strong><div>'+weak.map(([k,v])=>look[k][0]+' '+CAT_LABELS[k].ar+' ('+v[0]+' من '+v[1]+')').join('<br>')+'</div><button type="button" class="btn btn-primary" id="review">راجع أخطاءك</button>':'<strong>ممتاز، كل الإجابات صحيحة</strong>');
    const r=$('review');if(r)r.onclick=()=>switchTab('mistakes');
    sync();window.scrollTo({top:0});
  };
})();
