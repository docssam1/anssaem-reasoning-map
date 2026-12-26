import assert from 'node:assert/strict';
import {lectureActionsFor,realChapters,additionalLectures,mountRealLecture,expandedLectures,lectureCollectionFor,realChapterFor} from '../site/real-lecture.js';
import {fieldsRows} from '../site/fields_lessons.js';
for(const chapter of [...realChapters,...additionalLectures,...expandedLectures]){
 const r=fieldsRows.find(x=>x.code===chapter.code);assert(r);
 const rows=fieldsRows.filter(x=>x.volume===r.volume);const next=rows[rows.indexOf(r)+1];
 const a=lectureActionsFor(chapter.code);assert.equal(a.practice,`#q/${r.id}/practice`);
 assert.equal(a.next,next?`#q/${next.id}/solve`:`#fields/${r.volume}/${r.chapter}/list`);assert.equal(a.nextLabel,next?"다음 문제 →":"단원으로 돌아가기");assert.match(a.practiceLabel,/풀기$/);
}
class Node extends EventTarget {hidden=true;disabled=false;value='1';attrs={};setAttribute(k,v){this.attrs[k]=v;}pause(){}load(){this.dispatchEvent(new Event('loadstart'));}play(){this.dispatchEvent(new Event('play'));return Promise.resolve();}}
const v=new Node(),s=new Node(),p=new Node(),n=new Node(),meta=new Node(),actions=new Node(),practice=new Node(),next=new Node();
actions.querySelector=k=>k==='[data-lecture-practice]'?practice:next;
const section={querySelector:k=>({'video':v,'select':s,'[data-prev]':p,'[data-next]':n,'[data-current]':meta,'[data-lecture-end]':actions}[k]),scrollIntoView(){}};
const host={querySelector:()=>section,querySelectorAll:()=>[]};
mountRealLecture(host,additionalLectures);
assert(actions.hidden);v.dispatchEvent(new Event('ended'));assert(!actions.hidden);assert.equal(practice.href,lectureActionsFor('u201').practice);assert.equal(next.href,lectureActionsFor('u201').next);
await v.play();assert(actions.hidden);v.dispatchEvent(new Event('ended'));assert(!actions.hidden);
s.value=String(additionalLectures.length);s.onchange();assert(actions.hidden&&n.disabled);v.dispatchEvent(new Event('ended'));assert.equal(practice.href,lectureActionsFor(additionalLectures.at(-1).code).practice);assert.equal(next.href,lectureActionsFor(additionalLectures.at(-1).code).next);
v.currentTime=1;v.duration=20;v.ended=false;v.dispatchEvent(new Event('seeking'));assert(actions.hidden);
console.log(realChapters.length+additionalLectures.length+expandedLectures.length,'routes and video completion/replay/selection events passed');

for(const c of expandedLectures){const row=fieldsRows.find(r=>r.code===c.code);assert.deepEqual(realChapterFor(row),lectureCollectionFor(c.volume,c.chapter).find(x=>x.code===c.code));assert(realChapterFor(row).src.endsWith(c.code+'-handwritten.mp4?v=natural1'));}
