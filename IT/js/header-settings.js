
(function(){
  const actions=document.querySelector('.topbar-actions'), h1=document.getElementById('app-title');
  const row=document.createElement('div');row.className='title-row';
  h1.before(row);
  const btn=document.createElement('button');
  btn.type='button';btn.id='btn-settings';btn.className='btn';btn.textContent='⚙️';
  btn.setAttribute('aria-label','الإعدادات');btn.setAttribute('aria-expanded','false');
  row.append(h1,btn);
  const menu=document.createElement('div');menu.id='settings-menu';menu.hidden=true;
  menu.append(...actions.children);
  actions.remove();
  const z=document.createElement('div');z.className='zoom-row';
  z.innerHTML='<button type="button" class="btn" data-z="-10" aria-label="تصغير">أ−</button><span>حجم الخط <b id="zoom-val"></b></span><button type="button" class="btn" data-z="10" aria-label="تكبير">أ+</button>';
  z.onclick=e=>{const d=e.target.closest('[data-z]');if(!d)return;window.zoomBy(+d.dataset.z);z.querySelector('#zoom-val').textContent=window.zoomSize()+'%'};
  z.querySelector('#zoom-val').textContent=window.zoomSize()+'%';
  menu.append(z);
  document.querySelector('.topbar').appendChild(menu);
  const open=v=>{menu.hidden=!v;btn.setAttribute('aria-expanded',v)};
  btn.onclick=()=>open(menu.hidden);
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!btn.contains(e.target))open(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
})();
