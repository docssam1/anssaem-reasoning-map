import {introRows,introVolumes,introPath} from './fields_intro.js';
import {fieldsRows} from './fields_lessons.js';
import {cover} from './covers.js';
import {drawVisual} from './visual.js?v=fb463';
export function introHome(host){
 host.innerHTML=`<section class="fb-landing fi-home"><a class="hub-back" href="#series/fields">← 필즈 전체 과정</a>
  <h1>필즈 입문 <em>어드바이저</em></h1><p>공부할 책을 골라 보세요. 문제마다 손필기 풀이와 연결된 개념을 볼 수 있어요.</p>
  <nav class="fb-banners" aria-label="교재 선택">${introVolumes.map(v=>`<a class="fb-${v.slug}" href="#fields-intro/${v.slug}"><strong>필즈 입문 <b>${v.label}</b></strong>
  <span>${v.areas.join(' · ')}</span>${cover(v.art)}<em>${introRows.filter(r=>r.volume===v.slug).length}문항 보기 →</em></a>`).join('')}</nav>
  <a class="fb-bank" href="#bank/fields-intro">필즈 입문 문제은행 ↗</a></section>`;
}
// One reviewed path per exercise. Derive the reverse index from the same paths.
const sum='초등 2학년 1학기 · 덧셈과 뺄셈',times='초등 2학년 2학기 · 곱셈구구',
 shape='초등 3학년 1학기 · 평면도형',triangle='초등 4학년 2학기 · 삼각형',
 reverse=['l39b','c5cd8f5d7f2cd20c71',sum,'마지막 계산부터 되돌릴 수 있나요?'],
 transfer=['l42b','0571a0ab2a361a6fc3',sum,'주고받기 전과 후의 전체 개수는 어떻게 될까요?','8f9176e92107333bce'],
 dot=['m89b','0d4c69635fe57f62fa',shape,'세 점이 한 직선 위에 있으면 삼각형을 만들 수 있을까요?'],
 squareSchool='초등 4학년 2학기 · 사각형',
 magic='26f93f57f787aa5f03',manyMagic='8fe9111544d6360444',star='852d509e01c16ecaf9',
 corners='d653f44d1c4ad92dd9',ring='0ef8ec305db32e5412',arrange='5e340bb15e5e938ed3',triSum='fb32d3020509864082',
 mesh='bedf23aa0c8198c1a8',triCount='daeb0ad8094893eabd',countB='28e48821db938165e6',
 quadB='617097df3b454312fa',rectB='66c907de4ad2cc51bd',
 links={
 M01:['l19a',magic,sum,'가운데를 사이에 둔 두 칸의 합은 얼마여야 할까요?',ring],
 M02:['l99a',star,sum,'가운데 수를 빼고 양 끝의 수를 짝지을 수 있나요?',ring],
 M03:['l99a',star,sum,'가장 작은 수와 가장 큰 수부터 짝지어 봤나요?',ring],
 M04:['l38b',star,sum,'모서리 칸을 가려도 두 줄의 합이 같을까요?',arrange],
 M05:['l19a',magic,sum,'대각선과 세로줄이 함께 쓰는 한 칸을 찾았나요?',ring],
 M06:['l19a',magic,sum,'두 줄에서 똑같이 빼도 되는 칸은 어디일까요?',ring],
 M08:['l99a',star,sum,'세 쌍의 합이 모두 같아지는지 확인했나요?',arrange],
 M09:['l35a',magic,sum,'세 수를 모두 아는 줄부터 찾았나요?',ring],
 M10:['l38b',star,sum,'가로와 세로에서 함께 쓰는 수를 찾았나요?',ring],
 M11:['l19a',magic,sum,'두 대각선에서 공통으로 쓰는 칸은 어디인가요?',arrange],
 M12:['l99a',corners,sum,'두 번씩 쓴 수가 꼭짓점에 놓이는 이유를 설명할 수 있나요?',triSum],
 M13:['l99a',corners,sum,'두 줄이 만나는 자리에 어떤 수를 넣을까요?',triSum],
 M14:['l38b','197a6dc5fdae403193',sum,'겹친 부분의 수를 어느 원에서 세나요?',arrange],
 M15:['l99a',corners,sum,'세 삼각형에서 4를 모두 빼고 비교해 보았나요?',triSum],
 M16:['l38b','197a6dc5fdae403193',sum,'원 위와 한 줄에 공통으로 놓인 두 수가 보이나요?',ring],
 M17:['l19a',manyMagic,sum,'합이 큰 두 줄은 어느 칸에서 만날까요?',ring],
 M18:['l35a',manyMagic,sum,'0을 넣는 경우를 빠뜨리지 않았나요?'],
 G01:['m88b',mesh,shape,'같은 칸 수로 가로와 세로 모양을 모두 찾았나요?',quadB],
 G03:['m89b','d0d01d3e4996a3a127',shape,'안쪽과 바깥쪽 네모를 따로 살펴보았나요?',countB],
 G04:['m88b',mesh,squareSchool,'색이 달라도 네 변이 곧게 이어지나요?',rectB],
 G05:['m85b','928c971b955fbc3f95',squareSchool,'윗줄과 아랫줄에서 점을 몇 개씩 고를까요?',quadB],
 G08:['m88b',mesh,shape,'위아래의 선이 끊긴 곳을 확인했나요?',rectB],
 G09:['m89b',triCount,triangle,'대각선 위와 아래를 나누어 세었나요?',countB],
 G10:['m81a','702593de87f13dade9',triangle,'한 줄에서 세 점을 모두 고르면 어떻게 될까요?',countB],
 G11:['m89b','321c4a72c97f7e589a',shape,'두 조각과 세 조각으로 만든 사각형을 모두 찾았나요?',countB],
 G12:['m88b','7cc264be5e5f090d15',squareSchool,'하트 칸을 포함한 채 얼마나 넓힐 수 있나요?',rectB],
 G13:['m91a','99c64da26ff1a75139',triangle,'거꾸로 놓인 큰 삼각형은 몇 개인가요?','93361aaa7c4efb61b3'],
 G14:['m91a','6706afd9c9a027e250',triangle,'같은 모양을 돌려 가며 모두 찾았나요?',countB],
 G18:['m85b','d77a79df0fb479a5ff',squareSchool,'각 꼭짓점을 두 번씩 세지 않았나요?',quadB],
 G19:['m89b','321c4a72c97f7e589a',shape,'이웃한 두 조각을 붙이면 언제 삼각형이 되나요?',rectB],
 '6c31b':['l19a','26f93f57f787aa5f03',sum,'가로줄과 세로줄에서 겹치는 수를 찾을 수 있나요?'],
 '80a53':['l53b','7e6bcecd72cf47e828',times,'두 곱셈식에 함께 들어가는 수를 찾을 수 있나요?'],
 '3f181':['l53b','9f5174a12a199152b8',times,'곱이 같은 두 수의 짝을 빠짐없이 찾았나요?'],
 '2567a':['l53b','1fa5c58a85a5ded3c5',times,'순서를 바꾸어도 식이 그대로인 경우를 찾았나요?'],
 '6cff5':['l51a','e0d4717a70b613d387','초등 4학년 1학기 · 규칙 찾기','이웃한 두 수를 더하면 어느 칸에 들어갈까요?'],
 'a1fa5':['m89b','d0d01d3e4996a3a127',shape,'작은 삼각형을 합쳐 만든 큰 삼각형도 세었나요?','28e48821db938165e6'],
 '5a7ab':dot,'113cf':dot,
 'c65a6':['m89b','99c64da26ff1a75139',triangle,'기울어진 모양도 세 변의 길이가 같은지 확인했나요?','93361aaa7c4efb61b3'],
 'd1f4f':['m88b','bedf23aa0c8198c1a8','초등 4학년 2학기 · 사각형','비스듬한 선을 한 변으로 쓰는 사각형도 있나요?'],
 '91ff2':['m88b','d77a79df0fb479a5ff',shape,'기울어져 있어도 네 각은 모두 직각인가요?','726e2daecd2aaf0bff'],
 '001':reverse,'002':reverse,'003':reverse,'004':transfer,'005':transfer,'006':transfer,'007':reverse,
 '008':['l55b',reverse[1],times,'가로선을 거꾸로 건널 때 어떤 계산을 해야 할까요?'],
 '009':transfer,'010':['l55b','31df2a49231052b893',sum,'하루 동안 실제로 늘어난 돈은 얼마인가요?'],
 '011':transfer,'012':transfer,'013':['l42b','127ef0cc176028ccd2','초등 3학년 1학기 · 나눗셈','반을 주면 처음의 얼마만큼 남을까요?','f2e24d355be305a75b'],
 '014':reverse,'015':transfer,'016':['l55b','31df2a49231052b893','초등 3학년 1학기 · 나눗셈','두 배로 만들고 뺀 일을 어떤 순서로 되돌려야 할까요?']
};
export const routesById=new Map();
for(const row of introRows){
 const path=links[row.code]||introPath(row.id);
 if(!path)continue;
 const [before,after,school,ask,related]=path;
 const base=fieldsRows.find(r=>r.code===before);
 if(!base)continue;
 for(const target of new Set([after,...row.connected])){
  const route={ids:[base.id,row.id,target],school,ask,related,row};
  for(const id of [...route.ids,related].filter(Boolean)){
   if(!routesById.has(id))routesById.set(id,[]);
   routesById.get(id).push(route);
  }
 }
}
export function connectIntro(app,id,api){
 const options=routesById.get(id);
 if(!options)return;
 const root=app.querySelector('.fb-reader-actions')||app.querySelector('.lesson-identity,.player-top');
 if(!root)return;
 const open=document.createElement('button');
 open.className='fi-map-link';open.textContent=options[0].row.id===id?'계통도':'필즈 입문 연결';
 root.append(open);
 open.onclick=()=>{
  app.querySelector('#study')?.dispatchEvent(new Event('stop-lesson'));
  const modal=document.createElement('dialog');
  modal.className='fi-path';modal.setAttribute('aria-label','사고력 계통도');
  modal.innerHTML=`<header><h2>사고력 계통도</h2><button>닫기</button></header>
    <select aria-label="연결된 문제 경로"></select><h3></h3><section></section><footer></footer><article aria-live="polite"></article>`;
  app.append(modal);modal.onclose=()=>modal.remove();
  modal.querySelector('button').onclick=()=>modal.close();
  const choose=modal.querySelector('select');
  options.forEach(({row:r},i)=>choose.add(new Option(`${r.book} · ${r.page}쪽 ${r.number} · ${r.caption}`,i)));
  choose.hidden=options.length<2;
  if(!choose.hidden)options.forEach(async({ids},i)=>{
   try{
    const {row:r}=await api('/api/item?id='+ids[2]);
    if(choose.isConnected)choose.options[i].text+=' → '+r.page+'쪽 '+r.number+' '+r.caption;
   }catch{}
  });
  let version=0;
  async function show({ids,school,ask,related}){
   const rev=++version;
   const group=modal.querySelector('section'),foot=modal.querySelector('footer'),preview=modal.querySelector('article');
   group.replaceChildren();foot.textContent='교과 연결　'+school;preview.textContent='문제를 불러오고 있어요.';
   modal.querySelector('h3').textContent=ask;
   try{
    const items=await Promise.all([...ids,related].filter(Boolean).map(k=>api('/api/item?id='+k)));
    if(rev!==version||!modal.isConnected)return;
    function inspect(item){
      preview.replaceChildren();
      const p=document.createElement('p');p.textContent=item.prompt;
      preview.append(p);
      if(item.visual){const pic=document.createElement('div');preview.append(pic);drawVisual(pic,item.visual)}
    }
    items.forEach((item,i)=>{
      const r=item.row,card=document.createElement('a');
      card.href='#q/'+r.id;
      if(r.id===id){card.setAttribute('aria-current','true');card.onclick=e=>{e.preventDefault();modal.close()}}
      const add=(tag,txt)=>card.append(Object.assign(document.createElement(tag),{textContent:txt}));
      add('b',['먼저 확인할 개념','필즈 입문','다음에 도전할 문제','함께 풀어 보기'][i]);
      const topic=({'99c64da26ff1a75139':'크고 작은 정삼각형 세기','93361aaa7c4efb61b3':'겹쳐 있는 삼각형 세기'})[r.id];
      add('strong',topic||r.caption||r.unit);
      add('span',r.book.replace('1031 Pre','Pre 1031')+' · '+r.chapter+'단원 '+r.unit);
      add('span',r.page+'쪽 · '+r.number);
      card.onfocus=card.onmouseenter=()=>inspect(item);
      if(i===3)foot.append(card);
      else{
       if(i)group.insertAdjacentHTML('beforeend','<svg viewBox="0 0 48 28" aria-hidden="true"><path d="M0 14H40" stroke="#0c9584" stroke-width="4"/><path fill="#0c9584" d="M33 4L48 14L33 24Z"/></svg>');
       group.append(card);
      }
    });
    inspect(items.find(x=>x.row.id===id)||items[1]);
   }catch{if(rev===version)preview.textContent='연결된 문제를 불러오지 못했어요. 다시 열어 주세요.'}
  }
  choose.onchange=()=>show(options[choose.value]);modal.showModal();show(options[0]);
 };
}
