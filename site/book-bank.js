import {search} from './public_search.js?v=intro1';

const filters=new Map();
export function bookBank(host,{scope,title,rows,volumes,batch,selection,api,esc}){
  const fields=scope==='fields'||scope==='fields-intro';
  const state=filters.get(scope)||{volume:'',chapter:'',term:'',mode:'similar'};
  filters.set(scope,state);
  host.innerHTML=`<section class="page book-bank ${fields?'bb-fields':'bb-olympiad'}">
    <a class="hub-back" href="#${fields?scope:'olympiad/1'}">← 어드바이저로 돌아가기</a>
    <header><h1>${esc(title)}</h1><span>총 ${rows.length}문항</span></header>
    <div class="bb-modes" role="group" aria-label="시험지에 넣을 문제">
      <button data-mode="similar">유사문제 만들기</button><button data-mode="original">교재 문제 담기</button>
    </div>
    <div class="bb-filters">
      ${fields?`<select aria-label="권"><option value="">상·중·하 전체</option>${volumes.map(v=>`<option value="${v.slug}">${v.label}권</option>`).join('')}</select>`:''}
      <select aria-label="단원"></select>
      <input type="search" placeholder="단원명, 쪽수, 문제 번호로 찾기" aria-label="이 교재에서 문제 찾기" maxlength="150">
    </div>
    <div class="bb-summary"><strong role="status"></strong><button type="button">필터 초기화</button></div>
    <div class="bb-list"></div>
    <dialog class="bb-peek" aria-labelledby="bb-source">
      <div class="bb-head"><strong id="bb-source"></strong><button type="button" aria-label="미리보기 닫기">×</button></div>
      <div class="bb-body"></div>
    </dialog>
  </section>`;
  const volume=host.querySelector('[aria-label="권"]'),chapter=host.querySelector('[aria-label="단원"]');
  const query=host.querySelector('input'),list=host.querySelector('.bb-list');
  const modes=host.querySelectorAll('[data-mode]');
  const group=r=>(r.volume||'')+'-'+r.chapter;
  const section=r=>[fields?r.book.slice(-1)+'권':'',r.chapter+'단원',r.unit].filter(Boolean).join(' ');
  const peek=host.querySelector('.bb-peek'),body=peek.querySelector('.bb-body');
  let active,showTimer,hideTimer,revision=0;
  function close(){
    clearTimeout(showTimer);clearTimeout(hideTimer);revision++;
    active?.classList.remove('bb-active');
    active=null;
    if(peek.open)peek.close();
  }
  async function show(card,r,x,modal=false){
    close();
    if(!card.isConnected)return;
    const ticket=revision;
    active=card;
    card.classList.add('bb-active');
    peek.querySelector('strong').textContent=[r.book,r.chapter+'단원',r.page+'쪽',r.number].join(' · ');
    body.textContent='문제를 불러오고 있어요.';
    if(modal){
      peek.style.removeProperty('left');peek.style.removeProperty('top');
      peek.showModal();
    }else{
      // Opening a modal on hover would steal keyboard focus from the list.
      peek.setAttribute('open','');
    }
    function position(){
      if(modal)return;
      const box=card.getBoundingClientRect();
      const w=peek.offsetWidth,h=peek.offsetHeight;
      const left=x<innerWidth/2?Math.min(x+24,innerWidth-w-12):Math.max(12,x-w-24);
      const bottom=Math.max(...[...document.querySelectorAll('.selection-dock')].map(d=>d.offsetHeight),0);
      peek.style.left=left+'px';
      peek.style.top=Math.max(10,Math.min(box.top+box.height/2-h/2,innerHeight-h-bottom-10))+'px';
    }
    position();
    try{
      const item=await api('/api/item?id='+r.id);
      if(ticket!==revision||!peek.isConnected)return;
      const prompt=document.createElement('p');
      prompt.textContent=item.prompt||'이 문제는 미리보기를 준비하고 있어요.';
      body.replaceChildren(prompt);
      if(item.visual){
        const figure=document.createElement('div');body.append(figure);
        window.drawVisual(figure,item.visual);
      }
    }catch{if(ticket!==revision)return;body.textContent='미리보기를 불러오지 못했어요. 문제·풀이에서 다시 열어 보세요.'}
    body.scrollTop=0;position();
  }
  function later(){
    clearTimeout(showTimer);clearTimeout(hideTimer);
    if(!peek.matches(':modal'))hideTimer=setTimeout(close,180);
  }
  function bindPreview(card,r){
    const trigger=card.querySelector('.bb-view');
    trigger.onclick=()=>show(card,r,0,true);
    card.onpointerenter=e=>{
      if(e.pointerType!=='mouse'||peek.matches(':modal'))return;
      clearTimeout(hideTimer);clearTimeout(showTimer);
      if(active===card)return;
      const x=e.clientX;
      showTimer=setTimeout(()=>show(card,r,x),180);
    };
    card.onpointerleave=later;
    card.firstElementChild.addEventListener('click',close);
  }
  peek.onpointerenter=()=>clearTimeout(hideTimer);
  peek.onpointerleave=later;
  peek.oncancel=close;
  peek.querySelector('button').onclick=close;
  peek.onclick=e=>{if(e.target===peek)close()};
  const escClose=e=>{if(e.key==='Escape')close()};
  const onMove=()=>{if(!peek.matches(':modal'))close()};
  window.addEventListener('keydown',escClose);
  window.addEventListener('scroll',onMove);
  window.addEventListener('resize',onMove);
  function units(){
    const groups=new Map(rows.filter(r=>!state.volume||state.volume===r.volume).map(r=>[group(r),section(r)]));
    chapter.replaceChildren(new Option('모든 단원',''));
    for(const [id,label] of groups)chapter.add(new Option(label,id));
    chapter.value=state.chapter;
    if(volume)volume.value=state.volume;
    query.value=state.term;
  }
  function draw(){
    const similar=state.mode==='similar';
    host.querySelector('.book-bank').dataset.bankMode=state.mode;
    for(const b of modes)b.setAttribute('aria-pressed',b.dataset.mode===state.mode);
    const found=state.term.trim()?search(state.term,rows,rows.length):rows;
    const visible=found.filter(r=>(!state.volume||r.volume===state.volume)&&(!state.chapter||group(r)===state.chapter));
    host.querySelector('[role=status]').textContent=visible.length+'문항';
    close();
    list.replaceChildren();
    if(!visible.length){list.textContent='이 교재에서 찾지 못했어요. 단원이나 검색어를 바꿔 보세요.';return}
    const sections=new Map();
    for(const r of visible){
      const id=group(r);
      if(!sections.has(id)){
        const block=document.createElement('section');
        block.innerHTML=`<h2>${esc(section(r))}</h2>`;
        sections.set(id,block);list.append(block);
      }
      const card=document.createElement('div');
      card.className='bb-item';
      const label=[r.page+'쪽',r.number,r.level&&r.level+'단계'].filter(Boolean).join(' · ');
      card.innerHTML=`<button type="button" data-preview="${r.id}"><span><small>${esc(label)}</small><strong>${esc(r.caption||r.unit)}</strong></span></button><button type="button" class="bb-view" aria-haspopup="dialog">미리보기</button><a href="#q/${r.id}">문제·풀이 ↗</a>`;
      const pick=card.firstElementChild;
      if(similar)batch.bind(pick,r);
      else selection.add(pick,r,'main');
      bindPreview(card,r);
      sections.get(id).append(card);
    }
    batch.refresh();selection.refresh();
  }
  if(volume)volume.onchange=()=>{state.volume=volume.value;state.chapter='';units();draw()};
  chapter.onchange=()=>{state.chapter=chapter.value;draw()};
  query.oninput=()=>{state.term=query.value;draw()};
  for(const b of modes)b.onclick=()=>{state.mode=b.dataset.mode;draw()};
  host.querySelector('.bb-summary button').onclick=()=>{state.term=state.chapter=state.volume='';units();draw()};
  units();draw();
  return ()=>{
    close();
    window.removeEventListener('keydown',escClose);
    window.removeEventListener('scroll',onMove);
    window.removeEventListener('resize',onMove);
  };
}
