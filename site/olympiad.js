import {topics} from './concepts.js';
import {cover} from './covers.js';
// The active teaching course is independent of the reference catalog.
export const activeCourse='3% 올림피아드 1과정';
export const concepts = [
  {id:'5d27f45b4d3b681e4b',slug:'coins',name:'우기기(가정하기)',chapter:1,video:'HXg809_XYK8',start:42},
  {id:'229b4310db4ff6a993',slug:'angles',name:'정삼각형의 성질을 이용하여 풀기',chapter:4,video:'n_8oXKA-zCY',start:3},
  {slug:'pizza',name:'분수 기본 문제',chapter:6,video:'66qGo6G81U4',start:0},
  ...topics
];
const notebook='<svg viewBox="0 0 220 170" aria-hidden="true"><g stroke="#283450" stroke-width="3" stroke-linejoin="round" transform="rotate(-10 110 85)"><rect x="45" y="22" width="122" height="132" rx="12" fill="#ffa75e"/><rect x="40" y="16" width="122" height="132" rx="12" fill="#fffdf3"/><path d="M61 50h85M61 76h85M61 102h85M61 128h85" stroke="#c5d8f4" stroke-width="2"/><path d="M33 41h15M33 66h15M33 91h15M33 116h15" stroke-linecap="round" stroke-width="7"/><path d="M70 88l26-48 26 48z" fill="#ffb7cf"/><path d="M74 118q14-17 23-7t22-3" stroke="#df3673" fill="none"/><path d="M116 122l4-26 68-67 18 18-68 67z" fill="#ffbf3e"/><path d="M116 122l4-26 18 18z" fill="#ffe3cf"/><path d="M179 38l18 18 10-10-18-18z" fill="#fa87ae"/></g></svg>';
export function landing(host,course,units,last,review,library={families:[]}){
  const chapterCount=units.filter(u=>u.chapter).length;
  const families=library.families||[];
  host.innerHTML=`<section class="gmap-home page">
    <header class="gmap-home-hero"><p>GMap</p><h1>교재에서 시작하는<br>사고력 지도</h1><span>교재별 문제를 찾고, 연결된 유형까지 이어 보세요.</span></header>
    <div class="gmap-home-actions">
      <a class="gmap-start" href="#chapters"><small>교재 어드바이저</small><strong>3% 올림피아드 1과정</strong><span>${chapterCount}개 단원 · ${course.play}문항</span><b>교재 열기 <i aria-hidden="true">↗</i></b></a>
      <a class="gmap-bank" href="#bank"><small>통합 문제은행</small><strong>교재와 문항 찾기</strong><span>책·권·단원·쪽수·문항으로 검색</span><b>문제은행 열기 <i aria-hidden="true">↗</i></b></a>
    </div>
    <section class="gmap-linked-books"><h2>연결 교재</h2><p>원문 위치와 확인된 문제를 책별로 찾아볼 수 있어요.</p>
      <div class="gmap-family-grid">${families.map(f=>`<a class="gmap-family" href="#family/${f.id}"><strong>${f.name}</strong><span>${f.books.length}권 · ${f.count}문항 연결</span><b aria-hidden="true">›</b></a>`).join('')}</div>
    </section>
    ${last?.bid===course.id&&/^[a-f0-9]{18}$/.test(last.id)?`<a class="gmap-resume" href="#q/${last.id}${/^(similar|example|(easy|same|hard)-[0-2])$/.test(last.mode)?'/'+last.mode:''}">이어서 보기　${last.label} →</a>`:''}
  </section>`;
}
export function familyPage(host,family){
  host.innerHTML=`<section class="page gmap-family-page"><nav class="crumbs"><a href="#home">GMap</a><span aria-hidden="true">›</span><span>연결 교재</span></nav><h1>${family.name}</h1><p>책을 고르면 확인된 원문 문항과 연결 정보를 볼 수 있어요.</p><div class="gmap-volume-list">${family.books.map(book=>`<a href="#book/${book.id}"><span>${book.book}</span><small>${book.count}문항 연결</small><b aria-hidden="true">›</b></a>`).join('')}</div></section>`;
}
export function chapters(host,course,units,solve,esc){
  const ordered=units.slice().sort((a,b)=>(+a.chapter||99)-(+b.chapter||99));
  host.innerHTML=`<section class="page o-chapters"><a href="#home">← 3% 올림피아드 1과정</a>
  <h1>${solve?'손글씨 풀이':'단원별 문제'}</h1><input type="search" aria-label="단원 검색" placeholder="단원 번호나 이름을 입력하세요">
  <div class="toc">${ordered.map(u=>`<a href="#unit/${course.id}/${u.id}${solve?'/solve':''}"><em>${u.chapter?esc(u.chapter)+'단원':'활동'}</em><strong>${esc(u.unit)}</strong><small>${u.play}문항</small><b>›</b></a>`).join('')}</div>
  <p hidden>일치하는 단원이 없어요.</p></section>`;
  host.querySelector('input').oninput=e=>{
    const term=e.target.value.replaceAll(' ','');let found=false;
    for(const a of host.querySelectorAll('.toc a')){
      a.hidden=!(a.querySelector('em').textContent+a.querySelector('strong').textContent).replaceAll(' ','').includes(term)&&!!term;
      if(!a.hidden)found=true;
    }
    host.querySelector('p').hidden=found;
  };
}
