import {addIntro,routeArt} from './map-intro.js?v=books1';
import {solutionAction} from './fields-cues.js?v=real16';
import {hasRealLecture,realChapters,additionalLectures,realLecture,mountRealLecture,hasAdditionalLecture,additionalLecturePanel} from './real-lecture.js?v=16';
import {unitVideos,videoLinks} from './fields_videos.js';
import {cover} from './covers.js';
import {fieldsRows,fieldsById,volumes,concept} from './fields_lessons.js';
export {volumes};
export const basicVolume=id=>fieldsById.get(id)?.volume||'';
export async function volumeRows(slug){
  return fieldsRows.filter(r=>r.volume===slug);
}
export function banners(compact=false){
  return `<nav class="fb-banners${compact?' fb-compact':''}" aria-label="필즈 베이직 교재 선택">${volumes.map(v=>
    `<a class="fb-${v.slug}" href="#fields/${v.slug}" aria-label="필즈 베이직 ${v.label}">
      <strong>필즈 베이직 <b>${v.label}</b></strong>
      ${compact?'':`<span>${v.areas.join(' · ')}</span>${cover(v.art)}<em>단원 보기 <i aria-hidden="true">→</i></em>`}
    </a>`).join('')}</nav>`;
}
export function fieldsHome(host){
  host.innerHTML=`<section class="fb-showcase">${routeArt()}
    <div class="fb-preview">
      <div class="fb-film-title"><strong>어디서부터 막혔을까요?</strong><span>40초</span></div>
      <div class="fb-player">
        <video playsinline preload="none" poster="./fields-basic.jpg?v=spot2" aria-label="필즈 베이직 소개 영상" src="./fields-basic.mp4?v=spot2">
          <track kind="captions" srclang="ko" label="한국어" src="./fields-basic.ko.vtt?v=spot2">
        </video>
        <button class="fb-intro-open" type="button" aria-label="필즈 베이직 소개 영상 재생">▶</button>
      </div>
      <div class="fb-film-links">
        <button data-at="6.5">계통맵</button><button data-at="23">손필기</button><button data-at="26">문제은행</button>
        <a href="./fields-basic.mp4?v=spot2" download="필즈 베이직 소개.mp4">↓ 영상 저장</a>
      </div>
      <button class="fb-intro-jump" type="button">계통맵으로 진단해 보기  ↓</button>
    </div>
    <div class="fb-bookshelf">
      <a class="hub-back" href="#series/fields">← 필즈 전체 과정</a>
      <h1>필즈 베이직 <em>어드바이저</em></h1>
      <p>막힌 문제에서 어떤 개념을 놓쳤을까요?<br>사고력 계통맵으로 짚어 보고, 필요한 문제만 골라 연습하세요.</p>
      <nav aria-label="필즈 베이직 교재 선택">${volumes.map(v=>`<a class="fb-${v.slug}" href="#fields/${v.slug}" aria-label="필즈 베이직 ${v.label}">
        ${cover(v.art)}<strong>${v.label}</strong><span>${v.areas.join(' · ')}</span><small>${fieldsRows.filter(r=>r.volume===v.slug).length}문항</small><b aria-hidden="true">→</b>
      </a>`).join('')}</nav>
      <a class="fb-bank" href="#bank/fields">필즈 베이직 문제은행 ↗</a>
    </div>
  </section>`;
  addIntro(host);
  host.querySelector('.fb-intro-jump').onclick=()=>{
    film.pause();
    host.querySelector('.gm-intro').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  const film=host.querySelector('video'),start=host.querySelector('.fb-intro-open');
  const chapters=[...host.querySelectorAll('[data-at]')];
  function play(at){
    film.controls=true;start.hidden=true;
    if(at!==undefined)film.currentTime=at;
    film.play().catch(()=>{if(film.paused)start.hidden=false});
  }
  film.onplay=()=>{start.hidden=true};
  film.onended=()=>{start.hidden=false;film.controls=false};
  start.onclick=()=>play();
  for(const button of chapters)button.onclick=()=>play(Number(button.dataset.at));
  film.ontimeupdate=()=>{
    const active=chapters.findLast(button=>film.currentTime>=Number(button.dataset.at));
    for(const button of chapters)button.classList.toggle('is-here',film.currentTime<34.5&&active===button);
  };
}
export function fieldsBook(host,vol,rows,chapter,esc,collection){
  const intro=!!collection, base=intro?'fields-intro':'fields', name=intro?'필즈 입문':'필즈 베이직';
  const chapterRows=n=>rows.filter(r=>Number(r.chapter)===n);
  const localClips=n=>intro?0:hasRealLecture(vol.slug,n)?realChapters.length:hasAdditionalLecture(vol.slug,n)?additionalLectures.length:0;
  const clips=n=>intro?0:localClips(n)||unitVideos(vol.slug,n).length;
  const available=n=>chapterRows(n).length||clips(n);
  const selected=available(+chapter)?+chapter:Number(rows[0]?.chapter)||vol.units.findIndex((_,i)=>clips(i+1))+1;
  const group=chapterRows(selected);
  const units=vol.units.map((u,i)=>{
    const count=chapterRows(i+1).length;
    const text=`<span>${i+1}단원</span><strong>${u}</strong><small>${intro?(i===7?91:6+i*12):i===7?93:8+i*12}쪽</small>`;
    const videos=clips(i+1);
    const status=[count&&count+'문항',videos&&`<span class="fb-video-count" aria-label="${localClips(i+1)?'실사 강의':'유튜브 강의'} ${videos}편"><i aria-hidden="true">▶</i> ${videos}편</span>`].filter(Boolean).join(' ');
    return status?`<a href="#${base}/${vol.slug}/${i+1}" ${selected===i+1?'aria-current="page"':''}>${text}<b>${status}</b></a>`:
      `<div>${text}<small>준비 중</small></div>`;
  });
  host.innerHTML=`<section class="fb-volume fb-${vol.slug}">
    <header><a href="#${base}">← 교재 선택</a>
    <nav aria-label="권 선택">${(collection||volumes).map(v=>`<a href="#${base}/${v.slug}" aria-label="${name} ${v.label}" ${v===vol?'aria-current="page"':''}>${v.label}</a>`).join('')}</nav></header>
    <h1>${name} ${vol.label}</h1>
    <div class="fb-layout${group.length>6?' fb-long':''}"><div class="fb-toc">${vol.areas.map((area,i)=>`<h2>${area}</h2>${units.slice(i*4,i*4+4).join('')}`).join('')}</div>
    <div class="fb-questions"><h2>${selected}단원　${vol.units[selected-1]}</h2>
    ${group.length?`<div class="fb-idea"><b>${selected===8?'다시 생각해 보기':'개념 익히기'}</b><p>${esc(intro?group[0].idea:concept(group[0]))}</p></div>`:''}
    ${intro?'':(hasRealLecture(vol.slug,selected)?realLecture():hasAdditionalLecture(vol.slug,selected)?additionalLecturePanel():'<p class="fb-lecture-pending">독쌤 실사 판서 영상은 순차 제작 중입니다. 지금은 아래 단계별 판서를 이용하세요.</p>')+(videoLinks(vol.slug,selected)?'<details class="fb-legacy-lectures"><summary>기존 유튜브 강의 (참고)</summary>'+videoLinks(vol.slug,selected)+'</details>':'')}
    ${group.length?`<div class="rows">${group.map((r,i)=>`${group.length>6&&r.section!==group[i-1]?.section&&['확인문제','심화문제','경시'].includes(r.section)?'<h3>'+esc(r.section==='경시'?'경시 기출 유형':r.section)+'</h3>':''}<div class="fb-choice"><a href="#q/${r.id}" data-preview="${r.id}"><div><small>${esc(r.page)}쪽 · ${esc(r.number)}</small><strong>${esc(r.caption)}</strong></div><b aria-hidden="true">›</b></a>${solutionAction(r)}<button type="button" class="fb-pick" data-fb="${r.id}">유사문제 선택</button></div>`).join('')}</div>
    <aside class="glance"></aside>`:'<p class="fb-wait">이 단원은 문항을 준비하고 있어요.</p>'}</div></div></section>`;
  if(hasRealLecture(vol.slug,selected)||hasAdditionalLecture(vol.slug,selected))mountRealLecture(host,hasRealLecture(vol.slug,selected)?realChapters:additionalLectures);
}
