import {topics} from './concepts.js';
import {banners} from './fields_advisor.js';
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
  host.innerHTML=`<section class="gmap-home page">
    <header class="gmap-home-hero"><div><h1>독쌤과 함께 보는<br>사고력 지도</h1><p>어디에서 막혔는지 짚어 보고, 다음에 배울 수학까지 연결해요.</p><button type="button" class="gmap-watch">▶ 소개 영상 보기 · 1분 32초</button></div>
      <div class="gmap-trace"><svg viewBox="0 0 320 232" aria-hidden="true"><path fill="none" stroke="#178875" stroke-width="4" stroke-dasharray="6 6" d="M25 166Q-5 28 122 65T283 30M161 105Q179 195 290 184"/><circle cx="26" cy="164" r="13" fill="#ffcc46"/><path d="M252 49l18-31 18 31z" fill="#f77758"/><rect x="269" y="163" width="32" height="32" rx="5" fill="#639eef" transform="rotate(18 285 179)"/></svg><img src="./docssam.webp" alt="엄지손가락을 든 독쌤"></div></header>
    <div class="gmap-home-actions">
      <a class="gmap-start" href="#chapters"><small>교재 어드바이저</small><strong>3% 올림피아드 1과정</strong><span>${chapterCount}개 단원 · ${course.play}문항</span><b>교재 열기 <i aria-hidden="true">↗</i></b></a>
      ${banners(true)}
      <a class="gmap-bank" href="#bank"><small>통합 문제은행</small><strong>교재와 문항 찾기</strong><span>책·권·단원·쪽수·문항으로 검색</span><b>문제은행 열기 <i aria-hidden="true">↗</i></b></a>
    </div>
    ${last?.bid===course.id&&/^[a-f0-9]{18}$/.test(last.id)?`<a class="gmap-resume" href="#q/${last.id}${/^(similar|example|(easy|same|hard)-[0-2])$/.test(last.mode)?'/'+last.mode:''}">이어서 보기　${last.label} →</a>`:''}
    <section class="gmap-tour" aria-label="GMap 소개 영상">
      <div><h2>한 문제로 만나는 GMap</h2><p>저금통 문제를 따라가며 계통도와 손필기 풀이, 시험지 만들기를 살펴보세요.</p>
      <a href="#q/5d27f45b4d3b681e4b">영상 속 문제 열기 ↗</a></div>
      <video controls playsinline preload="none" poster="./gmap-intro.jpg?v=docssam3" aria-label="독쌤과 함께 보는 GMap · 1분 32초" src="./gmap-intro.mp4?v=count1">
        <track kind="captions" srclang="ko" label="한국어" src="./gmap-intro.ko.vtt?v=count1">
      </video>
    </section>
  </section>`;
  const film=host.querySelector('.gmap-tour video');
  host.querySelector('.gmap-watch').onclick=()=>{
    film.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    film.focus({preventScroll:true});
    film.play().catch(()=>film.focus());
  };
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
