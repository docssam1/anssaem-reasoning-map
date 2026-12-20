import {drawVisual} from './visual.js';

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
const where=r=>[r.chapter && r.chapter+'단원',r.page+'쪽',r.number].filter(Boolean).join(' · ');

export function batchPicker(api,course){
  const chosen=new Map(),seen=new Map();
  const dock=el('aside','selection-dock batch-dock');
  const count=el('strong',''),status=el('span','batch-warning');
  status.setAttribute('role','status');
  const open=btn('유사문제 만들기',()=>{location.hash='variants'},'batch-main');
  dock.append(count,status,btn('선택 해제',()=>{chosen.clear();refresh()}),open);
  document.body.append(dock);
  function refresh(){
    const paper=location.hash==='#variants'||location.hash==='#paper';
    dock.hidden=!chosen.size||paper;
    document.body.classList.toggle('batch-active',!dock.hidden);
    count.textContent=chosen.size+'문제 선택';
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
    b.dataset.pick=row.id;
    b.prepend(el('span','pick-order'));
    b.onclick=()=>{
      if(chosen.has(row.id))chosen.delete(row.id);
      else if(chosen.size<20)chosen.set(row.id,{row});
      refresh();
    };
  }
  async function draw(entries,skip=[],page){
    const request={ids:entries.map(e=>e.row.id),seed:seed(),skip};
    const results=await api('/api/variants',request);
    if(!page.isConnected)return [];
    results.forEach((data,i)=>{
      if(!data)return;
      const entry=entries[i];
      if(data.source!==entry.row.id)throw Error('문항 번호를 다시 확인해 주세요.');
      entry.data=data;entry.request=request;entry.index=i;
      if(!seen.has(data.source))seen.set(data.source,new Set());
      const recent=seen.get(data.source);
      recent.delete(data.ref);
      recent.add(data.ref);
      if(recent.size>150)recent.delete(recent.values().next().value);
    });
    return results;
  }
  async function show(host){
    refresh();
    const page=el('section','page batch-page'),actions=el('nav','batch-actions');
    const note=el('p','batch-note','문제를 만들고 있어요.');
    note.setAttribute('role','status');
    const output=el('div','worksheet-output');output.id='worksheet-output';
    const back=btn('← 다시 고르기',()=>chosen.size?history.back():location.replace('#chapters'));
    const toggle=btn('교사용 풀이',()=>render(!teacher));
    const print=btn('문제지 인쇄',()=>window.print(),'batch-main');
    actions.append(back,toggle,print);
    page.append(actions,note,output);host.replaceChildren(page);
    const entries=[...chosen.values()];
    let teacher=false;
    function busy(flag){
      toggle.disabled=print.disabled=flag;
      for(const b of output.querySelectorAll('.swap'))b.disabled=flag;
    }
    busy(true);
    if(!entries.length){note.textContent='단원에서 문제를 먼저 골라 주세요.';return}
    const pending=entries.filter(e=>!e.data);
    try{
      if(pending.length){
        const current=entries.filter(e=>e.data).map(e=>e.data.ref);
        const last=pending.map(e=>[...(seen.get(e.row.id)||[])].pop()).filter(Boolean);
        await draw(pending,current.concat(last),page);
        if(!page.isConnected)return;
        const missing=pending.filter(e=>!e.data);
        if(missing.length)await draw(missing,entries.filter(e=>e.data).map(e=>e.data.ref),page);
      }
      if(entries.some(e=>!e.data))throw Error('일부 문항을 만들지 못했어요. 다시 골라 주세요.');
    }catch(e){note.textContent=e.message;return}
    const keys=new WeakMap();
    async function swap(entry,button){
      busy(true);note.textContent='이 문제만 바꾸고 있어요.';
      try{
        const skip=new Set(entries.map(e=>e.data.ref));
        for(const ref of seen.get(entry.row.id))skip.add(ref);
        let [data]=await draw([entry],[...skip],page);
        // Narrow parameter ranges may run out. Keep the visible sheet distinct.
        if(page.isConnected&&!data&&entry.data.kind==='반복 생성'){
          [data]=await draw([entry],entries.map(e=>e.data.ref),page);
        }
        if(!page.isConnected)return;
        if(!data){note.textContent=where(entry.row)+' · 더 바꿀 문제가 없어 지금 문제를 유지했어요.';entry.data.canSwap=false;button.hidden=true;return}
        const next=question(entry,entries.indexOf(entry));
        button.closest('section').replaceWith(next);
        next.querySelector('button')?.focus({preventScroll:true});
        note.textContent=(entries.indexOf(entry)+1)+'번만 바꿨어요.';
      }catch(e){note.textContent=e.message}finally{busy(false)}
    }
    function question(entry,i){
      const {data,row}=entry;
      const box=el('section','worksheet-question');
      box.dataset.ref=data.ref;
      const head=el('div','worksheet-qhead');
      head.append(el('strong','worksheet-qnumber',(i+1)+'.'),el('small','worksheet-locator',where(row)+' · 유사문제'));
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
            if(match?.ref!==e.data.ref||match.source!==e.row.id||match.version!==e.data.version)
              throw Error('문제와 답지 버전이 달라요. 다시 만들어 주세요.');
          }
        }
        if(!page.isConnected)return;
        teacher=key;
        const paper=el('article','worksheet-paper '+(teacher?'is-teacher':'is-student'));
        const head=el('header','worksheet-head');
        head.append(el('div','worksheet-title',teacher?'정답과 풀이':'사고력 수학 · 유사문제'),el('p','worksheet-subtitle',course.name+'　'+entries.length+'문제'));
        if(!teacher)head.append(el('div','worksheet-student-line','이름 ____________________　 날짜 ____________'));
        paper.append(head,...entries.map(question));output.replaceChildren(paper);
        toggle.textContent=teacher?'학생용 문제지':'교사용 풀이';
        print.textContent=teacher?'답지 인쇄':'문제지 인쇄';
        note.textContent='';
      }catch(e){note.textContent=e.message}finally{busy(false)}
    }
    await render(false);
  }
  return {bind,show,refresh};
}
