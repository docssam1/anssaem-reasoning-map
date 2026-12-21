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
  host.innerHTML=`<section class="fb-landing"><a class="hub-back" href="#series/fields">← 필즈 전체 과정</a><header><h1>필즈 베이직 <em>어드바이저</em></h1>
    <button class="fb-intro-open" type="button" aria-haspopup="dialog"><span aria-hidden="true">▶</span> 독쌤과 필즈 베이직 둘러보기 <small>1분 28초</small></button></header>${banners()}
    <a class="fb-bank" href="#bank">통합 문제은행에서 찾기 <span aria-hidden="true">↗</span></a>
    <dialog class="fb-intro" aria-label="독쌤과 필즈 베이직 둘러보기">
      <form method="dialog"><strong>필즈 베이직 어드바이저</strong><button type="submit" autofocus>닫기 ×</button></form>
      <video controls playsinline preload="none" poster="./fields-basic.jpg?v=music3" aria-label="필즈 베이직 소개 영상" src="./fields-basic.mp4?v=music3">
        <track kind="captions" srclang="ko" label="한국어" src="./fields-basic.ko.vtt">
      </video>
    </dialog></section>`;
  const intro=host.querySelector('.fb-intro'),film=intro.querySelector('video');
  host.querySelector('.fb-intro-open').onclick=()=>{
    intro.showModal();
    film.play().catch(()=>film.focus());
  };
  intro.onclose=()=>film.pause();
  intro.onclick=event=>{if(event.target===intro)intro.close()};
}
export function fieldsBook(host,vol,rows,chapter,esc){
  const chapterRows=n=>rows.filter(r=>Number(r.chapter)===n);
  const clips=n=>unitVideos(vol.slug,n).length;
  const available=n=>chapterRows(n).length||clips(n);
  const selected=available(+chapter)?+chapter:Number(rows[0]?.chapter)||vol.units.findIndex((_,i)=>clips(i+1))+1;
  const group=chapterRows(selected);
  const units=vol.units.map((u,i)=>{
    const count=chapterRows(i+1).length;
    const text=`<span>${i+1}단원</span><strong>${u}</strong><small>${i===7?93:8+i*12}쪽</small>`;
    const videos=clips(i+1);
    const status=[count&&count+'문항',videos&&`<span class="fb-video-count" aria-label="강의 ${videos}편"><i aria-hidden="true">▶</i> ${videos}편</span>`].filter(Boolean).join(' ');
    return status?`<a href="#fields/${vol.slug}/${i+1}" ${selected===i+1?'aria-current="page"':''}>${text}<b>${status}</b></a>`:
      `<div>${text}<small>준비 중</small></div>`;
  });
  host.innerHTML=`<section class="fb-volume fb-${vol.slug}">
    <header><a href="#fields">← 교재 선택</a>
    <nav aria-label="권 선택">${volumes.map(v=>`<a href="#fields/${v.slug}" aria-label="필즈 베이직 ${v.label}" ${v===vol?'aria-current="page"':''}>${v.label}</a>`).join('')}</nav></header>
    <h1>필즈 베이직 ${vol.label}</h1>
    <div class="fb-layout${group.length>6?' fb-long':''}"><div class="fb-toc">${vol.areas.map((area,i)=>`<h2>${area}</h2>${units.slice(i*4,i*4+4).join('')}`).join('')}</div>
    <div class="fb-questions"><h2>${selected}단원　${vol.units[selected-1]}</h2>
    ${group.length?`<div class="fb-idea"><b>${selected===8?'다시 생각해 보기':'개념 익히기'}</b><p>${esc(concept(group[0]))}</p></div>`:''}
    ${videoLinks(vol.slug,selected)}
    ${group.length?`<div class="rows">${group.map((r,i)=>`${group.length>6&&r.section!==group[i-1]?.section&&['확인문제','심화문제','경시'].includes(r.section)?'<h3>'+esc(r.section==='경시'?'경시 기출 유형':r.section)+'</h3>':''}<div class="fb-choice"><a href="#q/${r.id}" data-preview="${r.id}"><div><small>${esc(r.page)}쪽 · ${esc(r.number)}</small><strong>${esc(r.caption)}</strong></div><b aria-hidden="true">›</b></a><button type="button" class="fb-pick" data-fb="${r.id}">유사문제 선택</button></div>`).join('')}</div>
    <aside class="glance"></aside>`:'<p class="fb-wait">이 단원은 문항을 준비하고 있어요.</p>'}</div></div></section>`;
}
