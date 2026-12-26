import {introRows,introById,introVolumes} from './fields_intro.js';
import {introHome,connectIntro} from './intro_map.js';
import {bookBank} from './book-bank.js?v=fi2';
import {fieldsRows} from './fields_lessons.js';
import {fieldsReader} from './fields-reader.js?v=desk16';
import {attachPen} from './fields_pen.js';
import {rowVideos} from './fields-cues.js?v=real43';
import {mountQuestionLecture} from './real-lecture.js?v=43';
import {basicBook} from './fields_basic.js?v=volumes';
import {volumes,basicVolume,fieldsHome,fieldsBook,volumeRows} from './fields_advisor.js?v=real43';
import { linkedBookLabel } from './worksheet.js';
import {typeFor} from './types.js';
import {strategyFor} from './strategy16.js';
import {materials,videoTab,hasMaterials} from './materials.js';
import {activeCourse,concepts,landing,chapters,familyPage} from './olympiad.js?v=books1';
import {advisor} from './advisor.js';
import {mountPlayer} from './player.js';
import {mountLesson} from './lesson.js?v=ink1';
import {mountConnections} from './connections.js?v=docssam3';
import {mountSelection} from './selection.js?v=fi2';
import {mountMap} from './map.js?v=docssam3';
import {batchPicker} from './batch.js?v=fi2';
let batch;
const app=document.querySelector('#app'), modal=document.querySelector('#map');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wrap=(s,cls='notice')=>'<p class="'+cls+'">'+esc(s)+'</p>';
const tag=(text,href)=>'<a href="#'+esc(href)+'">'+esc(text)+'</a>';
let lastCourseId=null;
let lastKey='reasoning-map.last';
let shelf,library,epoch=0,mapEpoch=0,flow,previous='',removePlayer,selection;
const readLast=()=>{try{return JSON.parse(sessionStorage.getItem(lastKey))}catch{return null}};
const setLast=o=>{try{o?sessionStorage.setItem(lastKey,JSON.stringify(o)):sessionStorage.removeItem(lastKey)}catch{}};
// Only cache catalog navigation, never answers, uploads or lesson data.
const navigation=new Map();
function api(path,body){
  if(body!==undefined || !/^\/api\/(units|rows)\?id=/.test(path))return request(path,body);
  if(!navigation.has(path)){
    if(navigation.size>=24)navigation.delete(navigation.keys().next().value);
    const pending=request(path).catch(error=>{
      if(navigation.get(path)===pending)navigation.delete(path);
      throw error;
    });
    navigation.set(path,pending);
  }
  return navigation.get(path);
}
async function request(path,body){
  if(document.documentElement.dataset.public)return (await import('./public_api.js?v=fi2')).request(path,body);
  const headers={'X-Study':'1'};
  const args={headers};
  if(body!==undefined){
    args.method='POST';
    if(body instanceof Blob)args.body=body;
    else{headers['Content-Type']='application/json';args.body=JSON.stringify(body)}
  }
  const response=await fetch(path,args);
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'자료를 열 수 없어요. 다시 시도해 주세요.');
  return result;
}
import {drawVisual} from './visual.js?v=fb463';
window.drawVisual=drawVisual;
function crumbs(parts){
  return '<nav class="crumbs">'+[tag('GMap','home'),...parts].join('<span aria-hidden="true">›</span>')+'</nav>';
}
const unitName=r=>[r.chapter && r.chapter+'단원',r.unit].filter(Boolean).join(' ');
const position=r=>[r.page&&r.page+'쪽',r.number,r.level&&r.level+'단계'].filter(Boolean).join(' · ');
const label=r=>r.book+'  '+unitName(r)+'  '+position(r);
function list(rows,search=false,selection=null){
  return '<div class="rows">'+rows.map(r=>{
    const info=r.original?(r.play?(r.similar?'교재 문제 · 유사문항 연결':'교재 문제'):'교재 원문 위치'):r.fc?(r.play?'유형 예시':r.url?'기존 은행':'확인 중'):r.play?(r.similar?'은행 문항 · 유사문항':'문제은행 문항'):'확인 중';
    const link='<a href="#q/'+r.id+'" data-preview="'+(r.play||r.original?r.id:'')+'"><div><small>'+esc(search?r.book+' · '+unitName(r):position(r))+'</small><strong>'+
      esc(search?[position(r),r.caption].filter(Boolean).join('　'):r.caption||position(r))+'</strong>'+(r.reason?'<span>'+esc(r.reason)+'</span>':'')+'</div><span class="flag'+(r.play?'':' waiting')+'">'+info+'</span><b>›</b></a>';
    if(!selection||!r.play||r.fc||r.similar)return link;
    return '<div class="row-selectable"><label><input type="checkbox" data-worksheet-id="'+esc(r.id)+'" '+(selection.has(r.id)?'checked':'')+'><span>문제지에 넣기</span></label>'+link+'</div>';
  }).join('')+'</div>';
}
function watchPreview(){
  const panel=app.querySelector('.glance');
  if(!panel)return;
  let id,timer;
  async function show(k,mode='main'){
    if(!k){id='';clearTimeout(timer);panel.textContent='이 문제는 아직 확인 중이에요.';return}
    const requestKey=k+':'+mode;
    if(requestKey===id)return;
    id=requestKey;
    clearTimeout(timer);
    timer=setTimeout(async()=>{
      if(!panel.isConnected)return;
      try{
        const q=await api('/api/item?id='+k+(mode==='similar'?'&similar=1':''));
        if(!panel.isConnected||id!==requestKey)return;
        panel.replaceChildren();
        const kind=q.prompt?(mode==='similar'?'검산 유사문항':q.row.original?'교재 문제':'문제은행 문항'):q.row.original?'교재 원문 위치':'문항 확인 중';
        panel.append(Object.assign(document.createElement('small'),{textContent:[kind,position(q.row)].filter(Boolean).join(' · ')}));
        if(q.prompt){
          panel.append(Object.assign(document.createElement('p'),{className:'glance-text',textContent:q.prompt}));
          const visual=document.createElement('div');panel.append(visual);window.drawVisual(visual,q.visual);
        }else if(q.row.original){
          const notice=document.createElement('p');notice.className='notice';notice.textContent='원문 위치는 확인됐어요. 문제은행용 문항은 검수 중이에요.';panel.append(notice);
        }else{const notice=document.createElement('p');notice.className='notice';notice.textContent='이 문항은 아직 확인 중이에요.';panel.append(notice)}
        if(q.prompt&&q.row.similar){
          const switcher=document.createElement('button');switcher.type='button';switcher.className='glance-switch';
          switcher.textContent=mode==='similar'?(q.row.original?'교재 문제 보기':'문제은행 문항 보기'):'유사문제 보기';
          switcher.addEventListener('click',()=>show(k,mode==='similar'?'main':'similar'));panel.append(switcher);
        }
      }catch{if(id===requestKey)panel.textContent='미리보기를 불러오지 못했어요. 문제를 눌러 열어 보세요.'}
    },40);
  }
  for(const a of app.querySelectorAll('[data-preview]')){
    a.onmouseenter=a.onfocus=()=>show(a.dataset.preview);
  }
  show(app.querySelector('[data-preview]:not([data-preview=""])')?.dataset.preview);
}
function collection(rows){
  return '<div class="spread">'+list(rows,true)+'<aside class="glance"></aside></div>';
}
function unit(b,rows,solve=false){
    const u=rows[0];if(!u)throw Error('단원을 다시 골라 주세요.');
    const playable=rows.filter(r=>r.play);
    app.innerHTML='<section class="page course-unit">'+crumbs([tag(b.name,solve?'solutions':'chapters'),esc(unitName(u))])+'<h1>'+esc(unitName(u))+'</h1><p class="course-unit-intro">비슷한 문제를 만들려면 문제를 골라 주세요. 다시 누르면 선택이 풀려요.</p><div class="course-question-list"></div></section>';
    const listHost=app.querySelector('.course-question-list');
    if(solve)app.querySelector('.course-unit-intro').textContent='문제 번호를 고르면 풀이가 바로 열려요.';
    const topic=concepts.find(t=>t.chapter===Number(u.chapter));
    if(topic&&shelf.review){
      const link=document.createElement('a');link.className='lab-entry';link.href='#lab/'+topic.slug;
      link.textContent='개념 익히기 · '+topic.name+' →';listHost.before(link);
      if(hasMaterials(+u.chapter))materials(listHost.parentElement,api,b,+u.chapter,{id:u.uid}).catch(console.warn);
    }
    let priorSection='';
    for(const r of rows){
      if(r.section!==priorSection&&['핵심문제','유제','특강탐구문제'].includes(r.section)){
        listHost.append(Object.assign(document.createElement('h2'),{className:'course-part',textContent:r.section}));
        priorSection=r.section;
      }
      if(!r.play){
        listHost.append(Object.assign(document.createElement('div'),{className:'course-hold',textContent:r.page+'쪽 · '+r.number+' · 검토 중'}));
        continue;
      }
      const card=document.createElement('article');card.className='course-question-row';
      const link=document.createElement('a');link.className='course-question-link';link.href='#q/'+r.id+(solve?'/solve':'');
      link.append(Object.assign(document.createElement('small'),{textContent:position(r)}),Object.assign(document.createElement('strong'),{textContent:(r.adapted?'[조건 보완] ':'')+(r.caption||'문제 미리보기')}),Object.assign(document.createElement('span'),{className:'course-question-arrow',textContent:'›'}));
      const preview=document.createElement('div');preview.className='course-question-preview';preview.hidden=true;preview.setAttribute('aria-live','polite');
      let loaded=false;
      const showPreview=async()=>{preview.hidden=false;if(loaded)return;loaded=true;preview.textContent='문항을 불러오고 있어요.';try{const item=await api('/api/item?id='+encodeURIComponent(r.id));if(!card.isConnected)return;preview.replaceChildren();if(item.prompt)preview.append(Object.assign(document.createElement('p'),{textContent:item.prompt}));if(item.visual){const visual=document.createElement('div');preview.append(visual);window.drawVisual?.(visual,item.visual)}if(!item.prompt)preview.textContent='이 문항은 아직 확인 중이에요.'}catch{if(card.isConnected)preview.textContent='미리보기를 불러오지 못했어요.'}};
      link.addEventListener('mouseenter',showPreview);link.addEventListener('focus',showPreview);link.addEventListener('mouseleave',()=>{preview.hidden=true});link.addEventListener('blur',()=>{preview.hidden=true});
      const addButton=document.createElement('button');addButton.type='button';addButton.className='course-question-add';addButton.textContent='＋ 담기';
      if(solve){
        selection?.add(addButton,r,'main');card.append(link,addButton,preview);
      }else{
        const pick=document.createElement('button');
        pick.type='button';pick.className='course-question-link';
        pick.append(link.querySelector('small'),link.querySelector('strong'));
        batch.bind(pick,r);
        link.textContent='문제·풀이';link.className='course-question-add';
        let delay;
        pick.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches)delay=setTimeout(showPreview,420)};
        pick.onmouseleave=()=>{clearTimeout(delay);preview.hidden=true};
        pick.addEventListener('click',pick.onmouseleave);
        card.append(pick,link,preview);
      }
      listHost.append(card);
    }
    if(!playable.length)listHost.append(Object.assign(document.createElement('p'),{className:'course-unit-empty',textContent:'아직 열 수 있는 문항이 없어요.'}));
    batch.refresh();selection?.refresh?.();return;
}
function search(query){
  const title='문제 찾기';
  app.innerHTML='<section class="page">'+crumbs([title])+'<h1>'+title+'</h1><form class="find"><label for="query">책·권·단원·쪽수·문항 번호 또는 문제 문장</label><div><input id="query" type="search" required maxlength="2400" placeholder="예) 필즈 베이직 상 2단원 대표문제 2" value="'+esc(query)+'"><button>찾기</button><label class="photo">사진 파일<input id="photo-file" type="file" accept="image/*"></label><label class="photo photo-camera">카메라 촬영<input id="photo-camera" type="file" accept="image/*" capture="environment"></label></div></form><div id="results" aria-live="polite"></div></section>';
  const form=app.querySelector('form'),input=form.querySelector('#query'),out=app.querySelector('#results');
  let seq=0;
  async function find(){
    const rev=++seq,term=input.value.trim();
    if(!term)return;
    out.innerHTML=wrap('비슷한 문제를 찾고 있어요.');
    try{
      const rows=await api('/api/find',{query:term});
      if(rev!==seq||!out.isConnected)return;
      out.innerHTML=rows.length?wrap('가까운 후보 '+rows.length+'개를 보여 드려요. 책과 문제 번호를 확인해 주세요.')+collection(rows):wrap('찾은 문제가 없어요. 책 이름이나 단원·쪽수를 바꿔 보세요.');
      watchPreview();
    }catch(e){out.textContent=e.message}
  }
  form.onsubmit=e=>{e.preventDefault();find()};
  const photoInputs=[form.querySelector('#photo-file'),form.querySelector('#photo-camera')];
  const handlePhoto=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    if(f.size>8388608){out.textContent='문제만 잘라 8MB 이하로 올려 주세요.';return}
    const rev=++seq;out.innerHTML=wrap('사진에서 글자를 읽고 있어요.');
    try{const val=await api('/api/photo',f);if(seq===rev){input.value=val.query;find()}}
    catch(err){out.textContent=err.message}
  };
  photoInputs.forEach(file=>file.addEventListener('change',handlePhoto));
  if(query)find();else input.focus();
}
function bookPage(book){
  app.innerHTML='<section class="page gmap-book-page">'+crumbs([tag('연결 교재','home'),tag(book.family,'family/'+book.familyId),esc(book.book)])+'<h1>'+esc(book.book)+'</h1><p>'+book.rows.length+'개 원문 연결 문항</p><label class="gmap-book-filter">단원이나 문제 찾기<input type="search" placeholder="단원명, 쪽수, 문제 번호" aria-label="단원이나 문제 찾기"></label><div id="book-rows"></div></section>';
  const input=app.querySelector('.gmap-book-filter input'),out=app.querySelector('#book-rows');
  function paint(){
    const term=input.value.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
    const rows=book.rows.filter(r=>!term||[r.book,r.chapter+'단원',r.unit,r.page,r.number,r.caption,r.prompt].join('').normalize('NFKC').toLowerCase().replace(/\s+/g,'').includes(term));
    out.innerHTML=rows.length?collection(rows):wrap('이 조건에 맞는 문항이 없어요.');
    watchPreview();
  }
  input.addEventListener('input',paint);paint();
}
function dismiss(){
  mapEpoch++; flow?.destroy?.(); flow=null;
  if(modal.open)modal.close();
  modal.replaceChildren();
}
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
async function showMap(row,diagnosis,tid=row.probeType || row.tids[0],originType=tid){
  const id=++mapEpoch;
  flow?.destroy?.(); flow=null;
  if(!modal.open)modal.showModal();
  modal.innerHTML='<button class="close-map">닫기</button>'+wrap('연결을 찾고 있어요.');
  modal.querySelector('button').onclick=dismiss;
  if(!tid){modal.querySelector('p').textContent='이 문제는 유형을 확인하고 있어요. 아직 연결 지도가 없어요.';return}
  try{
    const graph=await api('/api/map?'+new URLSearchParams({id:row.id,type:tid}));
    if(id!==mapEpoch)return;
    modal.replaceChildren();modal.scrollTop=0;
    flow=mountMap(modal,{graph,row,bookTrail,diagnosis:tid===originType?diagnosis:null,close:dismiss,
      openQuestion:key=>{dismiss();location.hash='q/'+key},
      focusType:key=>showMap(row,diagnosis,key,originType),preview:key=>api('/api/item?id='+key)});
  }catch(e){if(id!==mapEpoch)return;modal.innerHTML='<button class="close-map">닫기</button>'+wrap(e.message);modal.querySelector('button').onclick=dismiss}
}
async function question(id,mode,token){
  if(!/^[0-9a-f]{18}$/.test(id))throw Error('문제 번호를 다시 확인해 주세요.');
  const similar=mode==='similar',example=mode==='example',practice=/^(easy|same|hard)-\d+$/.test(mode||'');
  const query='/api/item?id='+encodeURIComponent(id)+(similar?'&similar=1':example?'&example=1':practice?'&practice='+encodeURIComponent(mode):'');
  const item=await api(query); if(token!==epoch)return; const r=item.row;
  item.similar=similar;item.example=example;item.hasPractice=Boolean(item.practice);item.practice=practice?mode:'';item.mode=practice?mode:similar?'similar':example?'example':'main';
  if(r.play&&r.book===activeCourse)setLast({bid:r.bid,id:r.id,label:label(r),mode});
  const unitRoute='unit/'+r.bid+'/'+r.uid, isCourse1=r.book===activeCourse&&r.play===true;
  const guided=mode==='lesson'&&isCourse1&&item.review&&hasMaterials(+r.chapter)&&['핵심문제','유제'].includes(r.section);
  const conceptPage='lab/'+concepts.find(t=>t.chapter===+r.chapter)?.slug;
  const goBack=()=>{if(previous==='bank'&&isCourse1){location.hash='bank/olympiad';return}if(guided){location.hash=conceptPage;return}if(r.book!==activeCourse){if(previous==='search'){location.hash='search';return}if(history.state?.fromCourse)history.back();else {const last=readLast();location.replace(last?.id?'#q/'+last.id+(last.mode?'/'+last.mode:''):'#chapters')}return}if(mode==='solve'){location.hash=unitRoute+'/solve';return}if(practice){location.hash='q/'+id;return}if(previous==='search'&&app._search){location.hash='search'}else location.hash=unitRoute};
  const entry=introById.get(id),base=entry?'fields-intro':'fields',volume=entry?.volume||basicVolume(id);
  if(volume&&!practice&&!similar&&!example){
    const rows=entry?introRows.filter(r=>r.volume===volume):await volumeRows(volume,api);
    if(token!==epoch)return;
    const {inkSpeaker}=await import('./ink-speaker.js?v=ink1').catch(()=>({}));
    if(token!==epoch)return;
    const fromOlympiad=!!lastCourseId&&previous==='q';
    const group=rows.filter(x=>x.chapter===r.chapter);
    const next=group[group.findIndex(x=>x.id===id)+1];
    app.innerHTML='<section id="study" class="fields-study"></section>';
    removePlayer=mountLesson(app.firstElementChild,item,{api,speakerFactory:inkSpeaker,playOnLoad:mode==='play',reviewInk:true,add:selection.add,
      next:()=>{if(next)location.hash='q/'+next.id},
      back:()=>{
        if(previous==='bank')location.hash='bank/'+base;
        else if(previous==='search')location.hash='search';
        else if(fromOlympiad)history.back();
        else location.hash=base+'/'+volume+'/'+r.chapter+'/list';
      }});
    if(previous!=='bank'&&previous!=='search'&&!fromOlympiad)app.querySelector('.lesson-back').textContent='← 단원';
    const detachPen=attachPen(app.firstElementChild),disposeLesson=removePlayer;
    removePlayer=()=>{detachPen();disposeLesson()};
    const pick=document.createElement('button');
    pick.type='button';pick.className='fb-pick';pick.textContent='유사문제 선택';
    app.querySelector('.lesson-identity').append(pick);batch.bind(pick,r);batch.refresh();
    let disposeVideo=()=>{};
    if(!entry){const help=app.querySelector('.lesson-help');help.insertAdjacentHTML('beforeend',rowVideos(r));disposeVideo=mountQuestionLecture(help,r);
      app.firstElementChild.addEventListener('stop-lesson',disposeVideo);
    }
    if(!next)app.querySelector('.lesson-next').remove();
    const releaseReader=fieldsReader(app.firstElementChild,group,r,{initialPractice:mode==='practice'});
    const releasePlayer=removePlayer;
    removePlayer=()=>{disposeVideo();releaseReader();releasePlayer()};
    if(mode!=='practice')app.querySelector('.lesson-tab:nth-child(2)').click();
    if(r.connectedTo?.length)showLinkedTypes(r);
    lastCourseId=null;
    return;
  }
  if(isCourse1){
    lastCourseId=id;
    app.innerHTML='<section id="study"></section><section id="connections-panel"></section>';
    const next=async()=>{const rows=await api('/api/rows?id='+r.uid);if(token!==epoch)return;const index=rows.findIndex(x=>x.id===id),candidate=rows.slice(index+1).find(x=>x.play);
      if(guided){
        location.hash=candidate&&['핵심문제','유제'].includes(candidate.section)?'q/'+candidate.id+'/lesson':conceptPage;
        return;
      }
      location.hash=(candidate?'q/'+candidate.id:unitRoute)+(mode==='solve'?'/solve':'')};
    removePlayer=mountLesson(app.querySelector('#study'),item,{api,back:goBack,next,reviewInk:item.review&&r.section==='특강탐구문제'&&!practice&&!example&&!similar,add:(button,row,mode)=>selection?.add(button,row,mode)});
    if(r.levelStatus==='item-candidate' && !similar && !practice && !example && item.review){
      const note=document.createElement('details');
      note.className='level-review';
      const label=document.createElement('summary');
      label.textContent='난이도 후보 '+r.level+'단계 · 판단 근거';
      const reason=document.createElement('p');reason.textContent=r.basis+(r.levelRef?' · '+r.levelRef:'');
      note.append(label,reason);
      if(r.previousLevel){
        const audit=document.createElement('p');
        const result=r.previousLevel===r.level?'문항 난이도 유지':('문항 난이도 '+r.previousLevel+' → '+r.level+'단계');
        audit.textContent='유형 기준 '+r.typeBands.join('~')+'단계 · 재검토 후 '+result;
        note.append(audit);
      }
      app.querySelector('.lesson-identity').after(note);
    }
    const topic=concepts.find(t=>t.chapter===Number(r.chapter));
    if(topic&&item.review&&!practice&&!similar&&!example){
      const link=document.createElement('a');const strategy=typeFor(r)||strategyFor(r);
      link.href='#lab/'+topic.slug+(strategy?'/'+strategy:'');link.className='lab-entry';
      link.textContent='개념 익히기 · '+topic.name+' →';app.querySelector('.lesson-identity').append(link);
    }
    if(hasMaterials(+r.chapter)&&item.review&&!practice&&!example&&!similar&&['핵심문제','유제'].includes(r.section)){
      videoTab(app.querySelector('.lesson-help'),r,api).catch(console.warn);
      if(guided){
        app.querySelector('.lesson-back').textContent='← 개념';
        if(r.number==='유제 4')app.querySelector('.lesson-next').textContent='개념으로 돌아가기';
      }
    }
    if((mode==='solve'||guided)&&item.review)app.querySelector('.lesson-tab:nth-child(2)')?.click();
    const removeConnections=mountConnections(app.querySelector('#connections-panel'),item,{api,bookTrail,add:(button,row,mode)=>selection?.add(button,row,mode),showMap:()=>showMap(r,null,r.probeType||r.tids?.[0]),openQuestion:(candidate,kind='main')=>{location.hash='q/'+candidate.id+(kind==='main'?'':'/'+kind)}});
    const removeLesson=removePlayer;removePlayer=()=>{removeLesson?.();removeConnections?.();};
    if(mode==='map'){
      history.replaceState(history.state,'','#q/'+id);
      await showMap(r,null);
    }
    return;
  }
  app.innerHTML='<section id="study"></section>';
  if(r.linkedBook){
    batch.useBook('search');
    selection.useBook('search','연결 교재');
    batch.refresh();selection.refresh();
    if(lastCourseId && !history.state?.fromCourse)history.replaceState({fromCourse:lastCourseId},'');
    lastCourseId=null;
    removePlayer=mountPlayer(app.firstElementChild,item,{api,back:goBack,add:selection?.add,switchQuestion:swap=>{
      history.replaceState(history.state,'','#q/'+id+(swap?'/similar':''));
      render();
    }});
    if(r.connectedTo?.length)showLinkedTypes(r);
    return;
  }
  removePlayer=mountPlayer(app.firstElementChild,item,{api,back:goBack,switchQuestion:swap=>{location.hash='q/'+id+(swap==='example'?'/example':swap?'/similar':'')},showMap:d=>showMap(r,d,example?r.tids[0]:r.probeType||r.tids[0]),next:async()=>{const rows=await api('/api/rows?id='+r.uid);if(token!==epoch)return;const next=rows.slice(rows.findIndex(x=>x.id===id)+1).find(x=>x.play);location.hash=next?'q/'+next.id:unitRoute}});
}
function showLinkedTypes(r){
      const section=document.createElement('section');section.className='gmap-connected-types';
      section.append(Object.assign(document.createElement('h2'),{textContent:'사고력 지도에서 연결'}));
      section.append(Object.assign(document.createElement('p'),{textContent:'이 문항과 연결된 3% 올림피아드 1과정 문항을 보고 계통도를 열 수 있어요.'}));
      const links=document.createElement('div');links.className='gmap-connected-links';
      for(const item of r.connectedTo){const a=document.createElement('a');a.href='#q/'+item.id;a.textContent=[item.book,item.chapter&&item.chapter+'단원',item.page&&item.page+'쪽',item.number,item.caption].filter(Boolean).join(' · ');links.append(a)}
      section.append(links);app.append(section);
}
let shelfRequest,illustrations;
let lastPage='';
export function leave(){
  ++epoch;
  dismiss();
  if(typeof removePlayer==='function')removePlayer();
  removePlayer=null;
  if(lastPage==='search'&&app.querySelector('#query'))app._search=app.querySelector('#query').value;
}
export async function render(){
  leave();
  const rev=epoch;
  const [path,a,b,view]=location.hash.slice(1).split('/');
  if(path!=='q')lastCourseId=null;
  if(path!=='q'||lastPage!=='q')previous=lastPage;
  lastPage=path;
  if(path==='bank'&&!['fields','fields-intro','olympiad'].includes(a)){location.replace('#search');return}
  const grouped=['bank','variants','paper'].includes(path);
  const intro=path==='fields-intro'||(path==='q'&&introById.has(a))||(grouped&&a==='fields-intro');
  const fields=intro||path==='fields'||(path==='q'&&!!basicVolume(a))||(grouped&&a==='fields');
  const olympiad=!fields&&(grouped?a==='olympiad':['olympiad','chapters','solutions','unit','advisor','q','lab'].includes(path));
  const scope=intro?'fields-intro':fields?'fields':olympiad?'olympiad':'search';
  const bankTitle=intro?'필즈 입문 문제은행':fields?'필즈 베이직 문제은행':olympiad?activeCourse+' 문제은행':'문제 찾기';
  const title=grouped?bankTitle:intro?'필즈 입문 어드바이저':fields?'필즈 베이직 어드바이저':olympiad?activeCourse:'문제 찾기';
  document.querySelector('#advisor-link').hidden=!olympiad||path==='olympiad';
  document.querySelector('#course-link').hidden=!olympiad;
  document.querySelector('#fields-link').hidden=!fields;
  document.querySelector('#fields-link').href=intro?'#fields-intro':'#fields';
  document.querySelector('#lab-link').hidden=true;
  if(path==='olympiad'&&a!=='1'){location.replace('#series/olympiad');return}
  document.querySelector('#fields-link').classList.toggle('active',fields);
  document.querySelector('.brand span').textContent=title;
  document.title='GMAP · '+title;
  if(path==='book'&&a===basicBook){location.replace('#fields/upper');return}
  if(path==='family'&&a==='b0ee87459803445fa6'){location.replace('#fields');return}
  const libraryRoute=['family','book'].includes(path);

  document.body.classList.toggle('library-route',libraryRoute);
  if(path==='shelf'){location.replace('#home');return}
  document.body.classList.toggle('studying',path==='q');
  document.querySelector('#search-link').classList.toggle('active',path==='search');
  app.innerHTML='<div class="route-progress" role="status" aria-label="불러오는 중"></div>';
  window.scrollTo(0,0);
  try{
    if(!shelf){
      const data=await (shelfRequest??=api('/api/shelf').finally(()=>{shelfRequest=null}));
      if(rev!==epoch)return;
      const catalog=await api('/api/library');
      if(rev!==epoch)return;
      shelf=data;library=catalog;
      lastKey+='.'+(shelf.review?'review':'release')+'.'+shelf.version;
      selection=mountSelection({api,review:shelf.review});
      batch=batchPicker(api,shelf.books[0]);
      document.querySelector('#mode').textContent=shelf.review&&!shelf.public?'교사용 미리보기':'';
    }
    batch.useBook(scope);
    selection.useBook(scope,bankTitle,activeCourse);
    batch.refresh();selection.refresh();
    if(['unit','q','paper','search','bank','book','fields','fields-intro','lab','variants'].includes(path) && shelf.hasIllustrations && !window.providerCSS){
      window.providerCSS=await (illustrations??=api('/api/illustrations').finally(()=>{illustrations=null}));
    }
    if(rev!==epoch)return;
    if(path==='variants'){await batch.show(app);return}
    document.querySelector('#course-link').classList.toggle('active',['chapters','solutions','unit'].includes(path));
    document.querySelector('#lab-link').classList.toggle('active',path==='lab');
    document.querySelector('#lab-link').hidden=!olympiad||!shelf.review;
    if(path==='fields'||path==='fields-intro'){
      const volume=(intro?introVolumes:volumes).find(v=>v.slug===a);
      if(!volume){if(intro)introHome(app);else fieldsHome(app);return}
      const rows=intro?introRows.filter(r=>r.volume===volume.slug):await volumeRows(volume.slug,api);
      if(rev!==epoch)return;
      // Chapter links open the same focused learning workspace as the HS advisor.
      // /list preserves the full unit overview and legacy reference links.
      if(!intro&&b&&view!=='list'){const first=rows.find(r=>Number(r.chapter)===Number(b));if(first){location.replace('#q/'+first.id+'/solve');return}}
      fieldsBook(app,volume,rows,b,esc,intro?introVolumes:null);
      for(const btn of app.querySelectorAll('[data-fb]'))batch.bind(btn,rows.find(r=>r.id===btn.dataset.fb));
      batch.refresh();
      watchPreview();
      if(b&&matchMedia('(max-width:850px)').matches)app.querySelector('.fb-questions').scrollIntoView({block:'nearest'});
      return;
    }
    const course=shelf.books.find(x=>x.name===activeCourse);
    if(!course)throw Error('3% 올림피아드 1과정 자료를 불러오지 못했어요.');
    if(course&&['olympiad','chapters','solutions'].includes(path)){
      const units=await api('/api/units?id='+course.id);
      if(rev!==epoch)return;
      if(path==='chapters'||path==='solutions')chapters(app,course,units,path==='solutions'&&shelf.review,esc);
      else landing(app,course,units,readLast(),shelf.review,library);
      return;
    }
    if(path==='family'){const family=library.families.find(x=>x.id===a);if(!family)throw Error('교재 묶음을 찾을 수 없어요.');familyPage(app,family);return}
    if(path==='book'){const book=await api('/api/book?id='+encodeURIComponent(a));if(rev===epoch)bookPage(book);return}
    if(path==='lab'&&shelf.review&&course){
      const {lab}=await import('./lab.js?v=hub1');if(rev!==epoch)return;
      const root=document.createElement('section');root.className='lab';app.replaceChildren(root);
      await lab(root,a,api,course,b);return;
    }
    if(path==='paper'){selection?.show(app);return}
    if(path==='advisor')advisor(app,{crumbs,course});
    else if(path==='unit'){
      if(a!==course.id){location.replace('#chapters');return}
      const rows=await api('/api/rows?id='+b);
      if(rev===epoch)unit(course,rows.filter(row=>row.bid===course.id),view==='solve'&&shelf.review);
    }
    else if(path==='bank'){
      const rows=intro?introRows:fields?fieldsRows:await api('/api/bank?id='+course.id);
      if(rev!==epoch)return;
      removePlayer=bookBank(app,{scope,title:bankTitle,rows,volumes:intro?introVolumes:volumes,batch,selection,api,esc});
    }
    else if(path==='search')search(app._search||'');
    else if(path==='q'){
      await question(a,b,rev);
      if(rev===epoch && ['','solve','play','lesson'].includes(b||''))connectIntro(app,a,api);
    }
    else location.replace('#home');
  }catch(e){if(rev!==epoch)return;app.innerHTML='<div class="page">'+wrap(e.message)+tag('첫 화면으로','home')+'</div>'}
  selection?.refresh?.();
}
function warm(event){
  const href=event.target.closest?.('a')?.getAttribute('href')||'';
  const [,kind,id]=href.match(/^#(book|unit)\/(?:[a-f0-9]{18}\/)?([a-f0-9]{18})$/)||[];
  if(id)api('/api/'+(kind==='book'?'book':'rows')+'?id='+id).catch(()=>{});
}
app.addEventListener('pointerover',warm);
app.addEventListener('focusin',warm);

// Keep research locations separate from playable examples, even within one book.
function bookTrail(groups=[],peers=[]) {
  const books=new Map(groups.map(g=>[g.book,{...g,questions:[]}]));
  for(const p of peers){
    if(!p.bookRef&&!p.linkedBook&&!/^1031 /.test(p.book))continue;
    if(!books.has(p.book))books.set(p.book,{book:p.book,links:[],questions:[]});
    books.get(p.book).questions.push(p);
  }
  if(!books.size)return null;
  const make=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,textContent:text||''});
  const section=make('section','book-trail'),list=make('ul',''),panel=make('div','book-peek');
  const hasQuestions=[...books.values()].some(b=>b.questions.length);
  section.append(make('h3','','시중 교재에서 이어 보기'),
    make('p','',hasQuestions?'문제 번호에 마우스를 올리거나 눌러 보세요. 풀이 방법이 비슷해도 난이도는 다를 수 있어요.':'책에서 찾아볼 위치예요. 풀이 방법이 비슷해도 난이도는 다를 수 있어요.'),list,panel);
  panel.hidden=true;
  let current,timer,request=0;
  function collapse(){
    clearTimeout(timer); request++;
    current?.setAttribute('aria-expanded','false');
    current=null;panel.hidden=true;panel.replaceChildren();
  }
  async function peek(btn,row){
    collapse();
    const token=request;
    current=btn;btn.setAttribute('aria-expanded','true');
    const close=make('button','book-collapse','닫기');
    close.type='button';
    close.onclick=()=>{collapse();btn.focus()};
    const prompt=make('p','book-prompt','문제를 불러오고 있어요.');
    panel.append(close,make('strong','',[row.book,row.chapter+'단원',row.unit,row.page+'쪽',row.number].join(' · ')),
      make('p','book-reason',[linkedBookLabel(row, ''), row.linkLabel, row.linkReason || '이 문제와 풀이 방법을 비교해 보세요.'].filter(Boolean).join(' · ')),prompt);
    panel.hidden=false;
    try{
      const item=await api('/api/item?id='+row.id);
      if(token!==request||!section.isConnected)return;
      if(!item.prompt)throw Error();
      prompt.textContent=item.prompt;
      if(item.visual){
        const visual=make('div','book-figure');panel.append(visual);
        drawVisual(visual,item.visual);
      }
      const open=make('a','book-open','문항 열기');
      open.href='#q/'+row.id;
      const add=make('button','book-add','문제지에 담기');
      add.type='button';panel.append(open,add);selection?.add(add,row);
    }catch{if(token===request)prompt.textContent='문제를 불러오지 못했어요. 다시 눌러 주세요.'}
  }
  const stages=new Map(),order=['킨더','Pre','베이직','입문','초급','중급'];
  const rank=b=>order.indexOf(b.book.split(' ')[1]);
  for(const {book,links,questions} of [...books.values()].sort((a,b)=>rank(a)-rank(b))){
    const stage=book.split(' ')[1];
    if(!stages.has(stage)){
      const column=make('li','');
      stages.set(stage,column);list.append(column);
    }
    const li=stages.get(stage);
    li.append(make('strong','',book));
    let more;
    for(const [i,row] of questions.entries()){
      const btn=make('button','book-preview',(row.linkLabel==='같은 조건의 문제'?'같은 조건 · ':'')+row.chapter+'단원 '+row.unit+' · '+row.page+'쪽 '+row.number);
      btn.type='button';btn.setAttribute('aria-expanded','false');btn.dataset.id=row.id;
      btn.onpointerenter=e=>{
        clearTimeout(timer);
        if(e.pointerType==='mouse'&&current!==btn)timer=setTimeout(()=>peek(btn,row),320);
      };
      btn.onpointerleave=()=>clearTimeout(timer);
      btn.onclick=()=>{
        clearTimeout(timer);
        if(current!==btn)peek(btn,row);
        if(panel.getBoundingClientRect().top>innerHeight-150)panel.scrollIntoView({block:'center'});
      };
      if(i===2){more=make('details','book-locations');more.append(make('summary','', '문제 '+(questions.length-2)+'개 더 보기'));li.append(more)}
      (more||li).append(btn);
    }
    if(!links.length)continue;
    const info=hasQuestions?make('details','book-locations'):li;
    if(hasQuestions){info.append(make('summary','','교재 위치 보기'));li.append(info)}
    for(const link of links){
      if(link.action)info.append(make('b','',link.action));
      info.append(make('span','',link.location));
    }
  }
  return section;
}
