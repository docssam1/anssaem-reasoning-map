import {levelPool} from './variant_levels.js?v=graded2';
// The teacher sheet repeats the student's request. Select from the same ordered
// pool by seed and source, independently of the order in which files arrive.
function pick(rows,seed,id){
  let hash=2166136261;
  for(const c of seed+id)hash=Math.imul(hash^c.charCodeAt(0),16777619);
  return rows[Math.floor((hash>>>0)/4294967296*rows.length)];
}

const validRef=ref=>typeof ref==='string'&&/^[0-9a-f]{24}$/.test(ref);
const validList=list=>Array.isArray(list)&&list.length<=900&&list.every(validRef);

export async function variants(body,load,loadSource){
  const {ids,seed,skip=[],avoid=[],refs,progress,level}=body||{};
  if((level!==undefined&&!['easy','same','hard'].includes(level))||!Array.isArray(ids)||!ids.length||ids.length>20||new Set(ids).size!==ids.length||
     !ids.every(id=>typeof id==='string'&&/^[0-9a-f]{18}$/.test(id))||
     !validList(skip)||!validList(avoid)||
     (refs===undefined ? typeof seed!=='string'||!/^[0-9a-f]{16}$/.test(seed)
                       : !Array.isArray(refs)||refs.length!==ids.length||!refs.every(validRef))){
    throw Error('선택한 문항과 문제지 정보를 다시 확인해 주세요.');
  }

  let loaded=0;
  const pools=await Promise.all(ids.map(async id=>{
    const rows=await load(id);
    if(!Array.isArray(rows)||!rows.length||rows.some(row=>row?.source!==id||!validRef(row.ref))){
      throw Error('유사문제 자료를 확인할 수 없어요. 다시 골라 주세요.');
    }
    const result=rows.some(row=>row.tier) ? levelPool(rows,null,level??'same') :
      level ? levelPool(rows,await loadSource(id),level) : {pool:rows,preferred:rows.length};
    progress?.(++loaded,ids.length);
    return result;
  }));

  const used=new Set([...skip,...avoid]);
  return pools.map(({pool:rows,preferred},i)=>{
    const available=rows.filter(row=>!used.has(row.ref));
    const first=rows.slice(0,preferred).filter(row=>!used.has(row.ref));
    const item=refs ? available.find(row=>row.ref===refs[i]) : pick(first.length?first:available,seed,ids[i]);
    if(!item){
      if(refs)throw Error('문제와 답지 버전이 달라요. 다시 만들어 주세요.');
      // batch.js retries with visible refs only when recent variants run out.
      return null;
    }
    const {source,ref,kind,prompt,visual,version}=item;
    used.add(ref);
    const canSwap=item.canSwap&&rows.some(row=>row.ref!==ref);
    const question={source,ref,kind,canSwap,prompt,visual,version};
    if(body.key===true||body.teacher===true){
      const {answer,solution,solpic}=item;
      return {...question,answer,solution,solpic};
    }
    return question;
  });
}
