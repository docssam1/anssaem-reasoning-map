import {addIntro} from './map-intro.js?v=books1';
import {cover} from './covers.js';

const series = [
  {id:'olympiad', name:'3% 올림피아드', art:2, levels:['1과정','2과정'], advisor:0, route:'olympiad/1'},
  {id:'fields', name:'필즈', art:1, levels:['킨더','베이직','입문','초급','중급'], advisor:1, route:'fields'},
  {id:'1031', name:'1031', art:0, levels:['Pre','입문','초급','중급']}
];
const levelName=(s,level)=>level==='Pre'?'Pre 1031':s.name+' '+level;
const arrow='<span aria-hidden="true">→</span>';

function hub(s){
  const heading=s?s.name:'어떤 교재로 공부할까요?';
  const title=s?s.name:'사고력 지도';
  document.title='GMAP · '+title;
  document.querySelector('.brand span').textContent=title;
  document.body.classList.remove('studying','library-route','home');
  document.body.classList.add('portal');
  for(const link of document.querySelectorAll('.toolbar nav a')){
    link.hidden=link.id!=='search-link';
    link.classList.remove('active');
  }
  const app=document.querySelector('#app');
  const shelf=series.map(book=>`<a href="#series/${book.id}" class="series-cover tone-${book.id}">
    <strong>${book.name}</strong>${cover(book.art)}
    <em>과정 선택 ${arrow}</em></a>`).join('');
  const levels=s?.levels.map((level,i)=>{
    const name=levelName(s,level);
    if(s.id==='fields'&&level==='입문')return `<a href="#fields-intro"><strong>${name}</strong><b>어드바이저 열기 ${arrow}</b></a>`;
    return i===s.advisor
      ? `<a href="#${s.route}"><strong>${name}</strong><b>어드바이저 열기 ${arrow}</b></a>`
      : `<div><strong>${name}</strong><small>준비 중</small></div>`;
  }).join('');
  app.innerHTML=s?`<section class="hub levels tone-${s.id}">
    <a class="hub-back" href="#home">← 전체 교재</a>
    <div class="level-layout"><div class="series-cover"><h1>${heading}</h1>${cover(s.art)}</div>
    <div class="level-list">${levels}</div></div></section>`:
    `<section class="hub"><header><div><p>독쌤과 함께하는 사고력 지도</p><h1>${heading}</h1></div>
    <img src="./docssam.webp" alt=""></header>
    <nav class="series-row" aria-label="교재 시리즈">${shelf}</nav>
    <div class="gm-hub-actions"><button type="button" class="fb-intro-jump">계통맵으로 진단해 보기 ↓</button><nav class="bank-shortcuts" aria-label="교재별 문제은행"><a href="#bank/olympiad">3% 올림피아드 1과정 문제은행 ${arrow}</a><a href="#bank/fields">필즈 베이직 문제은행 ${arrow}</a><a href="#bank/fields-intro">필즈 입문 문제은행 ${arrow}</a></nav></div></section>`;
  if(!s){
    addIntro(app,true);
    app.querySelector('.fb-intro-jump').onclick=()=>app.querySelector('.gm-intro').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  window.scrollTo(0,0);
}

// Keep the first two screens independent of the large lesson and diagram modules.
let advisor,revision=0;
async function navigate(){
  const current=++revision;
  const hash=location.hash;
  const s=series.find(book=>hash==='#series/'+book.id);
  if(!hash||hash==='#home'||s){
    advisor?.leave();
    hub(s);
    return;
  }
  document.body.classList.remove('portal');
  if(!advisor){
    document.querySelector('#app').innerHTML='<div class="route-progress" role="status" aria-label="교재를 불러오는 중"></div>';
    try{advisor=await import('./app.js?v=real30')}
    catch{
      if(current===revision&&hash===location.hash)document.querySelector('#app').innerHTML='<p class="notice">교재를 불러오지 못했어요. <a href="#home">전체 교재로 돌아가기</a></p>';
      return;
    }
  }
  if(current===revision&&hash===location.hash)advisor.render();
}
window.addEventListener('hashchange',navigate);
navigate();
