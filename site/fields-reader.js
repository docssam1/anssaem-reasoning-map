import {introLimit,introGenerated} from './intro_generate.js';
import {fieldPool,practiceKind} from './fields_bank.js?v=intro1';
import {drawVisual} from './visual.js?v=fb463';

export function fieldsReader(root,group,row,{initialPractice=false}={}){
  const q=s=>root.querySelector(s);
  const make=(tag,cls,text)=>{
    const node=document.createElement(tag);node.className=cls;
    if(text)node.textContent=text;
    return node;
  };
  const current=group.findIndex(r=>r.id===row.id);
  const top=q('.lesson-topline'),paper=q('.lesson-problem'),help=q('.lesson-help');
  const rail=make('nav','fb-rail'),strip=make('div','fb-strip');
  root.classList.add('fb-advisor-view');
  rail.id='fb-problem-list';
  const heading=make('div','fb-rail-heading');
  heading.append(make('strong','','문제 목록'),make('small','',`${current+1} / ${group.length}`));
  const railToggle=make('button','fb-list-toggle','');railToggle.type='button';railToggle.setAttribute('aria-controls',rail.id);
  const preference='gmap:fields:problem-list';
  let closed=false;try{closed=sessionStorage.getItem(preference)==='closed'}catch{}
  const setClosed=(value)=>{closed=value;root.classList.toggle('fb-list-closed',closed);rail.inert=closed;railToggle.setAttribute('aria-expanded',String(!closed));railToggle.textContent=closed?'☰ 문제 목록':'‹ 목록 접기';try{sessionStorage.setItem(preference,closed?'closed':'open')}catch{}};
  railToggle.onclick=()=>setClosed(!closed);top.insertBefore(railToggle,top.querySelector('.lesson-locator'));setClosed(closed);
  rail.setAttribute('aria-label',row.chapter+'단원 문항 번호');
  const prev=make('button','fb-direction','‹'),next=make('button','fb-direction','›');
  prev.setAttribute('aria-label','이전 문제');next.setAttribute('aria-label','다음 문제');
  prev.disabled=!current;next.disabled=current===group.length-1;
  const go=delta=>{const target=group[current+delta];if(target)location.hash='q/'+target.id+'/solve'};
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);
  for(const item of group){
    const prefix=group.some(x=>x.id!==item.id&&x.number===item.number)?item.page+'쪽 ':'';
    const link=make('a','');
    link.append(make('strong','fb-rail-number',prefix+item.number.replace('경시 기출 유형','경시').replace('문제 ',' ')),make('small','fb-rail-caption',item.caption));
    link.title=item.page+'쪽 · '+item.number+' · '+item.caption;
    link.setAttribute('aria-label',link.title);link.href='#q/'+item.id+'/solve';
    if(item.id===row.id)link.setAttribute('aria-current','page');
    strip.append(link);
  }
  strip.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();const link=['ArrowLeft','ArrowUp'].includes(e.key)?e.target.previousElementSibling:e.target.nextElementSibling;
    link?.focus();
  };
  const moves=make('div','fb-rail-moves');moves.append(prev,next);
  rail.append(heading,strip,moves);
  const columns=q('.lesson-columns'),lecture=q('.fb-question-lecture');
  q('.lesson-next')?.remove();columns.prepend(rail);
  // A rendered lecture already contains the original prompt and board. Give it the
  // whole learning stage; interactive handwriting remains a separate, intact mode.
  if(lecture)columns.append(lecture);
  let watching=Boolean(lecture),practising=false;
  const mode=lecture?make('button','fb-mode-switch',''):null;
  function updateMode(){
    const show=Boolean(lecture)&&watching&&!practising;
    root.classList.toggle('fb-video-mode',show);
    if(lecture)lecture.hidden=!show;
    if(mode){mode.textContent=watching?'교재·손필기':'▶ 실사 강의';mode.setAttribute('aria-label',watching?'교재 문제와 손글씨 풀이 보기':'독쌤 실사 강의 보기')}
  }
  if(mode)mode.onclick=()=>{root.dispatchEvent(new Event('stop-lesson'));watching=!watching;updateMode()};
  updateMode();
  const locate=()=>{
    const active=strip.children[current];if(!active||closed)return;
    const vertical=matchMedia('(min-width:700px) and (orientation:landscape)').matches;
    if(vertical)strip.scrollTop=active.offsetTop+(active.offsetHeight-strip.clientHeight)/2;
    else strip.scrollLeft=active.offsetLeft+(active.offsetWidth-strip.clientWidth)/2;
  };
  const resize=new ResizeObserver(locate);resize.observe(strip);
  const actions=make('div','fb-reader-actions'),open=make('button','fb-now',practiceKind(row));
  const pick=q('.fb-pick');pick.lastChild.textContent='여러 문제 선택';
  if(mode)actions.append(mode);
  actions.append(q('.lesson-add'),pick,open);
  top.append(actions);
  const other=make('section','fb-new-problem'),solution=make('section','fb-new-solution');
  other.setAttribute('aria-live','polite');other.hidden=solution.hidden=true;
  paper.append(other);help.after(solution);
  let tier='same',shown=false;
  const choices=new Map(),last=new Map();
  function generate(){
    const size=introLimit(row,tier);
    const options=size?null:choices.get(tier)||fieldPool(row,tier);
    choices.set(tier,options);
    const key='gmap-reader:'+row.id+':'+tier;
    let previous=last.get(tier);
    if(previous===undefined){
      try{
        const stored=sessionStorage.getItem(key);
        if(stored!==null&&/^\d+$/.test(stored))previous=Number(stored);
      }catch{}
    }
    const length=size||options.length;
    const i=((previous??(Math.floor(Math.random()*length)-1))+1)%length;
    try{sessionStorage.setItem(key,String(i))}catch{}
    last.set(tier,i);
    const data=size?introGenerated(row,tier,i):options[i];
    const tools=make('div','fb-new-tools');
    for(const [key,name] of [['easy','더 쉽게'],['same','같은 난이도'],['hard','더 어렵게']]){
      const button=make('button','',name);button.setAttribute('aria-pressed',String(key===tier));
      button.onclick=()=>{tier=key;generate()};tools.append(button);
    }
    const swap=make('button','fb-swap','↻ 새 문제');swap.onclick=generate;tools.append(swap);
    const visual=make('div','lesson-visual');
    if(data.visual)drawVisual(visual,data.visual);
    other.replaceChildren(tools,make('p','lesson-prompt',data.prompt),visual);
    const reveal=make('button','fb-reveal','정답과 풀이 보기');
    const print=make('button','fb-print-new','문제 인쇄');print.onclick=()=>window.print();
    const legend=make('h2','',data.kind+' 풀이');
    solution.replaceChildren(legend,reveal,print);
    reveal.onclick=()=>{
      const explanation=make('p','lesson-writing-note',data.solution);
      const answer=make('strong','fb-new-answer','정답　'+data.answer);
      solution.replaceChildren(legend,explanation,answer,print);
      if(data.solpic)drawVisual(visual,data.solpic);
      print.textContent='풀이 인쇄';
    };
    other.dataset.ref=data.ref;
  }
  function toggle(){
    shown=!shown;practising=shown;
    root.dispatchEvent(new Event('stop-lesson'));updateMode();
    root.classList.toggle('fb-practising',shown);
    other.hidden=solution.hidden=!shown;
    open.textContent=shown?'교재 문제로':practiceKind(row);
    if(shown)generate();
  }
  open.onclick=toggle;
  if(initialPractice)toggle();
  root.querySelectorAll('a[href*="youtube.com"],a[href*="youtu.be"]').forEach(link=>{
    link.addEventListener('click',()=>root.dispatchEvent(new Event('stop-lesson')));
  });
  strip.children[current].onclick=e=>{e.preventDefault();if(shown)toggle()};
  let swipe;
  paper.ontouchstart=e=>{
    swipe=e.touches.length===1&&!e.target.closest('button,.fb-rail,.is-writing')?e.touches[0]:null;
  };
  paper.ontouchend=e=>{
    if(!swipe||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
    swipe=null;
    if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))go(dx<0?1:-1);
  };
  return ()=>{resize.disconnect();paper.ontouchstart=paper.ontouchend=null};
}
