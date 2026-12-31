
(function(){
  const stat=document.getElementById('stat-solved');
  function hero(){
    const [d,t]=stat.textContent.split('/').map(n=>parseInt(n,10)||0);
    const p=t?Math.round(d/t*100):0, ar=document.getElementById('btn-theme').textContent.includes('المظهر');
    const set=(id,v)=>document.getElementById(id).textContent=v;
    document.getElementById('hero-ring').style.setProperty('--p',p);
    set('hero-pct',p+'%');
    set('hero-title',ar?(d?'أكمل من حيث توقفت':'ابدأ أول سؤال'):(d?'Pick up where you left off':'Start your first question'));
    set('hero-sub',ar?'المتبقي: '+(t-d)+' من '+t+' سؤال':(t-d)+' of '+t+' questions left');
    set('hero-btn',ar?(d?'متابعة التدريب':'ابدأ التدريب'):(d?'Continue practice':'Start practice'));
  }
  const obs=new MutationObserver(hero);
  [stat,document.getElementById('btn-theme')].forEach(e=>obs.observe(e,{childList:true,characterData:true,subtree:true}));
  hero();
  document.querySelector('.nav-tabs').addEventListener('click',e=>{
    const b=e.target.closest('.tab-btn'); if(!b)return;
    b.scrollIntoView({block:'nearest',inline:'center'}); window.scrollTo({top:0});
  });
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    const n='1234'.indexOf(e.key); if(n<0||e.key==='')return;
    const b=document.querySelectorAll('.tab-panel.active .opt-btn')[n];
    if(b&&!b.disabled)b.click();
  });
})();
