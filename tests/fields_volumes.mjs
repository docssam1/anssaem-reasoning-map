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
const videoIDs=new Set();
const counts=[[2,1,1,1,1,1,1,0],[1,3,1,1,1,1,1,0],[1,1,1,1,1,1,1,0]];
for(const [i,v] of volumes.entries()){
  const rows=await volumeRows(v.slug,api);
  for(const [j,n] of counts[i].entries()){
    const chapter=j+1;
    const clips=unitVideos(v.slug,chapter);
    assert.equal(clips.length,n);
    if(!n){assert.equal(videoLinks(v.slug,chapter),'');continue}
    const host={};
    fieldsBook(host,v,rows,String(chapter),String);
    assert.ok(host.innerHTML.includes('href="#fields/'+v.slug+'/'+chapter+'" aria-current="page"'));
    assert.equal((host.innerHTML.match(/target="_blank"/g)||[]).length,n);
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
