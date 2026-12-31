
(function(){
  const frame=document.getElementById('sum-frame'),btn=document.getElementById('sum-download'),sec=document.getElementById('tab-summaries');
  let cur='';
  const isEn=()=>{try{return appState.expLang==='en'}catch(e){return false}};
  function show(){
    const id=isEn()?'sum-en':'sum-bi';
    btn.textContent='⬇️';btn.title=isEn()?'Download summary':'تنزيل الملخص';btn.setAttribute('aria-label',btn.title);
    if(id!==cur){cur=id;frame.src='summaries/'+id+'.html'}
  }
  btn.onclick=()=>{
    const a=document.createElement('a');
    a.href='summaries/'+cur+'.html';
    a.download=cur==='sum-en'?'IT101_Summary_English.html':'IT101_Summary_Arabic_English.html';
    document.body.appendChild(a);a.click();a.remove();
  };
  const page=()=>{const on=sec.classList.contains('active');document.body.classList.toggle('sum-page',on);if(on)show()};
  new MutationObserver(page).observe(sec,{attributes:true,attributeFilter:['class']});
  window.addEventListener('load',()=>{show();page()});
})();


  document.getElementById('sum-frame').addEventListener('load', e => {
    const d=e.target.contentDocument; if(!d) return;
    const st=d.createElement('style'); st.textContent='.hero-banner{margin-top:0!important;padding-top:50px!important}body{padding-top:0!important;margin-top:0!important;padding-inline:12px!important;padding-bottom:110px!important}';
    d.head.appendChild(st);
  });


  document.getElementById('sum-frame').addEventListener('load', e => {
    const w=e.target.contentWindow, head=document.querySelector('.sum-head');
    head.hidden=false;
    w.document.addEventListener('scroll', ev => { const t=ev.target.scrollingElement||ev.target; head.hidden = t.scrollTop > 10; }, true);
  });
