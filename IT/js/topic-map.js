
(function(){
  const stats=c=>{const q=QUESTIONS.filter(x=>x.cat===c);return [q,q.filter(x=>appState.solvedMap[x.id]===true).length]};
  function map(){
    document.getElementById('topic-map').innerHTML='<h2>خريطة المادة</h2>'+Object.keys(CAT_LABELS).filter(c=>c!=='all').map(c=>{
      const [q,d]=stats(c),p=q.length?Math.round(d/q.length*100):0;
      return `<button type="button" class="topic" data-c="${c}"><strong>${CAT_LABELS[c].ar}</strong><span class="progress-track"><span class="progress-fill ${p>=80?'good':''}" style="display:block;width:${p}%"></span></span><small>${p>=80?'متقن ✓':d+' من '+q.length+' سؤال'}</small></button>`}).join('');
  }
  function open(c){
    const [q]=stats(c);
    document.getElementById('topic-body').innerHTML=`<h2>${CAT_LABELS[c].ar}</h2><p>ذاكر النقاط: اقرأ السؤال وخمّن، ثم افتحه لتشوف الإجابة والشرح. بعدها اختبر نفسك.</p>
    <div class="actions"><button type="button" class="btn btn-primary" data-go="${c}">اختبر نفسك في المحور</button><button type="button" class="btn" data-home>رجوع للخريطة</button></div>`+
    q.map(x=>`<details class="point"><summary>${x.q}</summary><div class="a">${x.opts[x.ans]}</div><p>${x.expAr}</p></details>`).join('');
    switchTab('topic'); window.scrollTo({top:0});
  }
  document.querySelector('.app-shell').addEventListener('click',e=>{
    const t=e.target.closest('[data-c]'),g=e.target.closest('[data-go]');
    if(t)open(t.dataset.c);
    if(g){document.getElementById('quiz-mode').value='practice';document.getElementById('quiz-cat').value=g.dataset.go;document.getElementById('quiz-type').value='all';switchTab('quiz');onQuizConfigChange();window.scrollTo({top:0});}
    if(e.target.closest('[data-home]'))switchTab('dashboard');
  });
  new MutationObserver(map).observe(document.getElementById('stat-solved'),{childList:true,characterData:true,subtree:true});
  map();
})();
