import {introGenerated,introLimit} from './intro_generate.js';
import {dynamicItem,limit} from './continuous.js?v=more68';
import {replacements} from './replacements.js?v=cont1';
import {capacity,numbered} from './number_variants.js';
import {levelPool} from './variant_levels.js?v=graded2';
// The teacher sheet repeats the student's request. Select from the same ordered
// pool by seed and source, independently of the order in which files arrive.
function fraction(seed,id){
  let hash=2166136261;
  for(const c of seed+id)hash=Math.imul(hash^c.charCodeAt(0),16777619);
  return (hash>>>0)/4294967296;
}

function pick(rows,seed,id){
  return rows[Math.floor(fraction(seed,id)*rows.length)];
}

// Use the index to recover the same teacher answer without storing a large bank.
// New numeric variants only cover the original difficulty and selected sources.
function generated(id,seed,ref,used){
  const size=capacity(id);
  if(!size)return null;
  if(ref){
    if(!ref.startsWith('a'+id)||used.has(ref))return null;
    return numbered(id,parseInt(ref.slice(-5),16));
  }
  const first=Math.floor(fraction(seed,id)*size);
  for(let offset=0;offset<=Math.min(used.size,size-1);offset++){
    const item=numbered(id,(first+offset)%size);
    if(!used.has(item.ref))return item;
  }
  return null;
}

const validRef=ref=>typeof ref==='string'&&/^[0-9a-f]{24}$/.test(ref);
const validList=list=>Array.isArray(list)&&list.length<=900&&list.every(validRef);

export async function variants(body,load,loadSource,loadMore,resolveIntro){
  const {ids,seed,skip=[],avoid=[],recent,refs,progress,level}=body||{};
  if((level!==undefined&&!['easy','same','hard'].includes(level))||!Array.isArray(ids)||!ids.length||ids.length>20||new Set(ids).size!==ids.length||
     !ids.every(id=>typeof id==='string'&&/^[0-9a-f]{18}$/.test(id))||
     (recent!==undefined&&(!Array.isArray(recent)||recent.length!==ids.length||!recent.every(validList)))||
     !validList(skip)||!validList(avoid)||
     (refs===undefined ? typeof seed!=='string'||!/^[0-9a-f]{16}$/.test(seed)
                       : !Array.isArray(refs)||refs.length!==ids.length||!refs.every(validRef))){
    throw Error('선택한 문항과 문제지 정보를 다시 확인해 주세요.');
  }

  const used=new Set([...skip,...avoid,...(recent||[]).flat()]);
  let loaded=0;
  const pools=await Promise.all(ids.map(async (id,i)=>{
    const entry=level&&(body.generate===true||refs)?resolveIntro?.(id):undefined;
    const count=introLimit(entry,level);
    const requested=refs?.[i];
    if(count&&(!refs||requested.startsWith(id+({easy:'a',same:'b',hard:'c'})[level]))){
      const start=refs?parseInt(requested.slice(-5),16):Math.floor(fraction(seed,id)*count);
      for(let j=0;j<(refs?1:Math.min(count,used.size+1));j++){
        const item=introGenerated(entry,level,refs?start:(start+j)%count);
        if(item&&!used.has(item.ref)&&(!refs||item.ref===requested)){
          progress?.(++loaded,ids.length);
          return {pool:[item],preferred:1,continuous:true};
        }
      }
      return {pool:[],preferred:0};
    }
    const size=level&&limit(id);
    if(size && (body.generate===true||refs)){
      const ref=refs?.[i],first=ref?parseInt(ref.slice(-5),16):Math.floor(fraction(seed,id)*size);
      for(let j=0;j<(ref?1:Math.min(used.size+1,size));j++){
        const item=dynamicItem(id,level,(first+j)%size);
        if((!ref||item.ref===ref)&&!used.has(item.ref)){
          progress?.(++loaded,ids.length);
          return {pool:[item],preferred:1,continuous:true};
        }
      }
      if(!ref)return {pool:[],preferred:0};
    }
    const rows=await load(id);
    if(!Array.isArray(rows)||!rows.length||rows.some(row=>row?.source!==id||!validRef(row.ref))){
      throw Error('유사문제 자료를 확인할 수 없어요. 다시 골라 주세요.');
    }
    // Keep numbered same-level generators and allow exact replay of older sheets.
    const renewed=level && (body.generate===true||refs) && !(level==='same'&&capacity(id))
      ? replacements(id,level) : null;
    if(renewed && (!refs || renewed.some(r=>r.ref===refs[i]))){
      progress?.(++loaded,ids.length);
      return {pool:renewed,preferred:renewed.length};
    }
    const result=rows.some(row=>row.tier) ? levelPool(rows,null,level??'same') :
      level ? levelPool(rows,await loadSource(id),level) : {pool:rows,preferred:rows.length};
    // Fetch the checked extension only after the initial set is exhausted.
    // An explicit reference may refer to an older printed sheet.
    if(loadMore && level && (refs||body.generate===true) &&
       !result.pool.some(r=>refs?r.ref===refs[i]:!used.has(r.ref))){
      const more=await loadMore(id);
      if(more){
        if(!Array.isArray(more)||more.some(r=>r.source!==id||!validRef(r.ref)))throw Error('문항 정보를 다시 확인해 주세요.');
        result.pool.push(...more.filter(r=>r.tier===level));
      }
    }
    progress?.(++loaded,ids.length);
    return result;
  }));


  return pools.map(({pool:rows,preferred,continuous},i)=>{
    const available=rows.filter(row=>!used.has(row.ref));
    const first=rows.slice(0,preferred).filter(row=>!used.has(row.ref));
    const id=ids[i];
    const fresh=level==='same' && (body.generate===true || refs);
    const item=(fresh && generated(id,seed,refs?.[i],used)) ||
      (refs ? available.find(row=>row.ref===refs[i]) : pick(first.length?first:available,seed,id));
    if(!item){
      if(refs)throw Error('문제와 답지 버전이 달라요. 다시 만들어 주세요.');
      // batch.js retries with visible refs only when recent variants run out.
      return null;
    }
    const {source,ref,kind,prompt,visual,version}=item;
    used.add(ref);
    const canSwap=item.canSwap&&(continuous||rows.some(row=>row.ref!==ref));
    const question={source,ref,kind,canSwap,prompt,visual,version};
    if(body.key===true||body.teacher===true){
      const {answer,solution,solpic}=item;
      return {...question,answer,solution,solpic};
    }
    return question;
  });
}
