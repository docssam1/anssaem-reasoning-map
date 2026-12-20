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
export function landing(host,course,units,last,review){
  const chapterCount=units.filter(u=>u.chapter).length;
  const card=(href,tone,meta,title,art,action)=>`<a href="#${href}" class="o-book ${tone}"><small>${meta}</small><strong>${title}</strong>${art}<span>${action}<b aria-hidden="true">↗</b></span></a>`;
  host.innerHTML=`<section class="oly"><header><b>사고력 map</b><h1>3% 올림피아드 <em>1과정</em></h1></header>
  <div class="o-shelf">
  ${card('chapters','rose',chapterCount+'개 단원','단원별 문제',cover(2),'문제 고르고 유사문제 만들기')}
  ${review?card('solutions','honey',course.play+'문항','손글씨 풀이',notebook,'문제 번호로 찾기'):''}
  ${review?card('lab/coins','mint',concepts.length+'개 단원','개념 익히기',cover(0),'설명 보고 직접 해 보기'):''}
  </div><nav><a href="#search">글·사진으로 찾기</a><a href="#advisor">이용 안내</a></nav></section>`;
  if(last?.bid===course.id&&/^[a-f0-9]{18}$/.test(last.id)){
    const a=document.createElement('a');a.className='o-last';a.href='#q/'+last.id+(/^(similar|example|(easy|same|hard)-[0-2])$/.test(last.mode)?'/'+last.mode:'');a.textContent='이어서 보기　'+last.label+' →';host.firstChild.append(a);
  }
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
