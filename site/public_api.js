import {extraIds} from './extra_ids.js';
import {dynamicItem,limit} from './continuous.js?v=more68';
// Promote only reviewed course entries. Keep the original linked IDs for older maps.
import {replacements} from './replacements.js?v=cont1';
import {variants} from './public_variants.js?v=fi2';
import {search, recognize} from './public_search.js?v=intro1';
import {fieldsRows,fieldsById,fieldData} from './fields_lessons.js';
import {fieldPool} from './fields_bank.js?v=intro1';
import {introRows,introById,introData} from './fields_intro.js';
let searchable;

const memo = new Map();
const identifier = /^[0-9a-f]{18}$/;
const missing=()=>{throw Error('이 자료를 찾을 수 없어요. 단원에서 다시 골라 주세요.')};
function load(name){
  if(memo.has(name))return memo.get(name);
  const p=fetch(new URL('./data/'+name+'.json?v=gmap-graded-2',import.meta.url)).then(r=>r.ok?r.json():missing())
    .catch(e=>{memo.delete(name);throw e});
  if(memo.size>=55)memo.delete(memo.keys().next().value);
  memo.set(name,p);
  return p;
}
async function read(path,body){
  const url=new URL(path,location.origin), params=url.searchParams;
  const id=params.get('id'), route=url.pathname;
  if(route==='/api/shelf')return (await load('home')).shelf;
  if(route==='/api/library')return load('library');
  if(route==='/api/illustrations')return load('illustrations');
  if(route==='/api/photo')return {query:await recognize(body)};
  if(route==='/api/bank'){
    const {shelf}=await load('home');
    if(id!==shelf.books[0].id)return missing();
    return (await load('search')).filter(row=>row.bid===id && row.play);
  }
  if(route==='/api/find'){
    searchable ??= [...fieldsRows,...introRows,...(await load('search')).filter(r=>!introById.has(r.id)&&!fieldsById.has(r.id))];
    return search(body.query,searchable);
  }
  if(route==='/api/variants')return variants(body,k=>introById.has(k)||fieldsById.has(k)?fieldPool(introById.get(k)||fieldsById.get(k),body.level):load('variants/'+k),k=>load('q/'+k),k=>extraIds.has(k)?load('extra/'+k):null,k=>introById.get(k));
  if(!identifier.test(id))return missing();
  if(route==='/api/book')return load('book/'+id);
  const entry=introById.get(id);
  if(entry && !['similar','practice','example'].some(k=>params.has(k)) && ['/api/item','/api/lesson','/api/teacher-key'].includes(route)){
    return introData(route,entry,entry.legacy?await load('q/'+id):null);
  }
  const field=fieldsById.get(id);
  if(field && !['similar','practice','example'].some(k=>params.has(k)) && ['/api/item','/api/lesson','/api/teacher-key'].includes(route)){
    const row=route==='/api/item'&&field.volume==='upper'&&!id.startsWith('fb')?
      {...(await load('q/'+id)).row,...field}:field;
    return fieldData(route,row);
  }
  if(route==='/api/units'){
    const {shelf,units}=await load('home');
    return id===shelf.books[0].id?units:missing();
  }
  if(route==='/api/rows'||route==='/api/course-clips'){
    const unit=await load('unit/'+id);
    return route==='/api/rows'?unit.rows:unit.clips;
  }
  const doc=await load('q/'+id);
  if(route==='/api/map' && doc.maps){
    const type=params.get('type')||doc.focus;
    if(Object.hasOwn(doc.maps,type))return doc.maps[type];
    const index=(await load('types'))[type];
    if(!Number.isInteger(index))return missing();
    return load('type/'+index);
  }
  // Use the same drawings and givens for a drill, its preview and its key.
  // Keep existing guided comparisons on other sources intact.
  const practice=params.get('practice');
  const tier=route==='/api/practice'?params.get('level'):practice?.split('-')[0];
  if(doc.maps && (limit(id)||['62b792a0af4f373271','8b447c7f3faa3dea25','9828cabd6532726e9b'].includes(id))
      && ['easy','same','hard'].includes(tier)){
    const pool=replacements(id,tier);
    const at=index=>limit(id)?dynamicItem(id,tier,Math.floor((index+.2)*limit(id)/3)):pool[Math.floor(index*pool.length/3)];
    if(route==='/api/practice')return {items:[0,1,2].map(index=>{
      const {prompt,visual}=at(index);
      return {index,prompt,visual};
    })};
    if(/^(easy|same|hard)-[0-2]$/.test(practice)){
      const {prompt,visual,solpic,answer,solution,ref,comparison,hint}=at(Number(practice.at(-1)));
      const key={answer,solution,visual:solpic};
      if(route==='/api/item')return {...doc.modes[practice].item,prompt,visual,row:doc.row,
        fingerprint:ref,hints:[hint||solution.split('\n')[0]],draw:!!visual};
      if(route==='/api/teacher-key')return key;
      if(route==='/api/lesson')return {...key,comparison,lines:solution.split('\n')};
    }
  }
  if(route==='/api/practice' && doc.maps){
    const level=params.get('level');
    return {items:/^(easy|same|hard)$/.test(level)?doc.practice?.[level]||[]:[]};
  }
  const mode=params.get('practice')||(params.get('similar')==='1'?'similar':'main');
  if(!Object.hasOwn(doc.modes,mode)||params.has('example'))return missing();
  const data=doc.modes[mode];
  if(route==='/api/item')return {...data.item,row:doc.row};
  if(route==='/api/teacher-key')return data.key;
  if(route==='/api/lesson'&&data.lesson)return data.lesson;
  return missing();
}
export async function request(path,body){
  const data=await read(path,body);
  return typeof data==='string'?data:structuredClone(data);
}
