// A question keeps its own diagram, answer and solution. For books without
// graded sets, vary the required reasoning within that question's method.
const leads = [
  '',
  '모두 한 종류라고 가정한 뒤 그때의 합과 실제 합의 차를 구해 보자.',
  '일의 자리부터 자릿수별로 나누어 각 숫자가 몇 번 쓰였는지 세어 보자.',
  '바로 이웃한 두 수를 비교하여 늘어난 수나 줄어든 수를 먼저 찾아보자.',
  '정삼각형의 같은 길이와 60°인 각을 그림에 표시해 보자.',
  '값이 큰 것부터 개수를 하나씩 정하고 남은 금액을 적어 보자.',
  '분자와 분모가 각각 무엇을 나타내는지 먼저 표시해 보자.',
  '두 경우에서 같은 양을 표시하고 달라진 양만 비교해 보자.',
  '각 지점까지 오는 길을 바로 앞 지점별로 나누어 세어 보자.',
  '같은 양은 같은 길이의 선분으로 그려 보자.',
  '첫째와 둘째를 비교해 무엇이 얼마나 달라지는지 적어 보자.',
  '일주일이 지나면 같은 요일이 된다. 7일씩 묶고 남은 날을 세어 보자.',
  '처음 몇 단계를 차례로 적고 반복되거나 달라지는 부분을 표시해 보자.',
  '마지막 결과를 쓰고 바로 전 단계에서 한 일을 거꾸로 해 보자.',
  '한 자리 수와 두 자리 수를 쓰는 데 필요한 숫자의 개수를 따로 구해 보자.',
  '크기가 같은 각에 같은 표시를 하고 합이 180°인 각을 찾아보자.',
  '마지막 차례부터 거꾸로 생각해 유리한 경우를 표시해 보자.',
  '두 조건이 겹치는 부분과 한 조건에만 해당하는 부분을 나누어 표시해 보자.',
  '더할 수를 순서대로 적고 처음 수와 마지막 수를 짝지어 보자.',
  '서로 바꾸어도 값이 같은 것끼리 한 묶음으로 표시해 보자.',
  '가장 작은 도형부터 크기와 모양에 따라 나누어 세어 보자.',
  '평행한 두 직선에 표시하고 크기가 같은 각을 찾아보자.',
  '빈칸이 가장 적은 곳부터 주어진 수 사이의 관계를 찾아보자.',
  '주어진 수를 작은 두 수의 곱으로 나타내어 보자.',
  '한 자리씩 살펴보고 빈칸에 들어갈 수 있는 숫자를 적어 보자.',
  '두 경우를 나란히 적고 같은 양을 지우면 무엇이 남는지 살펴보자.',
  '맨 앞 숫자가 같은 수끼리 묶어 몇 개씩 있는지 세어 보자.',
  '그림에서 이미 크기를 아는 각과 크기가 같은 각을 표시해 보자.',
  '조건을 하나씩 읽고 표에서 불가능한 경우부터 지워 보자.',
  '한 시간 동안 시침과 분침이 각각 몇 도 움직이는지 생각해 보자.',
  '처음 세 묶음에 들어 있는 수의 개수와 각 묶음의 끝을 표시해 보자.',
  '같은 양을 한 묶음으로 보고 각각 몇 묶음인지 표시해 보자.',
  '어림하기 전과 후의 수를 구별하고 어느 자리에서 바뀌는지 표시해 보자.',
  '각을 구할 때 필요한 다각형의 변의 수부터 확인해 보자.',
  '상대가 다음에 할 수 있는 수를 나누어 생각해 보자.',
  '같은 기간이 지나도 두 사람의 나이 차가 그대로인 점을 이용해 보자.',
  '각 분수에서 전체로 보는 양에 밑줄을 그어 보자.'
];
function guide(chapter,prompt){
  if(chapter===1 && /배점/.test(prompt))return '먼저 맞힌 문제 수를 구하고 모두 낮은 점수의 문제라고 생각해 보자.';
  if(chapter===1 && /이기면|맞히면|뒷면/.test(prompt))return '한 번에 얻는 양과 잃는 양을 수직선에 표시해 차이를 구해 보자.';
  if(chapter===1 && /올랐|올라/.test(prompt))return '처음부터 끝까지 오르기 전의 값으로 샀다면 얼마를 내야 할지 계산해 보자.';
  if(chapter===2 && /시간|초/.test(prompt))return leads[14];
  if(chapter===3 && /두 줄|윗줄|아랫줄|각 줄/.test(prompt))return '윗줄과 아랫줄에서 이웃한 두 수의 차를 각각 구해 보자.';
  if(chapter===5 && /모두 .*바꾸/.test(prompt))return '바꾸기 전과 후의 동전 수를 종류별로 표에 적어 보자.';
  if(chapter===5 && !/원|동전|우표/.test(prompt))return '한 종류의 개수를 먼저 정해 놓고 다른 종류의 개수를 생각해 보자.';
  if(chapter===6 && /반감기|선분/.test(prompt))return leads[13];
  if(chapter===6 && /쪽수/.test(prompt))return '마주 보는 두 쪽의 쪽수는 얼마만큼 차이가 나는지 생각해 보자.';
  if(chapter===7 && /구슬|핀/.test(prompt))return '무게가 얼마나 줄었는지 구하고, 꺼낸 것을 한 묶음으로 생각해 보자.';
  if(chapter===20 && /직사각형은/.test(prompt))return '가로로 만들 수 있는 선분과 세로로 만들 수 있는 선분을 따로 세어 보자.';
  if(chapter===31 && /삼각형|∠|°/.test(prompt))return leads[27];
  if(chapter===35 && /세 사람|남매|가족|오빠/.test(prompt))return '같은 해의 나이를 한 줄에 적고 해가 바뀔 때 나이의 합이 얼마나 달라지는지 생각해 보자.';
  return leads[chapter];
}
const isFormal=prompt=>/니다\.|니까\?|시오\./.test(prompt.replaceAll('아니다.', ''));
function challenge(chapter){
  if([4,15,21,27,33].includes(chapter))return '풀이에 이용한 도형의 성질을 밝히고, 그 성질을 어디에 적용했는지 설명';
  if([8,20,26].includes(chapter))return '빠지거나 두 번 센 경우가 없음을 설명';
  if([16,34].includes(chapter))return '상대가 다른 수를 두어도 그 방법이 통하는 이유를 설명';
  if([22,24,28].includes(chapter))return '답이 주어진 조건을 모두 만족하는 이유를 설명';
  if([3,10,12,18,30].includes(chapter))return '찾은 규칙이 풀이에 어떻게 쓰였는지 식이나 그림으로 설명';
  return '답을 구한 과정을 식이나 그림으로 나타내고, 답이 문제의 조건에 맞는지 확인';
}
// Relative arithmetic load is used only among variants of a single source.
function effort(row){
  const numbers=row.prompt.replace(/(\d),(?=\d{3}(?!\d))/g,'$1').match(/\d+(?:[./]\d+)?/g)||[];
  const steps=(row.solution.match(/[×÷+=−]/g)||[]).length;
  return steps+numbers.reduce((sum,n)=>sum+(n.includes('/')||n.includes('.')?2:0)+n.replace(/0+$/,'').length,0);
}
export function levelPool(rows,doc,level){
  const chapter=Number(doc.row.chapter);
  const graded=(doc.practice?.[level]||[]).map(({index})=>{
    const {item,key}=doc.modes[level+'-'+index];
    return {source:doc.row.id,ref:item.fingerprint.padEnd(24,'0'),version:rows[0].version,
      prompt:item.prompt,visual:item.visual,answer:key.answer,solution:key.solution,solpic:key.visual,
      canSwap:true,kind:'반복 생성'};
  });
  const ranked=rows.map(row=>({row,score:effort(row)})).sort((a,b)=>a.score-b.score);
  if(level==='hard')ranked.reverse();
  if(level==='same'){
    const median=ranked[Math.floor(ranked.length/2)].score;
    ranked.sort((a,b)=>Math.abs(a.score-median)-Math.abs(b.score-median));
  }
  const pool=[...graded];
  for(const {row} of ranked){
    if(pool.some(x=>x.ref===row.ref||(x.prompt===row.prompt&&x.visual===row.visual)))continue;
    let prompt=row.prompt;
    if(level==='easy'){
      const hint=guide(chapter,prompt);
      prompt+='\n도움말　'+(isFormal(prompt)?hint.replace(/보자\./g,'봅시다.').replace('된다.', '됩니다.'):hint);
    }
    if(level==='hard')prompt+='\n'+challenge(chapter)+(isFormal(prompt)?'하시오.':'하여라.');
    pool.push({...row,prompt});
  }
  return {pool,preferred:graded.length||Math.max(1,Math.ceil(rows.length/3))};
}
