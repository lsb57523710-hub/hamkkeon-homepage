// 아코디언
document.querySelectorAll('.acc li button').forEach(b=>{
  b.addEventListener('click',()=>{
    document.querySelectorAll('.acc li').forEach(li=>li.classList.remove('open'));
    b.parentElement.classList.add('open');
  });
});
// 스크롤 등장
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('section h2, .ev, .timeline li, .steps>div').forEach(el=>{el.classList.add('rv');io.observe(el)});
// 문의 폼
const f=document.getElementById('form'),note=document.getElementById('note');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=f.querySelector('button');btn.disabled=true;note.hidden=false;note.textContent='보내는 중…';
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&d.success!=='false'){note.textContent='신청이 접수되었습니다. 감사합니다!';f.reset()}
    else note.textContent='전송에 실패했어요. 잠시 후 다시 시도해 주세요.';
  }catch(err){note.textContent='전송에 실패했어요. 잠시 후 다시 시도해 주세요.'}
  btn.disabled=false;
});

// 행사 상세(사진 갤러리)
(()=>{
  const m=document.getElementById('modal'),$=id=>document.getElementById(id);
  let cur=null,idx=0,last=null;
  const show=()=>{
    const im=cur.images[idx];
    $('m-img').src=im.src;$('m-img').alt=im.alt||'';$('m-cap').textContent=im.caption||'';
    m.querySelector('.prev').hidden=m.querySelector('.next').hidden=cur.images.length<2;
    $('m-thumbs').innerHTML='';
    if(cur.images.length>1)cur.images.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`<img src="${t.src}" alt="">`;b.className=i===idx?'on':'';b.onclick=()=>{idx=i;show()};$('m-thumbs').appendChild(b)});
  };
  const open=id=>{
    cur=window.EVENTS[id];if(!cur)return;idx=0;last=document.activeElement;
    $('m-date').textContent=cur.date||'';$('m-date').hidden=!cur.date;$('m-tag').textContent=cur.tag;$('m-title').textContent=cur.title;$('m-desc').textContent=cur.desc;$('m-hash').textContent=cur.hash||'';
    show();m.hidden=false;document.body.style.overflow='hidden';m.querySelector('.m-x').focus();
  };
  const close=()=>{m.hidden=true;document.body.style.overflow='';last&&last.focus()};
  const step=d=>{idx=(idx+d+cur.images.length)%cur.images.length;show()};
  document.querySelectorAll('.ev[data-id]').forEach(el=>{
    el.addEventListener('click',()=>open(el.dataset.id));
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(el.dataset.id)}});
  });
  m.addEventListener('click',e=>{if(e.target.hasAttribute('data-close'))close()});
  m.querySelector('.prev').onclick=()=>step(-1);m.querySelector('.next').onclick=()=>step(1);
  document.addEventListener('keydown',e=>{if(m.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'&&cur.images.length>1)step(-1);if(e.key==='ArrowRight'&&cur.images.length>1)step(1)});
})();

// 소개 영상: 화면에 보이면 자동으로 재생하고 계속 반복합니다.
document.querySelectorAll('video[autoplay]').forEach(function(v){
  v.muted=true; v.loop=true;
  var go=function(){var p=v.play(); if(p&&p.catch)p.catch(function(){});};
  go();
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?go():v.pause();});},{threshold:.2}).observe(v);
  }
  document.addEventListener('touchstart',go,{once:true,passive:true});
});

// 맨 위로 가기 버튼
(function(){
  var b=document.getElementById('totop'); if(!b) return;
  var t=function(){b.classList.toggle('show',window.scrollY>500);};
  window.addEventListener('scroll',t,{passive:true}); t();
  b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
})();
