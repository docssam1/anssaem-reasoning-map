// Only use material written for the requested tier. A depleted pool must not
// silently substitute a different level, including when replacing a question.
export function levelPool(rows,doc,level){
  const graded = rows.some(row=>row.tier);
  const pool = graded ? rows.filter(row=>row.tier===level) :
    (doc.practice?.[level]||[]).map(({index})=>{
      const {item,key}=doc.modes[level+'-'+index];
      return {source:doc.row.id,ref:item.fingerprint.padEnd(24,'0'),version:rows[0].version,
        prompt:item.prompt,visual:item.visual,answer:key.answer,solution:key.solution,solpic:key.visual,
        canSwap:true,kind:'반복 생성'};
    });
  const preferred=pool.length;
  if(!graded && level==='same'){
    for(const row of rows){
      if(!pool.some(x=>x.ref===row.ref||(x.prompt===row.prompt&&x.visual===row.visual)))pool.push(row);
    }
  }
  if(pool.length<3)throw Error('선택한 난이도의 문항이 부족합니다. 다시 선택해 주세요.');
  return {pool,preferred};
}
