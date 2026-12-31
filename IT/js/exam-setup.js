
(function(){
  const $=id=>document.getElementById(id), d=$('exam-setup');
  $('pick-n').innerHTML=[10,20,30,50].map(n=>`<label><input type="radio" name="n" value="${n}" ${n===20?'checked':''}>${n}</label>`).join('');
  $('pick-c').innerHTML=Object.keys(CAT_LABELS).filter(c=>c!=='all').map(c=>`<label><input type="checkbox" value="${c}" checked>${CAT_LABELS[c].ar}</label>`).join('');
  const boxes=()=>[...d.querySelectorAll('#pick-c input')];
  const cfg=()=>{const cats=boxes().filter(x=>x.checked).map(x=>x.value),wrong=$('pick-wrong').checked,have=QUESTIONS.filter(q=>cats.includes(q.cat)&&(!wrong||appState.mistakes[q.id]!==undefined)).length;return {cats,wrong,n:Math.min(+d.querySelector('[name=n]:checked').value,have)}};
  function info(){const c=cfg();$('pick-info').textContent=c.n?c.n+' سؤال، الوقت '+Math.ceil(c.n*1.2)+' دقيقة':(c.wrong?'مفيش أخطاء في المحاور المختارة':'اختار محور واحد على الأقل');$('pick-go').disabled=!c.n;$('pick-practice').hidden=!(c.wrong&&!c.n&&c.cats.length)}
  d.onchange=info;
  $('pick-all').onclick=()=>{const on=!boxes().every(x=>x.checked);boxes().forEach(x=>x.checked=on);info()};
  window.openExamSetup=()=>{if(!d.open){info();d.showModal()}};
  $('pick-go').onclick=()=>{window.examCfg=cfg();d.close();runExamSession();window.scrollTo({top:0})};
  const back=()=>{if(d.open)d.close();$('quiz-mode').value='practice';onQuizConfigChange();switchTab('dashboard')};
  $('pick-practice').onclick=()=>{const cats=cfg().cats;d.close();$('quiz-mode').value='practice';$('quiz-type').value='all';$('quiz-cat').value=cats.length===1?cats[0]:'all';switchTab('quiz');onQuizConfigChange();window.scrollTo({top:0})};
  $('pick-no').onclick=back;d.addEventListener('cancel',e=>{e.preventDefault();back()});
})();
