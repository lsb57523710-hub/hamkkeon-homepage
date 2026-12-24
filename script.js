// 아코디언
document.querySelectorAll('.acc li button').forEach(b=>{
  b.addEventListener('click',()=>{
    document.querySelectorAll('.acc li').forEach(li=>li.classList.remove('open'));
    b.parentElement.classList.add('open');
  });
});
// 스크롤 등장
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('section h2, .cards3 article, .feed li, .timeline li, .reviews blockquote, .steps>div, .clubs>div, .box, .stats>div').forEach(el=>{el.classList.add('rv');io.observe(el)});
// 문의 폼
const f=document.getElementById('form'),note=document.getElementById('note');
f.addEventListener('submit',async e=>{
  if(f.action.includes('YOUR_FORM_ID')){
    e.preventDefault();
    note.hidden=false;note.textContent='※ 아직 폼 연결 전이라 실제로 전송되지 않습니다. (관리자: 폼 서비스 연결 필요)';
    return;
  }
  e.preventDefault();
  const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
  note.hidden=false;
  if(r.ok){note.textContent='신청이 접수되었습니다. 감사합니다!';f.reset()}else note.textContent='전송에 실패했어요. 잠시 후 다시 시도해 주세요.';
});
