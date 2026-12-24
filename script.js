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
