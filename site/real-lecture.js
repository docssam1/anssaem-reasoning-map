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
 {code:"u201",title:"21쪽 · 개념 · 수 하나에 쓰인 숫자"},
 {code:"u2",title:"22쪽 · 대표문제 1 · 수와 숫자의 개수"},
 {code:"u202",title:"22쪽 · 개념 연습 · 한 자리 수와 두 자리 수"}
].map(c=>({...c,src:"./videos/fields-basic/upper/unit02/"+c.code+"-handwritten.mp4?v=young1"}));
export const additionalLecture=additionalLectures[0];
export const hasAdditionalLecture=(volume,chapter)=>volume==="upper"&&Number(chapter)===2;
export function realChapterFor(row){
  if(hasAdditionalLecture(row.volume,row.chapter))return additionalLectures.find(c=>c.code===row.code)||null;
  return hasRealLecture(row.volume,row.chapter)?realChapters.find(c=>c.code===row.code)||null:null;
}
export function additionalLecturePanel(){
  return '<section class="fb-clips fb-real-lecture" aria-label="수와 숫자 판서 강의">'+
    '<h3>독쌤 손글씨 판서 · 수와 숫자</h3>'+
    '<p class="fb-real-meta">총 '+additionalLectures.length+'편</p>'+
    additionalLectures.map(c=>'<p class="fb-real-meta">'+c.title+'</p><div class="fb-player"><video playsinline preload="none" controls aria-label="'+c.title+' 판서 영상" src="'+c.src+'"></video></div>').join("")+
    '<p class="fb-real-meta">다른 문항은 기존 강의와 단계별 풀이를 이용할 수 있습니다.</p></section>';
}
export function realLecture(){
  return '<section class="fb-clips fb-real-lecture" aria-label="고대의 수 실사 강의">'+
    '<h3>독쌤 영상강의 · 고대의 수</h3>'+
    '<p class="fb-real-meta">총 18편 · 10분 47초</p>'+
    '<div class="fb-player"><video playsinline preload="none" controls aria-label="고대의 수 강의 영상" src="'+realChapters[0].src+'"></video></div>'+
    '<div class="fb-real-navigation"><button type="button" data-prev aria-label="이전 챕터" disabled>‹ 이전</button>'+
    '<label><span class="fb-real-label">챕터 선택</span><select aria-label="챕터 선택">'+realChapters.map(c=>'<option value="'+c.no+'">'+c.no+'. '+c.title+'</option>').join('')+'</select></label>'+
    '<button type="button" data-next aria-label="다음 챕터">다음 ›</button></div>'+
    '<p class="fb-real-meta" aria-live="polite" data-current>1 / 18 · '+realChapters[0].title+'</p></section>';
}
export function mountRealLecture(host){
 const section=host.querySelector?.('.fb-real-lecture'); if(!section)return;
 const video=section.querySelector('video'),select=section.querySelector('select');
 const prev=section.querySelector('[data-prev]'),next=section.querySelector('[data-next]');
 let index=0;
 const change=(n,play)=>{
   if(n<0||n>=realChapters.length)return;
   const chapter=realChapters[n];index=n;
   video.pause();video.src=chapter.src;video.load();select.value=String(chapter.no);
   prev.disabled=n===0;next.disabled=n===realChapters.length-1;
   section.querySelector('[data-current]').textContent=chapter.no+' / 18 · '+chapter.title;
   if(play)video.play().catch(()=>{});
 };
 select.onchange=()=>change(Number(select.value)-1,true);
 prev.onclick=()=>change(index-1,true);next.onclick=()=>change(index+1,true);
}
