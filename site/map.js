import { linkedBookLabel, otherBooks } from './worksheet.js';
const $ = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined && text !== null) el.textContent = String(text);
  return el;
};

const svgEl = (tag, attrs = {}) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
};

const esc = value => String(value ?? '').trim();
const sampleLabel = row => [row.book, row.chapter && `${row.chapter}단원`, row.unit, row.page && `${row.page}쪽`, row.number].filter(Boolean).join(' · ');
const relationLabel = (value, position) => {
  const raw = esc(value);
  if (!raw || /[A-Za-z]/.test(raw)) return position === 'left' ? '관련 기초' : position === 'right' ? '다음으로 연결' : '살펴보는 유형';
  return raw;
};

export function mountMap(container, { graph, row, diagnosis, preview, openQuestion, focusType, close, bookTrail } = {}) {
  if (!container) throw new TypeError('mountMap에는 표시할 container가 필요합니다.');
  graph = otherBooks(graph, row);
  let disposed = false;
  let chosen = null;
  let requestNo = 0;
  let toggles = { types: true, curriculum: true };
  const prior = document.createDocumentFragment();
  while (container.firstChild) prior.append(container.firstChild);

  const panel = $('section', 'flowmap');
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', 'flowmap-title');
  const header = $('header', 'flowmap__header');
  const heading = $('div', 'flowmap__heading');
  heading.append($('div', 'flowmap__eyebrow', '나의 학습 흐름'));
  const title = $('h2', '', '사고력 연결 지도'); title.id = 'flowmap-title'; heading.append(title);
  const closeButton = $('button', 'flowmap__close', '닫기');
  closeButton.type = 'button'; closeButton.setAttribute('aria-label', '지도 닫기');
  closeButton.addEventListener('click', () => close?.());
  header.append(heading, closeButton);

  const intro = $('div', 'flowmap__intro');
  intro.append($('span', 'flowmap__book', row?.book || '선택한 문제'), $('strong', '', [row?.chapter && row.chapter+'단원',row?.unit, row?.page && row.page+'쪽',row?.number].filter(Boolean).join(' · ') || '문항 진단'));
  const actions = $('div', 'flowmap__toolbar');
  const togglesWrap = $('div', 'flowmap__toggles');
  const makeToggle = (key, label) => {
    const b = $('button', 'flowmap__toggle', label); b.type = 'button'; b.setAttribute('aria-pressed', 'true');
    b.addEventListener('click', () => { if(toggles[key] && !toggles[key==='types'?'curriculum':'types']){
        const other=key==='types'?'curriculum':'types';
        toggles[other]=true;togglesWrap.children[other==='types'?0:1].setAttribute('aria-pressed','true');
      }
      toggles[key] = !toggles[key]; b.setAttribute('aria-pressed', String(toggles[key])); renderDiagnosis(); renderMap(); });
    togglesWrap.append(b);
  };
  makeToggle('types', '사고력 유형'); makeToggle('curriculum', '교과 연결');
  const replay = $('button', 'flowmap__replay', '흐름 다시 보기'); replay.type = 'button'; replay.addEventListener('click', () => {
    panel.classList.remove('is-playing');
    drawConnections();
    void panel.offsetWidth;
    for(const item of panel.querySelectorAll('.flowmap__type'))item.style.removeProperty('animation');
    panel.classList.add('is-playing');
  });
  const zoom=$('div','flowmap__zoom');
  let scale=100;
  const resize=value=>{
    scale=Math.max(75,Math.min(175,value));
    canvas.style.zoom=String(scale/100);
    canvas.style.width=Math.max(100,10000/scale)+'%';
    reset.textContent=scale+'%'; minus.disabled=scale<=75; plus.disabled=scale>=175;
    requestAnimationFrame(drawConnections);
  };
  const control=(text,desc,fn)=>{
    const b=$('button','',text); b.type='button'; b.setAttribute('aria-label',desc); b.onclick=fn;return b;
  };
  const minus=control('−','지도 축소',()=>resize(scale-25)), plus=control('+','지도 확대',()=>resize(scale+25));
  const reset=control('100%','지도 크기 초기화',()=>resize(100));
  zoom.append(minus,reset,plus);
  actions.append(togglesWrap, zoom,replay);

  const canvas = $('div', 'flowmap__canvas');
  const mapSvg = svgEl('svg', { class: 'flowmap__connectors', viewBox: '0 0 1000 350', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  const lanes = $('div', 'flowmap__lanes');
  const leftLane = $('div', 'flowmap__lane flowmap__lane--left');
  const centerLane = $('div', 'flowmap__lane flowmap__lane--center');
  const rightLane = $('div', 'flowmap__lane flowmap__lane--right');
  lanes.append(leftLane, centerLane, rightLane); canvas.append(mapSvg, lanes);
  const peerSection = $('section', 'flowmap__peers');
  const diagnosisBox = $('section', 'flowmap__diagnosis');
  const curriculumSection = $('section', 'flowmap__curriculum');
  const detail = $('aside', 'flowmap__detail'); detail.setAttribute('aria-live', 'polite');
  const workspace=$('div','flowmap__workspace'), body=$('div','flowmap__body');
  const suggested=$('div','flowmap__meta');
  if (row?.tids?.length>1) {
    const linked=$('div','flowmap__alternatives');
    linked.append($('span','','이 문제와 연결된 유형 후보'));
    row.tids.forEach((tid,i)=>{
      const b=$('button','flowmap__focus',row.typeNames[i]);
      b.type='button';
      b.disabled=tid===graph.center.type;
      b.onclick=()=>focusType?.(tid);
      linked.append(b);
    });
    suggested.append(linked);
  }
  if (row?.tids?.includes(graph.center.type)) {
    const notes=[];
    if(row.proposed)notes.push('교재 분석에서 찾은 유형 후보');
    if(row.level)notes.push('문항 난이도 후보 '+row.level);
    else if(row.tids[0]===graph.center.type && row.typeBands?.length)
      notes.push('유형 난이도 후보 '+row.typeBands.join('·')+'단계 (이 문제의 난이도는 확인 중)');
    else notes.push('문항 난이도 확인 중');
    if(row.need?.length)notes.push('먼저 확인해 볼 기초  ·  '+row.need.join(', '));
    if(notes.length)suggested.append($('p','',notes.join('　/　')));
    if(row.basis)suggested.append($('p','',row.basis));
  }
  const trail = bookTrail?.(graph.bookRoutes,graph.peers);
  const viewport=$('div','flowmap__viewport');
  viewport.append(canvas);
  body.append(viewport,curriculumSection,suggested);
  if (trail) body.append(trail);
  body.append(peerSection);
  workspace.append(body,detail);
  panel.append(header, intro, diagnosisBox, actions, workspace);
  container.append(panel);

  function typeNode(point, position) {
    const box = $('article', `flowmap__type flowmap__type--${position}`);
    const button = $('button', 'flowmap__type-button'); button.type = 'button';
    button.append($('span', 'flowmap__relation', point.school ? '교과 · '+point.when : ({left:'어디에서 막혔을까요?',center:'지금 살펴볼 유형',right:'다음에 쓰이는 곳'})[position]), $('strong', '', point.name || '유형'));
    const example = point.example;
    if(example?.book && !point.school) {
      const source = [example.book, example.page && example.page+'쪽', example.number].filter(Boolean).join(' · ');
      button.append($('span', 'flowmap__source', source));
    }
    if(point.candidate)box.classList.add('is-candidate');
    if (!point.example && position!=='center') button.append($('span','flowmap__why','예시 준비 중'));
    if (point.skill && position==='center') button.append($('span', 'flowmap__skill', point.skill));
    if (point.area && position==='center' && !/[a-z]{3,}/i.test(point.area)) button.append($('span', 'flowmap__area', point.area));
    button.addEventListener('mouseenter', () => { if (!compact()) showDetail(point); });
    button.addEventListener('focus', () => { if (!compact()) showDetail(point); });
    button.addEventListener('click', () => showDetail(point, true));
    if (position !== 'center' && !point.school) {
      const focus = $('button', 'flowmap__focus', '이 유형 중심으로 보기'); focus.type = 'button';
      focus.addEventListener('click', event => { event.stopPropagation(); focusType?.(point.type); });
      box.append(button, focus);
    } else box.append(button);
    return box;
  }

  function compact(){return matchMedia('(max-width: 960px)').matches;}
  function currentPoint() {
    return row?.tids?.includes(graph.center.type) ? {...graph.center, example:row} : graph.center;
  }
  function renderMap() {
    if(!toggles.types&&!toggles.curriculum){
      toggles.curriculum=true;togglesWrap.children[1].setAttribute('aria-pressed','true');
    }
    zoom.hidden=viewport.hidden=replay.hidden=suggested.hidden=!toggles.types;
    workspace.classList.toggle('show-types',toggles.types);
    leftLane.replaceChildren(); centerLane.replaceChildren(); rightLane.replaceChildren(); mapSvg.replaceChildren();
    leftLane.hidden = !toggles.types; rightLane.hidden = !toggles.types;
    function side(key,role) {
      if(!toggles.types)return [];
      if(graph[key]?.length)return graph[key];
      if(!toggles.curriculum)return [];
      return (graph.curricula||[]).filter(c=>c.role===role).slice(0,1)
        .map(c=>({...c,school:true,candidate:/후보/.test(c.basis),why:c.basis}));
    }
    const left=side('left','base'),right=side('right','later');
    canvas.points={left,right};
    left.forEach(p => leftLane.append(typeNode(p, 'left')));
    if (graph?.center) centerLane.append(typeNode(currentPoint(), 'center'));
    right.forEach(p => rightLane.append(typeNode(p, 'right')));
    if(!left.length && !right.length) centerLane.append($('p','flowmap__empty','앞뒤로 이어지는 유형을 확인하고 있어요.'));
    requestAnimationFrame(drawConnections);
    if (trail) trail.hidden = !toggles.types;
    peerSection.hidden = !toggles.types;
    renderPeers(); renderCurricula();
    if (!compact() && toggles.types && graph?.center) showDetail(currentPoint());
    else if(!toggles.types){detail.classList.remove('is-open');chosen=null;}
  }

  function drawConnections() {
    if (disposed || !canvas.isConnected) return;
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, bounds.width), height = Math.max(1, bounds.height);
    mapSvg.setAttribute('viewBox', `0 0 ${width} ${height}`); mapSvg.replaceChildren();
    const center = centerLane.querySelector('.flowmap__type');
    if (!center) return;
    const vertical=matchMedia('(max-width: 650px)').matches;
    const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left - bounds.left, right: r.right - bounds.left, y: r.top - bounds.top + r.height / 2, x:r.left-bounds.left+r.width/2,top:r.top-bounds.top,bottom:r.bottom-bounds.top }; };
    const defs=svgEl('defs',{});
    for(const [key,color] of [['left','#128375'],['right','#d46129']]){
      const marker=svgEl('marker',{id:'flow-'+key,markerWidth:12,markerHeight:12,markerUnits:'userSpaceOnUse',orient:'auto',refX:10,refY:6});
      marker.append(svgEl('path',{fill:color,d:'M0 0 L12 6 L0 12 L3 6 Z'}));
      defs.append(marker);
    }
    mapSvg.append(defs);
    const mid = rect(center);
    const connect = (lane, side) => lane.querySelectorAll('.flowmap__type').forEach((node,index) => {
      const p = rect(node);
      const x1 = side === 'left' ? p.right : mid.right, y1 = side === 'left' ? p.y : mid.y;
      const x2 = side === 'left' ? mid.left : p.left, y2 = side === 'left' ? mid.y : p.y;
      const span = Math.max(22, Math.abs(x2 - x1) * .48);
      const [a,b]=side==='left'?[p,mid]:[mid,p];
      const rail=side==='left'?8:width-8;
      const multi=vertical && lane.children.length>1;
      const d = multi ? (side==='left'
        ? 'M '+a.left+' '+a.y+' H '+rail+' V '+(b.top-19)+' H '+b.x+' V '+(b.top-5)
        : 'M '+a.x+' '+a.bottom+' V '+(a.bottom+19)+' H '+rail+' V '+b.y+' H '+(b.right+5))
        : vertical ? 'M '+a.x+' '+a.bottom+' C '+a.x+' '+(a.bottom+20)+' '+b.x+' '+(b.top-20)+' '+b.x+' '+(b.top-6)
        : 'M '+x1+' '+y1+' C '+(x1+span)+' '+y1+' '+(x2-span)+' '+y2+' '+(x2-6)+' '+y2;
      const path=svgEl('path',{d,pathLength:1,class:'flowmap__path flowmap__path--'+side,'marker-end':'url(#flow-'+side+')'});
      const dot=svgEl('circle',{r:5,fill:'#ffd351',stroke:'#173d3c','stroke-width':1.4,class:'flowmap__dot'});
      dot.style.offsetPath='path("'+d+'")';
      dot.style.animationDelay=side==='left'?'.1s':'.95s';
      mapSvg.append(path,dot);
      const highlight=on=>{path.classList.toggle('selected',on);node.classList.toggle('selected',on)};
      node.onmouseenter=node.onfocusin=()=>highlight(true);
      node.onmouseleave=node.onfocusout=()=>highlight(false);
      const target=svgEl('path',{d,stroke:'transparent','stroke-width':18,fill:'none',class:'flowmap__hit'});
      target.addEventListener('click',()=>showDetail(canvas.points[side][index],true));
      mapSvg.append(target);
    });
    connect(leftLane, 'left'); connect(rightLane, 'right');

  }

  function renderPeers() {
    peerSection.replaceChildren();
    if (graph.compare?.length) {
      peerSection.append($('h3','','나란히 비교해 볼 유형'));
      for(const p of graph.compare){
        const b=$('button','flowmap__peer');
        b.type='button';
        b.append($('strong','',p.name),$('span','',p.why||'두 문제의 조건을 비교해 보세요.'));
        b.onmouseenter=b.onfocus=()=>{if(!compact())showDetail(p)};
        b.onclick=()=>showDetail(p,true);
        peerSection.append(b);
      }
    }
    const peers = toggles.types ? (graph?.peers || []) : [];
    peerSection.append($('h3', '', '다른 교재에서 만나는 관련 문제'), $('p', 'flowmap__section-note', '풀이 방법이 비슷해도 필요한 계산이나 난이도는 다를 수 있어요.'));
    if (!peers.length) peerSection.append($('p', 'flowmap__empty', trail ? '바로 열 수 있는 다른 교재 문항은 아직 없어요.' : '연결된 다른 교재 문항이 아직 없습니다.'));
    else {
      const list = $('div', 'flowmap__peer-list');
      const rest = $('div', 'flowmap__peer-list');
      (bookTrail ? peers : peers.slice(0, 8)).forEach((peer, index) => {
        const b = $('button', 'flowmap__peer'); b.type = 'button';
        b.append($('strong', '', peer.book || '교재'), $('span', '', [peer.bookRef||peer.relatedSkill?peer.linkLabel||'연결 연습':peer.fc?'유형 예시':'교재 문제',peer.chapter && peer.chapter+'단원',peer.unit, peer.number, peer.page && `${peer.page}쪽`].filter(Boolean).join(' · ')));
        b.addEventListener('mouseenter', () => {if(!compact())showRowDetail(peer)}); b.addEventListener('focus', () => {if(!compact())showRowDetail(peer)}); b.addEventListener('click', () => showRowDetail(peer, true));
        (index < 8 ? list : rest).append(b);
      }); peerSection.append(list);
      if (rest.childElementCount) {
        const more = $('details', 'connections-more');
        more.append($('summary', '', '관련 문제 ' + rest.childElementCount + '개 더 보기'), rest);
        peerSection.append(more);
      }
    }
  }

  function renderCurricula() {
    curriculumSection.replaceChildren(); curriculumSection.hidden = !toggles.curriculum;
    curriculumSection.append($('h3', '', '학교 교과와 연결'), $('p', 'flowmap__section-note', '같은 생각이 쓰이는 단원 후보예요. 이 학년까지 배워야 한다는 뜻은 아니에요.'));
    const order=({when=''})=> (/고등/.test(when)?200:/중학/.test(when)?100:0)+10*Number(when.match(/(\d)학년/)?.[1]||0)+Number(when.match(/(\d)학기/)?.[1]||0);
    const items = [...(graph?.curricula || [])].sort((a,b)=>order(a)-order(b));
    if (!items.length) curriculumSection.append($('p', 'flowmap__empty', '연결된 교과 단원이 없습니다.'));
    else {
      const list = $('div', 'flowmap__curriculum-list');
      items.forEach(item => {
        const card = $('div', 'flowmap__curriculum-card');
        if(item.role)card.append($('b','', item.role==='base'?'먼저 익힐 개념':'이어 배울 개념'));
        card.append($('span', 'flowmap__semester', item.when || '교과'), $('strong', '', item.name || '단원명 확인 중'), $('small', '', item.basis || '참고 연결'));
        list.append(card);
      }); curriculumSection.append(list);
    }
  }

  function renderDiagnosis() {
    diagnosisBox.replaceChildren();
    const checks = diagnosis?.checks || [];
    const diagnosisHead = $('div', 'flowmap__diagnosis-head');
    diagnosisHead.append($('div', 'flowmap__diagnosis-title', '풀이 흐름'), $('span', `flowmap__result ${diagnosis?.wrong ? 'is-wrong' : 'is-ok'}`, diagnosis ? (diagnosis.wrong ? '확인할 지점이 있어요' : '확인 완료') : '연결 유형 탐색'));
    diagnosisBox.append(diagnosisHead);
    if (!checks.length && diagnosis?.summary) diagnosisBox.append($('p', 'flowmap__summary', diagnosis.summary));
    const failedByCheck = checks.findIndex(c => !c.correct);
    const failedByTitle = diagnosis?.step ? checks.findIndex(c => c.title === diagnosis.step) : -1;
    const failed = failedByTitle >= 0 ? failedByTitle : failedByCheck;
    diagnosisBox.hidden=!diagnosis;
    if (!checks.length) return;
    const list = $('ol', 'flowmap__steps');
    checks.forEach((check, i) => {
      const item = $('li', `flowmap__step ${failed === i ? 'is-failed' : ''} ${failed >= 0 && i > failed && !check.correct ? 'is-hypothesis' : ''}`);
      const status = failed === i ? '여기서 확인이 필요해요' : check.correct ? '확인됨' : failed >= 0 && i > failed ? '이후 단계에서 추가 확인' : '확인 필요';
      const copy = $('div', 'flowmap__step-copy');
      copy.append($('strong', '', check.title || `풀이 단계 ${i + 1}`), $('span', 'flowmap__step-status', status));
      if (failed === i) item.setAttribute('aria-current', 'step');
      item.append($('span', 'flowmap__step-index', String(i + 1).padStart(2, '0')), copy);
      list.append(item);
    });
    diagnosisBox.append(list);
    const next = toggles.types ? graph?.right?.[0] : null;
    if (failed >= 0 && next) {
      const hints={
        QR24:['모두 한 종류라고 생각한 뒤 기준이 되는 값을 먼저 구해 보세요.','한 번 잃는 경우를 한 번 얻는 경우로 바꾸면 두 양을 더한 만큼 달라져요.','전체 차이를 한 번 바꿀 때의 차이로 나누면 횟수를 구할 수 있어요.'],
        AG02:['길이가 같은 두 변의 맞은편 각부터 표시해 보세요.','두 밑각의 합을 180°에서 빼면 꼭지각을 찾을 수 있어요.','꼭지각을 뺀 나머지가 두 밑각의 합이에요.'],
        CB01:['보이는 기둥마다 몇 층인지 나누어 세어 보세요.','윗칸을 받치는 아래 칸이 가려져 있어도 빠뜨리지 마세요.'],
        FO01:['접은 선의 양쪽에서 같은 거리의 점을 찾아보세요.','마지막으로 접은 선부터 한 번씩 펼쳐 보세요.'],
        CR02:['일의 자리에 올 수 있는 숫자부터 좁혀 보세요.','앞자리로 넘긴 수를 다음 자리의 계산에 넣었는지 살펴보세요.']
      };
      const tip=({QR24:'QR25',FO01:'FO02',CB01:'CB02',AG02:'AG23',CR02:'CR03'})[graph.center.type]===next.type && hints[graph.center.type]?.[failed];
      const copy=tip || ('‘'+checks[failed].title+'’ 단계를 다시 연습한 뒤 두 문제의 조건을 비교해 보세요.');
      diagnosisBox.append($('p','flowmap__hypothesis','다음 유형인 ‘'+next.name+'’에서도 이 부분을 살펴보세요. '+copy));
    }
  }

  function showRowDetail(r, scroll = false) {
    const point = { type: (graph?.center || {}).type, name: r.book, example: r, why: r.linkReason || '연결된 문항 예시', skill: '', relation: '' };
    showDetail(point, scroll);
  }

  async function showDetail(point, scroll = false) {
    chosen = point;
    const n = ++requestNo;
    detail.scrollTop=0;detail.replaceChildren(); detail.className = 'flowmap__detail is-open';
    detail.append($('button', 'flowmap__detail-close', '닫기'), $('span', 'flowmap__detail-kicker', linkedBookLabel(point.example, '교재 문제 미리보기') || (point.example?.fc ? '유형 예시' : '교재 문제 미리보기')), $('h3', '', point.name || '연결된 유형'));
    detail.querySelector('.flowmap__detail-close').addEventListener('click', () => { requestNo++;detail.className = 'flowmap__detail'; detail.replaceChildren(); chosen = null; });
    if (point.why && point.why!=='연결된 문항 예시') detail.append($('p', 'flowmap__detail-why', (point.candidate?'연결 후보 · ':'연결한 이유 · ')+point.why));
    if (point.skill) detail.append($('p', 'flowmap__detail-skill', point.skill));
    const ex = point.example;
    if (!ex) { detail.append($('p', 'flowmap__empty', point.why || '연결 관계와 이 유형에서 기르는 능력을 살펴보세요.')); return; }
    detail.append($('p', 'flowmap__sample-meta', sampleLabel(ex) || '연결된 문제'));
    const question = $('div', 'flowmap__sample'); question.append($('p', 'flowmap__loading', '문제 예시를 불러오는 중…')); detail.append(question);
    const controls = $('div', 'flowmap__detail-actions');
    const open = $('button', 'flowmap__open-question', '이 문제 열기'); open.type = 'button'; open.addEventListener('click', () => openQuestion?.(ex.id));
    controls.append(open);
    if (!point.school && point.type && point.type !== graph?.center?.type) {
      const recenter = $('button', 'flowmap__recenter', '이 유형 중심으로 보기'); recenter.type = 'button'; recenter.addEventListener('click', () => focusType?.(point.type)); controls.append(recenter);
    }
    detail.append(controls);
    if (scroll && compact()) detail.querySelector('button').focus({preventScroll:true});
    try {
      const data = await preview?.(ex.id);
      if (disposed || n !== requestNo || !detail.isConnected) return;
      question.replaceChildren();
      if (data?.prompt) question.append($('p', 'flowmap__prompt', data.prompt));
      if (data?.visual && typeof window.drawVisual === 'function') {
        const host = $('div', 'flowmap__visual'); question.append(host); window.drawVisual(host, data.visual);
      }
      if (!data?.prompt && !data?.visual) question.append($('p', 'flowmap__empty', '문제 미리보기가 없습니다. 문항을 열어 확인할 수 있습니다.'));

    } catch {
      if (!disposed && n === requestNo) question.replaceChildren($('p', 'flowmap__empty', '문제 미리보기를 불러오지 못했습니다. 문항을 열어 확인할 수 있습니다.'));
    }
  }

  function observeSize() {
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      panel.style.setProperty('--flowmap-width', `${Math.max(280, panel.clientWidth)}px`);
      drawConnections();
    });
    observer.observe(panel); observer.observe(canvas); panel._flowmapObserver = observer;
  }

  renderDiagnosis(); renderMap(); observeSize();
  panel.classList.add('is-playing');
  const dispose = () => {
    disposed = true; requestNo++; panel._flowmapObserver?.disconnect();
    container.replaceChildren(); container.append(prior);
  };
  return {
    update(next = {}) {
      const changedType = next.graph?.center?.type && next.graph.center.type !== graph?.center?.type;
      graph = next.graph || graph; row = next.row || row;
      diagnosis = changedType ? (next.diagnosis || null) : (next.diagnosis ?? diagnosis);
      chosen = null; renderDiagnosis(); renderMap();
    },
    dispose,
    destroy: dispose
  };
}
