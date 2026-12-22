import { drawVisual } from './visual.js';
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n};
const locator=r=>[r.book,r.chapter&&`${r.chapter}단원`,r.unit,r.page&&`${r.page}쪽`,r.number].filter(Boolean).join(' · ');
const textAnswer=value=>Array.isArray(value)?value.join(' · '):value&&typeof value==='object'
  ?Object.entries(value).map(([k,v])=>`${k}: ${Array.isArray(v)?v.join(' · '):String(v)}`).join(' / ')
  :value==null?'':String(value);
const modeQuery=(id,mode,endpoint='item')=>'/api/'+endpoint+'?'+new URLSearchParams({id,...(mode==='similar'?{similar:'1'}:mode==='example'?{example:'1'}:mode&&mode!=='main'?{practice:mode}:{})});
const printPrompt=text=>{const prompt=String(text||'');return prompt.startsWith('오른쪽 그림')&&!prompt.includes('왼쪽 그림')&&((prompt.match(/그림/g)||[]).length===1)?prompt.replace(/^오른쪽 그림/,'아래 그림'):prompt};
// The learning path can revisit a book. Related problems always come from another book.
export function otherBooks(graph, row) {
  const title = entry => String(entry?.book || '').normalize('NFC').replace(/\s/g, '');
  const source = title(row);
  const different = entry => {
    if (!entry || (row?.bid && row.bid === entry.bid) || (row?.id && row.id === entry.id)) return false;
    return source && title(entry) && source !== title(entry);
  };
  return { ...graph, peers: (graph?.peers || []).filter(different),
    bookRoutes: (graph?.bookRoutes || []).filter(different) };
}

export function linkedBookLabel(row, fallback = '연계 문항') {
  if (row?.ocrVerified) return '교재 원문';
  if (!row?.linkedBook) return '';
  return row.adapted ? '교재 바탕 편집 문항' : fallback;
}

export function sourceLabel(row, mode) {
  if (row.intro && (!mode || mode === 'main')) return '필즈 입문 교재 문제';
  if (mode === 'similar') return '같은 출처 · 유사문항';
  if (mode?.startsWith('easy-')) return '난이도 연습 · 더 쉽게';
  if (mode?.startsWith('same-')) return '난이도 연습 · 같은 난이도';
  if (mode?.startsWith('hard-')) return '난이도 연습 · 더 어렵게';
  return linkedBookLabel(row) || (row.fc ? '유형 예시' : row.original ? '편집 문항 · 교재 위치 연결' : '문제은행 문항');
}

export async function mountWorksheet(host,{rows,book,unit,api,audience,status}){
  if(!rows.length)return;
  if(rows.length>20){status.textContent='한 번에 20문항까지 인쇄할 수 있어요. 선택을 줄여 주세요.';return}
  const version=Number(host.dataset.requestVersion||0)+1;
  host.dataset.requestVersion=String(version);
  host.replaceChildren(el('p','worksheet-loading',audience==='teacher'?'교사용 답지를 준비하고 있어요.':'학생용 문제지를 준비하고 있어요.'));
  status.textContent='문항 자료를 준비하고 있어요.';
  try{
    const items=[];
    for(const row of rows){
      const mode=row._mode||'main';
      const q=await api(modeQuery(row.id,mode));
      if(!q.prompt)throw Error(`${locator(row)} 문항은 인쇄 준비가 끝나지 않았어요.`);
      let key=null;
      if(audience==='teacher')key=await api(modeQuery(row.id,mode,'teacher-key'));
      items.push({row:q.row,prompt:q.prompt,visual:q.visual||'',draw:q.draw===true,responseUI:q.responseUI||null,key,mode,source:sourceLabel(q.row||row,mode)});
    }
    if(!host.isConnected||Number(host.dataset.requestVersion)!==version)return;
    const sheet=el('article','worksheet-paper '+(audience==='teacher'?'is-teacher':'is-student'));
    const header=el('header','worksheet-head');
    header.append(el('div','worksheet-title',audience==='teacher'?'교사용 정답·풀이':book+' 문제지'),el('p','worksheet-subtitle',unit));
    header.append(el('div','worksheet-student-line','이름 ____________________　 날짜 ____________'));
    sheet.append(header);
    items.forEach((item,index)=>{
      const q=el('section','worksheet-question');
      const qhead=el('div','worksheet-qhead');
      qhead.append(el('strong','worksheet-qnumber',`${index+1}.`),el('small','worksheet-locator',locator(item.row)));
      qhead.append(el('small','worksheet-source',item.row.adapted && !item.row.ocrVerified ? '조건 보완 문항' : item.source));
      q.append(qhead,el('p','worksheet-prompt',item.row.ocrVerified ? item.prompt : printPrompt(item.prompt)));
      if(item.visual)q.append(renderVisual(item.visual,'worksheet-visual'));
      if(audience==='teacher'){
        const key=el('div','worksheet-key');
        key.append(el('p','worksheet-answer',`정답　${textAnswer(item.key?.answer)}`));
        if(item.key?.solution && item.key.solution !== textAnswer(item.key.answer))key.append(el('p','worksheet-solution',item.key.solution));
        if(item.key?.visual)key.append(renderVisual(item.key.visual,'worksheet-visual worksheet-solution-visual'));
        q.append(key);
      }else q.append(makeWorkspace(item.responseUI,item.draw));
      sheet.append(q);
    });
    const actions=el('div','worksheet-actions');
    const print=el('button','worksheet-print-button',audience==='teacher'?'답지 인쇄':'문제지 인쇄');
    print.type='button';print.onclick=()=>printSheet(audience);
    actions.append(print);
    const close=el('button','worksheet-close','닫기');close.type='button';close.onclick=()=>host.replaceChildren();actions.append(close);
    host.replaceChildren(actions,sheet);
    sheet.scrollIntoView({behavior:'smooth',block:'start'});
    status.textContent=`${items.length}문항을 ${audience==='teacher'?'교사용 답지':'학생용 문제지'}로 준비했어요.`;
  }catch(error){
    if(Number(host.dataset.requestVersion)!==version)return;
    host.replaceChildren(el('p','worksheet-error',error.message||'문제지를 준비하지 못했어요.'));
    status.textContent='인쇄 준비를 마치지 못했어요.';
  }
}

function renderVisual(markup,className){const holder=el('div',className);drawVisual(holder,markup);return holder}

function makeWorkspace(ui,draw){
  const space=el('div','worksheet-workspace');
  if(draw)space.append(el('div','worksheet-drawing-space'));
  else if(ui?.kind==='ordered-symbol-matching-entry'&&Number.isInteger(ui.slotCount)){
    const names=['위쪽 왼쪽 입체','위쪽 오른쪽 입체','아래쪽 왼쪽 입체','아래쪽 오른쪽 입체'];
    for(let i=0;i<ui.slotCount;i++)space.append(answerLine(names[i]||`${i+1}번째 답`));
  }else if(ui?.kind==='solid-name-face-shape-count'&&Array.isArray(ui.fields)){
    for(const field of ui.fields)space.append(answerLine(field));
  }else if(['numeric-response-slots','single-numeric-response','two-numeric-responses','short-text-response'].includes(ui?.kind)&&Array.isArray(ui.slots)){
    for(const slot of ui.slots)space.append(answerLine(slot));
  }else if(ui?.kind==='write-symbol'||ui?.kind==='circle-choice'||ui?.kind==='multi-select-symbol-entry')space.append(answerLine(''));
  else space.append(el('div','worksheet-lines'));
  return space;
}
function answerLine(label){const row=el('div','worksheet-answer-row');if(label)row.append(el('strong','',label));row.append(el('span','worksheet-blank'));return row}
function printSheet(audience){
  document.body.dataset.gfieldWorksheet=audience;
  const reset=()=>{delete document.body.dataset.gfieldWorksheet;window.removeEventListener('afterprint',reset)};
  window.addEventListener('afterprint',reset);window.print();window.setTimeout(reset,1800);
}
