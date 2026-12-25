const topics=[
['u101','9쪽 · 개념 · 몸으로 세는 수'],
['u102','10쪽 · 대표문제 1 · 이집트 수 쓰기'],
['u103','11쪽 · 예제 1 · 이집트 수 읽기'],
['u104','11쪽 · 예제 2 · 이집트 수 더하기'],
['u105','12쪽 · 대표문제 2 · 로마 수 쓰기'],
['u1','13쪽 · 예제 1 · 로마 수 읽기'],
['u106','13쪽 · 예제 2 · 로마 수로 뛰어 세기'],
['u107','14쪽 · 확인문제 1 · 매듭으로 세는 수'],
['u108','14쪽 · 확인문제 2 · 황제의 편지'],
['u109','15쪽 · 확인문제 3 · 점과 줄로 세기'],
['u110','15쪽 · 확인문제 4 · 산가지 놓기'],
['u111','16쪽 · 확인문제 5 · 로마 수의 차'],
['u112','16쪽 · 확인문제 6 · 주판 읽기'],
['u113','17쪽 · 확인문제 7 · 그리스 수로 나타내기'],
['u114','17쪽 · 확인문제 8 · 이집트 수 빼기'],
['u115','18쪽 · 심화문제 1-(1) · 바빌로니아 수'],
['u116','18쪽 · 심화문제 1-(2) · 60씩 묶어 읽기'],
['u117','19쪽 · 경시 기출 유형 · 마야 수로 읽고 쓰기']
];
export const realChapters=topics.map(([code,title],i)=>({code,title,no:i+1,src:'./videos/fields-basic/upper/unit01/ch'+String(i+1).padStart(2,'0')+'.mp4?v=young1'}));
export const hasRealLecture=(volume,chapter)=>volume==='upper'&&Number(chapter)===1;
export const additionalLectures=[
  {
    "code": "u201",
    "title": "21쪽 · 개념 · 수 하나에 쓰인 숫자"
  },
  {
    "code": "u2",
    "title": "22쪽 · 대표문제 1 · 수와 숫자의 개수"
  },
  {
    "code": "u202",
    "title": "22쪽 · 개념 연습 · 한 자리 수와 두 자리 수"
  },
  {
    "code": "u203",
    "title": "23쪽 · 예제 1 · 여러 수에 쓰인 숫자"
  },
  {
    "code": "u204",
    "title": "23쪽 · 예제 2 · 여행 날짜에 쓰인 숫자"
  },
  {
    "code": "u2b",
    "title": "24쪽 · 대표문제 2 · 숫자 3을 쓴 횟수"
  },
  {
    "code": "u205",
    "title": "24쪽 · 개념 연습 · 숫자 1을 쓴 횟수"
  },
  {
    "code": "u206",
    "title": "25쪽 · 예제 1 · 숫자 2가 나온 횟수"
  },
  {
    "code": "u207",
    "title": "25쪽 · 예제 2 · 숫자 4가 있는 칸"
  },
  {
    "code": "u208",
    "title": "26쪽 · 확인문제 1 · 짝수와 짝수에 쓰인 숫자"
  },
  {
    "code": "u209",
    "title": "26쪽 · 확인문제 2 · 두 자리 수를 쓰는 데 필요한 숫자"
  },
  {
    "code": "u210",
    "title": "27쪽 · 확인문제 3 · 조건에 맞는 수 고르기"
  },
  {
    "code": "u211",
    "title": "27쪽 · 확인문제 4 · 숫자 자판을 누른 횟수"
  }
].map((c,i)=>({...c,no:i+1,src:"./videos/fields-basic/upper/unit02/"+c.code+"-handwritten.mp4?v=young1"}));
export const additionalLecture=additionalLectures[0];
export const hasAdditionalLecture=(volume,chapter)=>volume==="upper"&&Number(chapter)===2;
export function realChapterFor(row){
  if(hasAdditionalLecture(row.volume,row.chapter))return additionalLectures.find(c=>c.code===row.code)||null;
  return hasRealLecture(row.volume,row.chapter)?realChapters.find(c=>c.code===row.code)||null:null;
}
function lecturePanel(chapters,title,meta){
  if(!chapters.length)return "";
  return '<section class="fb-clips fb-real-lecture" aria-label="'+title+'">'+
    '<h3>독쌤 실사 판서 강의 · '+title+'</h3>'+
    '<p class="fb-real-meta">'+meta+'</p>'+
    '<div class="fb-player"><video playsinline preload="none" controls aria-label="'+chapters[0].title+' 판서 영상" src="'+chapters[0].src+'"></video></div>'+
    '<div class="fb-real-navigation"><button type="button" data-prev aria-label="이전 강의" disabled>‹ 이전</button>'+
    '<label><span class="fb-real-label">강의 선택</span><select aria-label="강의 선택">'+chapters.map(c=>'<option value="'+c.no+'">'+c.no+'. '+c.title+'</option>').join('')+'</select></label>'+
    '<button type="button" data-next aria-label="다음 강의" '+(chapters.length<2?'disabled':'')+'>다음 ›</button></div>'+
    '<p class="fb-real-meta" aria-live="polite" data-current>1 / '+chapters.length+' · '+chapters[0].title+'</p></section>';
}
export function additionalLecturePanel(){
  return lecturePanel(additionalLectures,"수와 숫자","완성 영상 "+additionalLectures.length+"편");
}
export function realLecture(){
  return lecturePanel(realChapters,"고대의 수","총 "+realChapters.length+"편 · 10분 47초");
}
export function mountRealLecture(host,chapters=realChapters){
 const section=host.querySelector?.('.fb-real-lecture'); if(!section)return;
 const video=section.querySelector('video'),select=section.querySelector('select');
 const prev=section.querySelector('[data-prev]'),next=section.querySelector('[data-next]');
 if(!video||!select||!prev||!next||!chapters.length)return;
 let index=0;
 const change=(n,play)=>{
   if(n<0||n>=chapters.length)return;
   const chapter=chapters[n];index=n;
   video.pause();video.src=chapter.src;video.setAttribute('aria-label',chapter.title+' 판서 영상');video.load();select.value=String(chapter.no);
   prev.disabled=n===0;next.disabled=n===chapters.length-1;
   section.querySelector('[data-current]').textContent=chapter.no+' / '+chapters.length+' · '+chapter.title;
   if(play)video.play().catch(()=>{});
 };
 select.onchange=()=>change(Number(select.value)-1,true);
 prev.onclick=()=>change(index-1,true);next.onclick=()=>change(index+1,true);
}
