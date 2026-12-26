import assert from 'node:assert/strict';
import {banners,basicVolume,fieldsBook,volumes,volumeRows} from '../site/fields_advisor.js';
import {fieldsNotes} from '../site/fields_notes.js';
import {parityData,parityRow} from '../site/fields_parity.js';
import {rodsRow} from '../site/fields_basic.js';

const ids=Object.keys(fieldsNotes);
const api=async()=>({rows:[...ids.map((id,i)=>({id,chapter:i===3?'3':'2'})),rodsRow,parityRow]});
assert.equal(volumes.length,3);
for(const [i,v] of volumes.entries()){
  assert.equal(v.units.length,8);
  assert.equal(v.units[1],['수와 숫자','도형의 연결','홀수와 짝수'][i]);
  for(const compact of [true,false])assert.ok(banners(compact).includes('href="#fields/'+v.slug+'"'));
  const rows=await volumeRows(v.slug,api);
  assert.equal(rows.length,[164,150,149][i]);
  assert.ok(rows.every(r=>basicVolume(r.id)===v.slug));
  const host={};
  fieldsBook(host,v,rows,'2',String);
  assert.equal((host.innerHTML.match(/data-preview=/g)||[]).length,[21,18,19][i]);
}
assert.equal(basicVolume('unknown'),'');
const student=parityData('/api/item'),lesson=parityData('/api/lesson');
assert.doesNotMatch(student.visual,/ellipse|㉠, ㉢, ㉣/);
assert.equal(lesson.answer,'(1) ㉠, ㉢, ㉣　(2) ㉡, ㉤　(3) ㉡, ㉤　(4) ㉠, ㉢, ㉣');
assert.equal(lesson.inkSteps.at(-1).figure,parityData('/api/teacher-key').visual);

// Lesson counts must stay independent of the playable question count.
import {unitVideos,videoLinks} from '../site/fields_videos.js';
import {solutionCue,solutionLink,rowVideos} from '../site/fields-cues.js';
import {hasRealLecture,realChapterFor,realChapters,additionalLectures} from '../site/real-lecture.js';
import {statSync} from 'node:fs';
const videoIDs=new Set(),offsets=new Set();
const counts=[[2,1,1,1,1,1,1,0],[1,3,1,1,1,1,1,0],[1,1,1,1,1,1,1,0]];
for(const [i,v] of volumes.entries()){
  const rows=await volumeRows(v.slug,api);
  for(const [j,n] of counts[i].entries()){
    const chapter=j+1;
    const clips=unitVideos(v.slug,chapter);
    assert.equal(clips.length,n);
    const items=rows.filter(r=>Number(r.chapter)===chapter);
    const links=items.filter(r=>solutionCue(r)||realChapterFor(r));
    for(const r of items){
      const cue=solutionCue(r),real=realChapterFor(r);
      if(real){assert(rowVideos(r).includes(real.src));assert(statSync(new URL(real.src.replace('./','../site/'),import.meta.url)).size>0);if(!cue)continue;}
      if(!cue){
        assert.equal(solutionLink(r),'');
        assert(!rowVideos(r).includes('풀이 영상'));
        assert.equal(rowVideos(r),'',r.code);
        continue;
      }
      assert(clips.some(([id])=>cue.id===id));
      assert.match(cue.at,/^\d+:[0-5]\d$/);
      const key=cue.id+'&amp;t='+cue.seconds+'s';
      assert(!offsets.has(key),r.code);
      offsets.add(key);
      if(!real)assert(rowVideos(r).includes(key)&&rowVideos(r).includes(r.page+'쪽 '+r.number));
      if(r.code==='m2')assert.equal(key,'CyqHI0g6W7Q&amp;t=831s');
    }
    if(!n)assert.equal(videoLinks(v.slug,chapter),'');
    const host={};
    fieldsBook(host,v,rows,String(chapter),String);
    assert.ok(host.innerHTML.includes('href="#fields/'+v.slug+'/'+chapter+'" aria-current="page"'));
    const actual=items.filter(r=>realChapterFor(r));
    assert.equal((host.innerHTML.match(/target="_blank"/g)||[]).length,n+actual.length);
    assert.equal((host.innerHTML.match(/data-solution-video=/g)||[]).length,actual.length);
    if(hasRealLecture(v.slug,chapter)){assert.equal(items.length,18);assert.equal(links.length,18);assert.equal((host.innerHTML.match(/<option /g)||[]).length,realChapters.length);assert(host.innerHTML.includes('기존 유튜브 강의'));}
    for(const r of actual)assert(host.innerHTML.includes(solutionLink(r,true)));
    for(const r of links.filter(r=>!realChapterFor(r)))assert.match(rowVideos(r),/data-media-kind="youtube"/);
    for(const r of items)assert.equal(host.innerHTML.includes('#q/'+r.id+'/play'),!realChapterFor(r));
    assert.equal(host.innerHTML.includes('class="glance"'),rows.some(r=>Number(r.chapter)===chapter));
    for(const [id,title] of clips){
      assert.match(id,/^[\w-]{11}$/);
      assert.ok(host.innerHTML.includes('https://www.youtube.com/watch?v='+id+'"'));
      assert.doesNotMatch(title,/미션|테스트|골든벨|리뷰/);
      videoIDs.add(id);
    }
  }
}
assert.equal(videoIDs.size,24);
assert.equal(unitVideos('upper',5)[0][0],'bMRhaHJwxJc');
assert.equal(unitVideos('upper',6)[0][0],'4T_HXe7ISXo');
assert.deepEqual(unitVideos('lower',4),[['-KKcD2AEDb4','약속 연산']]);
assert.deepEqual(unitVideos('lower',5),[['75eNNYiH1k4','표와 그래프']]);
assert.deepEqual(unitVideos('lower',6),[['NwGv2uiKsJk','가능성 개념']]);
assert.deepEqual(unitVideos('lower',7),[['ADgvB-bcLRI','방법의 가짓수 개념']]);
assert.deepEqual(unitVideos('upper',7),[['gEAA-02zVI8','유비추론']]);
assert.deepEqual(unitVideos('middle',1),[['q1DkM3dI8Cg','색종이 접고 자르기']]);
assert.deepEqual(unitVideos('lower',2),[['X-Gzg0sRKU8','홀수와 짝수']]);
assert.deepEqual(unitVideos('lower',3),[['2fHDlrGLgGM','연산 퍼즐']]);


// The board, teacher key and local voice must all refer to the same revision.
import {fieldData,fieldsRows} from '../site/fields_lessons.js';
import {voices} from '../site/ink-voice.js';
assert.equal(Object.keys(voices).length,fieldsRows.length);
for(const r of fieldsRows){
  const key=fieldData('/api/teacher-key',r),lesson=fieldData('/api/lesson',r);
  assert.ok(key.answer.trim(),r.code);
  assert.equal(lesson.answer,key.answer,r.code);
  const lines=lesson.inkSteps.map(s=>s.text);
  if(r.code==='m54b')assert.match(lines[2],/㉣은 ㉡과 ㉢을 합친 무게/);
  assert.equal(lines.join(' '),key.solution,r.code);
  const signatureText=[key.answer,...lines].join('\n');
  let signature=2166136261;
  for(let j=0;j<signatureText.length;j++)signature=Math.imul(signature^signatureText.charCodeAt(j),16777619);
  assert.equal(voices[r.id]?.signature,signature>>>0,r.code);
  assert.equal(voices[r.id].clips.length,lines.length,r.code);
}

// A chapter lecture must never open in place of an exercise solution.
assert.equal(offsets.size,294);
const byCode=code=>fieldsRows.find(r=>r.code===code);
for(const [code,id,seconds] of [['m21a','08HejEEBAIg',396],['u87b','gEAA-02zVI8',414],['u89b','gEAA-02zVI8',482]]){
  const cue=solutionCue(byCode(code));
  assert.equal(cue.id,id);
  assert.equal(cue.seconds,seconds);
}
assert.match(rowVideos(byCode('u42a')), /unit03\/u42a-handwritten\.mp4/);
assert.match(rowVideos(byCode('l53a')), /unit04\/l53a-handwritten\.mp4/);
assert.match(rowVideos(byCode('l57a')), /unit05\/l57a-handwritten\.mp4/);
assert.match(rowVideos(byCode('l62a')), /unit05\/l62a-handwritten\.mp4/);
for(const code of ['u71a','u72a','u77a','u78b']){
  assert(rowVideos(byCode(code)).includes('unit06/'+code+'-handwritten.mp4'),code);
}
assert.match(rowVideos(byCode('u201')), /unit02\/u201-handwritten\.mp4/);
const secondUnit={}; fieldsBook(secondUnit,volumes[0],fieldsRows.filter(r=>r.volume==='upper'),'2',String);
assert.match(secondUnit.innerHTML,/수 하나에 쓰인 숫자 판서 영상/);
assert.match(secondUnit.innerHTML,/unit02\/u201-handwritten\.mp4/);
assert.equal((secondUnit.innerHTML.match(/<video /g)||[]).length,1);
assert.equal((secondUnit.innerHTML.match(/<option /g)||[]).length,additionalLectures.length);
assert.match(secondUnit.innerHTML,/독쌤 실사 판서 강의/);
assert.match(secondUnit.innerHTML,/기존 유튜브 강의 \(참고\)/);
assert.match(secondUnit.innerHTML,new RegExp("실사 강의 "+additionalLectures.length+"편"));
for(const c of additionalLectures){assert.equal(realChapterFor(byCode(c.code)).src,c.src);assert(secondUnit.innerHTML.includes(c.src));assert(rowVideos(byCode(c.code)).includes(c.src));}
assert.equal(realChapters.length,18);
const pattern=fieldData('/api/lesson',byCode('u89b'));
assert.match(pattern.answer,/사각형 4개.*삼각형 9개/);
assert.match(pattern.inkSteps[2].text,/삼각형.*9개/);
