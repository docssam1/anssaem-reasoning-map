// Local strokes only. Never put a learner's markings in the worksheet or storage.
export function attachPen(host){
  const problem=host.querySelector('.lesson-problem');
  const paper=document.createElement('div');
  paper.className='fb-surface';
  const prompt=problem.querySelector('.lesson-prompt'),visual=problem.querySelector('.lesson-visual');
  prompt.before(paper);
  paper.append(prompt,visual);
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','fb-pen-layer');
  svg.setAttribute('aria-hidden','true');
  paper.append(svg);
  const controls=document.createElement('div');
  controls.className='fb-pens';
  controls.innerHTML='<button type="button" aria-pressed="false">✎ 직접 쓰기</button><button type="button" hidden>한 획 지우기</button><button type="button" hidden>모두 지우기</button>';
  paper.before(controls);
  // Keep a single interactive copy of the handwriting, also for keyboard replay.
  const notes=host.querySelector('.lesson-write-space');
  const player=host.querySelector('.lesson-solution');
  const wide=matchMedia('screen and (orientation:landscape) and (min-width:560px)');
  function placeNotes(){
    if(wide.matches)player.querySelector('.lesson-board').after(notes);
    else paper.after(notes);
  }
  placeNotes();
  // Keep the text answer outside the drawing surface so it cannot obscure a step.
  const result=document.createElement('div');
  result.className='fb-result';
  result.setAttribute('role','status');
  paper.after(result);
  const follow=new MutationObserver(()=>{
    const answer=notes.querySelector('.lesson-answer .lesson-ink-line');
    const value=answer?.getAttribute('aria-label')||'';
    result.textContent=value;

    if(!wide.matches)return;
    const current=notes.querySelector('[aria-pressed=true]');
    if(!current)return;
    const box=notes.getBoundingClientRect(),target=current.getBoundingClientRect();
    if(target.bottom>box.bottom)notes.scrollTop+=target.bottom-box.bottom;
    if(target.top<box.top)notes.scrollTop-=box.top-target.top;
  });
  follow.observe(notes,{childList:true});
  wide.addEventListener('change',placeNotes);
  const before=()=>paper.after(notes);
  window.addEventListener('beforeprint',before);
  window.addEventListener('afterprint',placeNotes);

  const [pen,undo,clear]=controls.children;
  let current=null, active=false;
  const update=()=>{
    undo.hidden=clear.hidden=!active&&!svg.childElementCount;
    undo.disabled=clear.disabled=!svg.childElementCount;
  };
  pen.onclick=()=>{
    active=!active;
    pen.setAttribute('aria-pressed',String(active));
    pen.textContent=active?'필기 마치기':'✎ 직접 쓰기';
    paper.classList.toggle('is-writing',active);
    update();
  };
  undo.onclick=()=>{svg.lastElementChild?.remove();update()};
  clear.onclick=()=>{svg.replaceChildren();update()};
  const plot=e=>{
    if(!current||current.pointer!==e.pointerId)return;
    const point=svg.createSVGPoint();
    point.x=e.clientX;point.y=e.clientY;
    current.line.points.appendItem(point.matrixTransform(svg.getScreenCTM().inverse()));
  };
  svg.onpointerdown=e=>{
    if(!active||current||e.button!==0)return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    if(!svg.childElementCount){
      svg.setAttribute('viewBox',`0 0 ${svg.clientWidth} ${svg.clientHeight}`);
      svg.setAttribute('preserveAspectRatio','none');
    }
    const stroke=document.createElementNS(ns,'polyline');
    stroke.setAttribute('vector-effect','non-scaling-stroke');
    svg.append(stroke);current={line:stroke,pointer:e.pointerId};plot(e);plot(e);update();
  };
  svg.onpointermove=plot;
  svg.onlostpointercapture=e=>{if(current?.pointer===e.pointerId)current=null};
  const print=document.createElement('button');
  print.type='button';print.textContent='판서 인쇄';print.className='fb-ink-print';
  host.querySelector('.lesson-controls').append(print);
  print.onclick=()=>{
    host.querySelector('.lesson-full').click();
    requestAnimationFrame(()=>window.print());
  };
  return ()=>{
    follow.disconnect();
    wide.removeEventListener('change',placeNotes);
    window.removeEventListener('beforeprint',before);
    window.removeEventListener('afterprint',placeNotes);
  };
}
