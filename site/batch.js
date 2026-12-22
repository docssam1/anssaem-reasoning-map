import {practiceKind} from './fields_bank.js?v=intro1';
import {drawVisual} from './visual.js?v=fb463';

const el=(tag,cls='',value='')=>{
  const n=document.createElement(tag);
  n.className=cls;n.textContent=value;
  return n;
};
const btn=(label,fn,cls='')=>{
  const b=el('button',cls,label);
  b.type='button';b.onclick=fn;return b;
};
const seed=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('');
const answer=a=>Array.isArray(a)?a.join(', '):a && typeof a==='object'?Object.entries(a).map(([k,v])=>k+' '+answer(v)).join(', '):String(a);
const where=r=>[r.code&&r.book,r.chapter && r.chapter+'단원',r.page+'쪽',r.number].filter(Boolean).join(' · ');

export function batchPicker(api,course){
  const lists=new Map(),seen=new Map();
  const remember=id=>{
    if(!seen.has(id)){
      let saved=[];
      try{
        const refs=JSON.parse(sessionStorage.getItem('gmap-recent:'+id));
        if(Array.isArray(refs))saved=refs.filter(x=>typeof x==='string'&&/^[0-9a-f]{24}$/.test(x)).slice(-900);
      }catch{}
      seen.set(id,new Set(saved));
    }
    return seen.get(id);
  };
  let chosen,scope;
  function useBook(book){
    scope=book;
    if(!lists.has(book))lists.set(book,new Map());
    chosen=lists.get(book);
  }
  useBook('olympiad');
  const dock=el('aside','selection-dock batch-dock');
  const count=el('strong',''),status=el('span','batch-warning');
  status.setAttribute('role','status');
  const levels={easy:'더 쉽게',same:'같은 난이도',hard:'더 어렵게'};
  let level='same',copies=1;
  const settings=el('dialog','batch-settings');
  settings.setAttribute('aria-labelledby','batch-title');
  const form=el('form'),heading=el('h2','','유사문제 만들기');
  heading.id='batch-title';
  const summary=el('p','batch-total');
  summary.setAttribute('aria-live','polite');
  const submit=el('button','batch-main');
  submit.type='submit';
  function choices(name,title,options,value){
    const field=el('fieldset');
    field.append(el('legend','',title));
    for(const [key,label] of Object.entries(options)){
      const wrap=el('label'),input=el('input');
      input.type='radio';input.name=name;input.value=key;input.checked=key===String(value);
      wrap.append(input,el('span','',label));field.append(wrap);
    }
    return field;
  }
  const footer=el('div','batch-confirm');
  footer.append(btn('취소',()=>settings.close()),submit);
  form.append(heading,choices('level','난이도',levels,level),
    choices('copies','문제당 개수',{1:'1개',2:'2개',3:'3개'},copies),summary,footer);
  settings.append(form);document.body.append(settings);
  function total(){
    const n=Number(form.elements.copies.value);
    const practice=[...chosen.values()].filter(e=>practiceKind(e.row)==='단원 연습').length;
    summary.textContent=practice?[chosen.size>practice?'유사문제 '+(chosen.size-practice)*n+'개':'','단원 연습 '+practice*n+'개'].filter(Boolean).join(' · '):'선택한 '+chosen.size+'문제 × '+n+'개씩';
    submit.textContent='총 '+chosen.size*n+'문제 만들기';
  }
  form.onchange=total;
  function configure(){
    form.elements.level.value=level;form.elements.copies.value=String(copies);
    total();settings.showModal();
  }
  form.onsubmit=e=>{
    e.preventDefault();level=form.elements.level.value;copies=Number(form.elements.copies.value);
    settings.close();
    if(location.hash.startsWith('#variants'))show(document.querySelector('#app'));
    else location.hash='variants/'+scope;
  };
  window.addEventListener('hashchange',()=>settings.close());
  const open=btn('유사문제 만들기',configure,'batch-main');
  dock.append(count,status,btn('선택 해제',()=>{chosen.clear();refresh()}),open);
  document.body.append(dock);
  function refresh(){
    const paper=location.hash.startsWith('#variants')||location.hash.startsWith('#paper');
    dock.hidden=!chosen.size||paper;
    document.body.classList.toggle('batch-active',!dock.hidden);
    count.textContent=chosen.size+'문제 선택';
    const practice=[...chosen.values()].filter(e=>practiceKind(e.row)==='단원 연습').length;
    open.textContent=heading.textContent=practice?(practice===chosen.size?'단원 연습 만들기':'연습문제 만들기'):'유사문제 만들기';
    status.textContent=chosen.size===20?'한 번에 20개까지 선택할 수 있어요.':'';
    const ids=[...chosen.keys()];
    for(const b of document.querySelectorAll('[data-pick]')){
      const index=ids.indexOf(b.dataset.pick);
      b.setAttribute('aria-pressed',index>=0);
      b.disabled=index<0&&chosen.size>=20;
      b.querySelector('.pick-order').textContent=index<0?'':index+1;
    }
  }
  function bind(b,row){
    if(practiceKind(row)==='단원 연습')b.textContent=b.textContent.replace('유사문제','단원 연습');
    b.dataset.pick=row.id;
    b.prepend(el('span','pick-order'));
    b.onclick=()=>{
      if(chosen.has(row.id))chosen.delete(row.id);
      else if(chosen.size<20)chosen.set(row.id,{row});
      refresh();
    };
  }
  // Unchanged copies stay on screen while their sibling is replaced.
  // Move all of them to the back of the queue before the next sheet.
  function markVisible(entries){
    const sources=new Set();
    for(const {data} of entries){
      if(!data)continue;
      const recent=remember(data.source);
      recent.delete(data.ref);
      recent.add(data.ref);
      if(recent.size>900)recent.delete(recent.values().next().value);
      sources.add(data.source);
    }
    for(const source of sources){
      try{sessionStorage.setItem('gmap-recent:'+source,JSON.stringify([...remember(source)]))}catch{}
    }
  }
  async function draw(entries,skip=[],page,excludeRecent=true){
    const request={ids:entries.map(e=>e.row.id),seed:seed(),skip,level,generate:true};
    if(excludeRecent)request.recent=entries.map(e=>[...remember(e.row.id)]);
    const results=await api('/api/variants',request);
    if(!page.isConnected)return [];
    results.forEach((data,i)=>{
      if(!data)return;
      const entry=entries[i];
      if(data.source!==entry.row.id)throw Error('문항 번호를 다시 확인해 주세요.');
      entry.data=data;entry.request=request;entry.index=i;
    });
    return results;
  }
  async function show(host){
    refresh();
    const page=el('section','page batch-page'),actions=el('nav','batch-actions');
    const note=el('p','batch-note','문제를 만들고 있어요.');
    note.setAttribute('role','status');
    const output=el('div','worksheet-output');output.id='worksheet-output';
    const back=btn('← 다시 고르기',()=>chosen.size?history.back():location.replace('#bank/'+scope));
    const toggle=btn('교사용 풀이',()=>render(!teacher));
    const print=btn('문제지 인쇄',()=>window.print(),'batch-main');
    const edit=btn('설정 변경',configure);
    actions.append(back,edit,toggle,print);
    page.append(actions,note,output);host.replaceChildren(page);
    const sources=[...chosen.values()];
    const entries=sources.flatMap(({row})=>Array.from({length:copies},()=>({row})));
    let teacher=false;
    function busy(flag){
      toggle.disabled=print.disabled=flag;
      for(const b of output.querySelectorAll('.swap'))b.disabled=flag;
    }
    busy(true);
    if(!entries.length){note.textContent='단원에서 문제를 먼저 골라 주세요.';return}
    try{
      // One row per source in each request. Never repeat a visible question.
      for(let i=0;i<copies;i++){
        const round=entries.filter((_,index)=>index%copies===i);
        const visible=entries.filter(e=>e.data).map(e=>e.data.ref);
        await draw(round,visible,page);
        if(!page.isConnected)return;
        const missing=round.filter(e=>!e.data);
        for(const entry of missing)await recycle(entry,entries.map(e=>e.data?.ref).filter(Boolean));
        if(!page.isConnected)return;
        if(round.some(e=>!e.data))throw Error('서로 다른 문제를 충분히 찾지 못했어요. 문제당 개수를 줄여 주세요.');
      }
    }catch(e){note.textContent=e.message;return}
    markVisible(entries);
    async function recycle(entry,visible){
      // Release the least recently used off-sheet item first, never another tier.
      const history=[...remember(entry.row.id)].filter(ref=>!visible.includes(ref));
      let lo=1,hi=history.length;
      const request={ids:[entry.row.id],level,generate:true,seed:seed(),skip:visible};
      while(page.isConnected&&lo<hi){
        const mid=(lo+hi)>>1;
        const [available]=await api('/api/variants',{...request,recent:[history.slice(mid)]});
        if(available)hi=mid;
        else lo=mid+1;
      }
      return (await draw([entry],visible.concat(history.slice(lo)),page,false))[0];
    }
    const keys=new WeakMap();
    async function swap(entry,button){
      busy(true);note.textContent='이 문제만 바꾸고 있어요.';
      try{
        const skip=new Set(entries.map(e=>e.data.ref));
        let [data]=await draw([entry],[...skip],page);
        if(page.isConnected&&!data&&entry.data.canSwap)data=await recycle(entry,[...skip]);
        if(!page.isConnected)return;
        if(!data){note.textContent=where(entry.row)+' · 더 바꿀 문제가 없어 지금 문제를 유지했어요.';entry.data.canSwap=false;button.hidden=true;return}
        const next=question(entry,entries.indexOf(entry));
        button.closest('section').replaceWith(next);
        markVisible(entries.filter(e=>e.row.id===entry.row.id));
        next.querySelector('button')?.focus({preventScroll:true});
        note.textContent=(entries.indexOf(entry)+1)+'번만 바꿨어요.';
      }catch(e){note.textContent=e.message}finally{busy(false)}
    }
    function question(entry,i){
      const {data,row}=entry;
      const box=el('section','worksheet-question');
      box.dataset.ref=data.ref;
      const head=el('div','worksheet-qhead');
      head.append(el('strong','worksheet-qnumber',(i+1)+'.'),el('small','worksheet-locator',where(row)+' · '+(data.kind==='단원 연습'?'단원 연습':'유사문제')));
      if(!teacher&&data.canSwap){
        const b=btn('바꾸기 ↻',()=>swap(entry,b),'swap');b.setAttribute('aria-label',(i+1)+'번 문제 바꾸기');head.append(b);
      }
      const prompt=data.prompt.replace(/오른쪽 그림/g,'아래 그림').replace(/오른쪽 표/g,'아래 표').replace(/^같은 그림에서/,'그림에서');
      box.append(head,el('p','worksheet-prompt',prompt));
      function picture(s){
        if(!s)return;
        const v=el('div','worksheet-visual');
        drawVisual(v,s);
        if(v.shadowRoot?.querySelector('svg.angle-target'))box.classList.add('angle-question');
        const style=el('style','','@media print{.visual-content:has(> svg:only-child) svg{max-height:59mm}.visual-content:has(> svg:only-child) svg.angle-target{width:100%;max-height:74mm}}');
        v.shadowRoot?.append(style);box.append(v);
      }
      picture(data.visual);
      if(teacher){
        const key=keys.get(entry.request)[entry.index];
        const block=el('div','worksheet-key');
        block.append(el('p','worksheet-answer','정답　'+answer(key.answer)),el('p','worksheet-solution',key.solution));
        box.append(block);picture(key.solpic);
      }else box.append(el('div','worksheet-workspace worksheet-lines'));
      return box;
    }
    async function render(key){
      if(!page.isConnected)return;
      busy(true);
      try{
        if(key){
          note.textContent='답과 풀이를 확인하고 있어요.';
          for(const request of new Set(entries.map(e=>e.request))){
            if(!keys.has(request))keys.set(request,await api('/api/variants',{...request,key:true}));
          }
          for(const e of entries){
            const match=keys.get(e.request)[e.index];
            if(match?.prompt!==e.data.prompt||match?.ref!==e.data.ref||match.source!==e.row.id||match.version!==e.data.version)
              throw Error('문제와 답지 버전이 달라요. 다시 만들어 주세요.');
          }
        }
        if(!page.isConnected)return;
        teacher=key;
        const paper=el('article','worksheet-paper '+(teacher?'is-teacher':'is-student'));
        const head=el('header','worksheet-head');
        const practice=entries.filter(e=>e.data.kind==='단원 연습').length;
        const title=practice?(practice===entries.length?'단원 연습':'연습문제'):'유사문제';
        head.append(el('div','worksheet-title',teacher?'정답과 풀이':'사고력 수학 · '+title),el('p','worksheet-subtitle',[...new Set(sources.map(e=>e.row.code?e.row.book:course.name))].join(' / ')+' · '+levels[level]+' · '+entries.length+'문제'));
        if(!teacher)head.append(el('div','worksheet-student-line','이름 ____________________　 날짜 ____________'));
        paper.append(head,...entries.map(question));output.replaceChildren(paper);
        toggle.textContent=teacher?'학생용 문제지':'교사용 풀이';
        print.textContent=teacher?'답지 인쇄':'문제지 인쇄';
        note.textContent='';
      }catch(e){note.textContent=e.message}finally{busy(false)}
    }
    await render(false);
  }
  return {bind,show,refresh,useBook};
}
