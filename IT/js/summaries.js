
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
  window.addEventListener('sum-lang',show);
})();


  document.getElementById('sum-frame').addEventListener('load', e => {
    const d=e.target.contentDocument; if(!d) return;
    const st=d.createElement('style'); st.textContent='.hero-banner{margin-top:0!important;padding-top:50px!important}body{padding-top:0!important;margin-top:0!important;padding-inline:12px!important;padding-bottom:110px!important}@media(max-width:600px){.stats-table,.stats-table tbody{display:block!important;width:100%!important}.stats-table tr{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}.stat-cell{display:block!important;width:auto!important}.hero-title{font-size:1.3rem!important;line-height:1.5!important}}';
    d.head.appendChild(st);
  });


  document.getElementById('sum-frame').addEventListener('load', e => {
    const w=e.target.contentWindow, head=document.querySelector('.sum-head');
    head.hidden=false;
    w.document.addEventListener('click',()=>{const m=document.getElementById('settings-menu');if(m)m.hidden=true});
  });

// ترس الإعدادات + رسالة اللغة في صفحة الملخصات
window.addEventListener('load',()=>{
  const sec=document.getElementById('tab-summaries'),view=document.getElementById('sum-view'),
    head=view.querySelector('.sum-head'),menu=document.getElementById('settings-menu'),
    bar=document.querySelector('.topbar');
  const gear=document.createElement('button');
  gear.type='button';gear.id='sum-gear';gear.className='btn';gear.textContent='⚙️';
  gear.setAttribute('aria-label','الإعدادات');
  head.prepend(gear);
  gear.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden};

  const toast=document.createElement('div');
  toast.id='sum-toast';toast.setAttribute('role','status');toast.hidden=true;
  toast.innerHTML='<p></p><i></i>';
  view.append(toast);
  const line=toast.querySelector('i');
  line.addEventListener('animationend',()=>toast.hidden=true);
  function notify(){
    const en=appState.expLang==='en',p=toast.querySelector('p');
    // الرسالة بعكس اللغة المختارة
    p.textContent=en?'لو عايز الملخص العربي، حوّل اللغة للعربي':'Want the English summary? Switch the language to English';
    p.dir=en?'rtl':'ltr';
    toast.hidden=false;
    line.style.animation='none';void line.offsetWidth;line.style.animation='';
  }

  let was=false;
  function sync(){
    const on=sec.classList.contains('active');
    if(on===was)return;
    was=on;menu.hidden=true;
    (on?view:bar).append(menu);
    if(on)notify();else toast.hidden=true;
  }
  new MutationObserver(sync).observe(sec,{attributes:true,attributeFilter:['class']});
  sync();

  // تغيير اللغة من الترس يبدّل الملخص فوراً
  document.getElementById('btn-lang').addEventListener('click',()=>{
    if(!was)return;
    window.dispatchEvent(new Event('sum-lang'));
    menu.hidden=true;notify();
  });
});

// الشريط السفلي يستخبى وإنت نازل ويرجع وإنت طالع
document.getElementById('sum-frame').addEventListener('load',e=>{
  const d=e.target.contentDocument;if(!d)return;
  let last=0;
  document.body.classList.remove('nav-hide');
  d.addEventListener('scroll',()=>{
    const y=d.scrollingElement.scrollTop;
    if(Math.abs(y-last)<8)return;
    document.body.classList.toggle('nav-hide',y>last&&y>60);
    last=y;
  },true);
});
