// تثبيت التطبيق + الإبلاغ عن خطأ + كمّل من مكان ما وقفت
(function(){
  const $=id=>document.getElementById(id),KEY='it101-last';
  let prompt=null;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});

  addEventListener('load',()=>{
    let last={};
    try{last=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
    const saved=Object.assign({},last);
    const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(last))}catch(e){}};
    const button=(text,cls)=>{const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=text;return b};
    const dash=$('tab-dashboard');

    // 1) ثبّت التطبيق
    const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
    if(!standalone){
      const box=document.createElement('div');box.className='extra-box';
      const b=button('📲 ثبّت التطبيق','btn-primary'),hint=document.createElement('p');hint.hidden=true;
      b.onclick=()=>{
        if(prompt){prompt.prompt();prompt=null;return}
        hint.textContent=/iphone|ipad|ipod/i.test(navigator.userAgent)
          ?'على الآيفون: دوس زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية».'
          :'من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
        hint.hidden=false;
      };
      addEventListener('appinstalled',()=>box.remove());
      box.append(b,hint);dash.prepend(box);
    }

    // 2) كمّل من مكان ما وقفت
    if(saved.qid||saved.tab==='summaries'){
      const box=document.createElement('div');box.className='extra-box';
      const b=button('▶️ كمّل من مكان ما وقفت','btn-primary');
      b.onclick=()=>{
        if(saved.tab==='summaries'){switchTab('summaries');return}
        switchTab('quiz');
        $('quiz-mode').value='practice';$('quiz-cat').value=saved.cat;$('quiz-type').value=saved.tp;
        onQuizConfigChange();
        practiceIdx=Math.max(0,practiceList.findIndex(q=>q.id===saved.qid));
        renderPracticeOrExam();
      };
      box.append(b);dash.prepend(box);
    }

    // 3) بلّغ عن خطأ + حفظ المكان
    const render=window.renderPracticeOrExam;
    window.renderPracticeOrExam=function(){
      render.apply(this,arguments);
      const stage=$('quiz-stage'),exam=$('quiz-mode').value==='exam';
      const q=exam?examQuestions[examIdx]:practiceList[practiceIdx];
      if(!q)return;
      if(!exam&&$('tab-quiz').classList.contains('active')){
        Object.assign(last,{tab:'quiz',qid:q.id,cat:$('quiz-cat').value,tp:$('quiz-type').value});store();
      }
      stage.querySelector('.report-btn')?.remove();
      const b=button('⚠️ بلّغ عن خطأ','report-btn');
      b.onclick=()=>{
        const text='خطأ في سؤال #'+q.id+'\n'+(stage.querySelector('.q-stem')?.innerText||'')+'\nالغلط: ';
        window.open('https://wa.me/201116124762?text='+encodeURIComponent(text),'_blank','noopener');
      };
      stage.append(b);
    };
    new MutationObserver(()=>{if($('tab-summaries').classList.contains('active')){last.tab='summaries';store()}})
      .observe($('tab-summaries'),{attributes:true,attributeFilter:['class']});
  });
})();
