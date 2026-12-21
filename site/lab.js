import {typeMenu,routes} from './types.js';
import {strategies} from './strategy16.js';
import {materials,hasMaterials} from './materials.js';
import {concepts} from './olympiad.js?v=hub1';
import {lesson,picker,topics} from './concepts.js';
import {board} from './boards.js';
import {walkthrough} from './walkthrough.js?v=hub1';
import {lab as sharedLab} from './shared-lab.js';
const rad=t=>t*Math.PI/180;
export async function lab(host,slug,api,course,strategyId){
 const base=concepts.find(t=>t.slug===slug);
 const active=routes[base?.chapter]?.find(t=>t.id===strategyId);
 if(active){
  const unit=await lesson(host,{...base,typeId:active.id,slug:'example-'+base.chapter},api,course,board,walkthrough);
  if(!host.isConnected)return;
  picker(host,concepts,base.chapter);
  typeMenu(host,base,active.id);
  await materials(host,api,course,base.chapter,unit,base.chapter+active.id);
  return;
 }
 await introduction(host,slug,api,course,strategyId);
 if(host.isConnected&&base)typeMenu(host,base);
}
async function introduction(host,slug,api,course,strategyId){
 let topic=topics.find(t=>t.slug===slug);
 if(topic){
  const strategy=topic.chapter===16&&(strategies.find(t=>t.id===strategyId)||strategies[0]);
  if(strategy)topic={...topic,...strategy,name:topic.name,strategyName:strategy.name};
  const unit=await lesson(host,topic,api,course,board,walkthrough);
  if(host.isConnected){
   picker(host,concepts,topic.chapter);
   if(hasMaterials(topic.chapter))await materials(host,api,course,topic.chapter,unit,null,strategy);
  }
  return;
 }
 const extra=slug==='horns-22';
 if(extra)slug='coins';
 if(!['coins','animals','coins-example','angles','angles-example','pizza'].includes(slug))slug='coins';
 const animals=slug==='animals';
 const order=animals?[
  ['① 차이','학 한 마리를 거북이로 바꾸면 다리가 몇 개 늘까요?','4 − 2 = 2개'],
  ['② 우기기','서른 마리가 모두 학이라고 우겨 봐요.','30 × 2 = 60개'],
  ['③ 실제와의 차이','실제로는 다리가 100개예요. 몇 개가 더 필요할까요?','100 − 60 = 40개'],
  ['④ ③ ÷ ①','두 개씩 늘려 마흔 개를 채우면 거북이 수가 나와요.','40 ÷ 2 = 20마리']
 ]:slug==='coins-example'?[
  ['① 차이','동전 한 개를 바꾸면 얼마가 늘까요?','500 − 100 = 400원'],
  ['② 우기기','3월에 모은 31개가 모두 100원짜리라고 우겨 봐요.','31 × 100 = 3,100원'],
  ['③ 실제와의 차이','실제로 모은 돈과 얼마나 다를까요?','10,700 − 3,100 = 7,600원'],
  ['④ ③ ÷ ①','400원씩 늘렸으니 바꾼 횟수가 500원짜리 개수예요.','7,600 ÷ 400 = 19개']
 ]:null;
 await sharedLab(host,animals?'coins':slug,api,course,order);
 const heading=host.querySelector(".lab-head h1");
 if(heading)heading.textContent="개념 익히기";
 if(!host.isConnected)return;
 picker(host,concepts,slug.startsWith('angles')?4:slug==='pizza'?6:1);
 if(slug==='angles'||slug==='angles-example'){
  host.querySelector('.film')?.remove();
  walkthrough(host,slug);
  return materials(host,api,course,4,null,slug==='angles-example'?'4y1':null);
 }
 if(slug==='pizza'){
  host.querySelector('.film')?.remove();
  fractionLesson(host);
  walkthrough(host,slug);
  return materials(host,api,course,6);
 }
 const apply=slug==='coins-example';
   const nav=document.createElement('nav');
   nav.className='horn-nav';
   nav.setAttribute('aria-label','우기기 수업');
   nav.innerHTML=['뿔 16개','뿔 22개 연습','학과 거북이','동전 문제'].map((label,i)=>
     `<a href="#lab/${['coins','horns-22','animals','coins-example'][i]}" ${i===(apply?3:animals?2:extra?1:0)?'aria-current="page"':''}>${label}</a>`).join('');
   host.querySelector('.lab-head').after(nav);
   walkthrough(host,extra?'horns-22':slug,!apply&&!animals?hornLesson(host,extra?22:16):null);
   if(slug==='coins'&&!extra)await materials(host,api,course,1);
 }

// Each figure rotates around its own centre, keeping all ten faces countable.
function hornScene(canvas,three,yaw,pitch,growth){
 const ctx=canvas.getContext('2d');
 if(canvas.width!==1280){canvas.width=1280;canvas.height=780}
 ctx.setTransform(2,0,0,2,0,0);
 ctx.clearRect(0,0,640,390);
 const a=rad(yaw),b=rad(pitch);
 for(let i=0;i<10;i++){
   const x=76+i%5*122,y=112+Math.floor(i/5)*185;
   const changed=three.has(i),parts=[];
   function project(X,Y,Z){
     const z=Z*Math.cos(a)-X*Math.sin(a);
     return [x+X*Math.cos(a)+Z*Math.sin(a),y+Y*Math.cos(b)-z*Math.sin(b),z*Math.cos(b)+Y*Math.sin(b)];
   }
   function ball(X,Y,Z,r,colors){
     const [u,v,d]=project(X,Y,Z);
     parts.push([d,()=>{
       const g=ctx.createRadialGradient(u-r*.35,v-r*.48,r*.04,u,v,r);
       colors.forEach((c,j)=>g.addColorStop(j/(colors.length-1),c));
       ctx.fillStyle=g;ctx.beginPath();ctx.arc(u,v,r,0,2*Math.PI);ctx.fill();
     }]);
   }
   function horn(side,size){
     if(size<=0)return;
     const at=(h,t)=>project(side*(24+h*9)+(1-h/size)*10*Math.cos(t),
        (side?-28:-35)-h*36,5+(1-h/size)*10*Math.sin(t));
     const tip=at(size,0);
     for(let j=0;j<32;j++){
       const t=j*Math.PI/16,p=at(0,t),q=at(0,t+Math.PI/16);
       const light=57+22*Math.cos(t-2.2-a);
       parts.push([(p[2]+q[2]+tip[2])/3+7,()=>{
         ctx.fillStyle=ctx.strokeStyle='hsl('+(side?339:41)+' 96% '+light+'%)';
         ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...p.slice(0,2));ctx.lineTo(...q.slice(0,2));
         ctx.lineTo(...tip.slice(0,2));ctx.closePath();ctx.fill();ctx.stroke();
       }]);
     }
   }
   ctx.fillStyle='#24496b21';ctx.beginPath();ctx.ellipse(x,y+57,43,8,0,0,2*Math.PI);ctx.fill();
   const skin=changed?['#e3d6ff','#ac8af2','#7141bd']:['#c3ffeb','#51d5bb','#088380'];
   ball(0,0,0,44,skin);
   const ink=['#39405a','#141534'];
   for(const s of [-1,1]){
     ball(s*43,1,-5,10,skin);ball(s*19,43,0,13,skin);
     ball(s*15,0,41,6,ink);ball(s*15-1, -2,46,2,['white','white']);
     ball(s*25,10,34,5,['#ffb2af','#fa838b']);
     if(changed)horn(s,growth.get(i)??1);
   }
   horn(0,1);
   for(let j=-5;j<=5;j++)ball(j*1.5,15-j*j*.16,42,1.7,ink);
   parts.sort(([p],[q])=>p-q).forEach(([,paint])=>paint());
 }
}

function hornLesson(host,target){
 const need=target-10,changed=need/2,leftCount=10-changed;
 const $=s=>host.querySelector(s),model=$('.model'),guide=$('.guide');
 const stages=['그림','표','우기기','식'];
 const titles=['뿔을 두 개씩 더 그려 볼까요?','한 마리씩 바꿔 볼까요?','한 마리의 뿔 수부터 비교해요','두 식에서 같은 부분을 지워요'];
 const descriptions=[
   '처음에는 모두 뿔이 한 개예요. 도깨비를 눌러 뿔이 세 개가 되게 해 보세요. 한 번 더 누르면 돌아와요.',
   `한 마리를 바꾸면 뿔이 두 개 늘어요. 뿔이 ${target}개가 되는 줄을 찾아보세요.`,
   '한 마리를 바꿀 때마다 뿔이 몇 개씩 늘까요?',
   '○는 뿔이 한 개인 도깨비 수, △는 뿔이 세 개인 도깨비 수예요. 아래 식에는 △가 몇 개 더 있나요?'
 ];
 const three=new Set(),growth=new Map();
 let step=0,yaw=0,frame,phase=0;
 model.innerHTML=`<div class="tools"><strong>도깨비 10마리 · 뿔 ${target}개</strong><button class="reset">처음부터 ↺</button></div>
 <p class="horn-question">뿔이 한 개인 도깨비와 세 개인 도깨비가 있어요.<br>뿔이 한 개인 도깨비는 몇 마리일까요?</p>
 <div class="horn-board"><canvas aria-hidden="true"></canvas><div class="horn-grid"></div></div>
 <div class="model-data" aria-live="polite"></div>
 <div class="horn-controls"><button>한 마리 되돌리기</button><button>한 마리 바꾸기</button></div>
 <div class="rotate"><button aria-label="왼쪽으로 회전">↶</button>돌려 보기<button aria-label="오른쪽으로 회전">↷</button><button>정면</button></div>`;
 guide.innerHTML=`<div class="horn-tabs"></div><div aria-live="polite"><h2></h2><p></p><div class="horn-math"></div></div>
 <div class="horn-detail"></div><div class="lab-actions"><button>이전</button><button>다음 →</button></div>`;
 const canvas=$('canvas'),buttons=(selector)=>[...host.querySelectorAll(selector+' button')];
 const [minus,plus]=buttons('.horn-controls'),[prev,next]=buttons('.lab-actions');
 const paint=()=>hornScene(canvas,three,yaw,0,growth);
 function animate(ids){
   cancelAnimationFrame(frame);growth.clear();
   if(!ids.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return paint();
   const start=performance.now();
   function tick(now){
     if(!canvas.isConnected)return;
     ids.forEach((id,j)=>growth.set(id,Math.min(1,Math.max(0,(now-start-j*85)/260))));
     paint();
     if(now-start<260+85*(ids.length-1))frame=requestAnimationFrame(tick);
   }
   tick(start);
 }
 function choose(i){
   if(step>1)return;
   const add=!three.has(i);
   if(add)three.add(i);else three.delete(i);
   update();animate(add?[i]:[]);
 }
 for(let i=0;i<10;i++){
   const btn=document.createElement('button');
   btn.onclick=()=>choose(i);
   $('.horn-grid').append(btn);
 }
 const figures=buttons('.horn-grid');
 minus.onclick=()=>choose([...three].pop());
 plus.onclick=()=>choose(figures.findIndex((_,i)=>!three.has(i)));
 stages.forEach((name,i)=>{
   const btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>show(i);$('.horn-tabs').append(btn);
 });
 function update(){
   const count=three.size,total=10+2*count,diff=target-total;
   figures.forEach((btn,i)=>{
     btn.disabled=step>1;btn.setAttribute('aria-pressed',three.has(i));
     btn.setAttribute('aria-label',(i+1)+'번째 도깨비, 뿔 '+(three.has(i)?3:1)+'개');
   });
   $('.model-data').textContent=(step===3&&phase<2?'처음 가정 · ':'')+`뿔 1개짜리 ${10-count}마리 · 3개짜리 ${count}마리 ｜ 뿔 ${total}개`;
   minus.disabled=!count;plus.disabled=count===10;
   if(step>=2)next.textContent=step===2?(phase<3?'다음 단계 →':'식으로 보기 →'):(phase<2?'다음 단계 →':'학과 거북이로 연습하기 →');
   const detail=$('.horn-detail'),math=$('.horn-math');
   const answer=`뿔이 세 개인 도깨비는 ${changed}마리예요. 뿔이 한 개인 도깨비는 10 − ${changed} = ${leftCount}마리예요.`;
   if(step<2){
     math.textContent=diff?(diff>0?diff+'개 더 필요해요.':-diff+'개가 많아요.'):`딱 ${target}개예요!  ${leftCount} + 3 × ${changed} = ${target}`;
     if(!step)detail.textContent=diff?`처음 10개에서 ${2*count}개 늘었어요.\n10 + 2 × ${count} = ${total}`:answer;
     else{
       detail.innerHTML='<table><thead><tr><th>뿔 1개</th><th>뿔 3개</th><th>뿔의 합</th></tr></thead><tbody>'+
         Array.from({length:11},(_,j)=>`<tr class="${j===count?'current':''}"><td>${10-j}마리</td><td>${j}마리</td><td><button aria-label="뿔 ${10+j*2}개로 바꾸기">${10+j*2}개</button></td></tr>`).join('')+'</tbody></table>';
       buttons('.horn-detail').forEach((btn,j)=>btn.onclick=()=>{setCount(j);buttons('.horn-detail')[j].focus({preventScroll:true})});
     }
     return;
   }
   if(step===2){
     const phases=[
       ['① 차이','한 마리를 바꾸면 뿔이 두 개 늘어요.','3 − 1 = 2개'],
       ['② 우기기','모두 뿔이 한 개라고 우겨 볼까요?','10 × 1 = 10개'],
       ['③ 실제와의 차이',`실제 뿔은 ${target}개예요. 몇 개가 모자라나요?`,`${target} − 10 = ${need}개`],
       ['④ ③ ÷ ①',`한 마리를 바꾸면 뿔이 두 개 늘어요. 모자란 ${need}개를 채우려면 몇 마리를 바꿔야 할까요?`,`${need} ÷ 2 = ${changed}마리`]
     ];
     const [title,copy,formula]=phases[phase];
     $('h2').textContent=title;$('.guide [aria-live] p').textContent=copy;
     math.textContent=formula;detail.textContent=phase===3?answer:'';
     if(phase<3){
       const reveal=document.createElement('button');reveal.textContent=phases[phase+1][0]+' →';
       reveal.onclick=()=>{phase++;setCount(phase===3?changed:0)};
       detail.append(reveal);
     }
     return;
   }
   math.innerHTML=
     `<div class="horn-equations ${phase?'cancelled':''}"><div><span>○ + △</span> = 10</div><div><span>○ + △</span> + △ + △ = ${target}</div></div>`+
     (phase?`△ + △ = ${target} − 10 = ${need}`:'');
   detail.textContent=phase===2?`△ = ${need} ÷ 2 = ${changed}\n`+answer:
     (phase===1?`같은 수 두 개를 더하면 ${need}예요. △ 하나는 얼마일까요?`:'');
   if(phase<2){
     const reveal=document.createElement('button');
     reveal.textContent=phase?'그림으로 확인하기':'같은 부분 지우기';
     reveal.onclick=()=>{phase++;setCount(phase===2?changed:0)};
     detail.append(reveal);
   }
 }
 function setCount(n){
   const added=[],old=new Set(three);three.clear();
   for(let i=0;i<n;i++){three.add(i);if(!old.has(i))added.push(i)}
   update();animate(added);
 }
 function show(i){
   const keep=step===0&&i===1;
   step=i;phase=0;
   buttons('.horn-tabs').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
   $('h2').textContent=titles[i];$('.guide [aria-live] p').textContent=descriptions[i];
   $('.horn-controls').hidden=i>1;prev.disabled=!i;
   next.textContent=['표로 보기 →','우기기로 풀기 →','식으로 보기 →','학과 거북이로 연습하기 →'][i];
   if(target===22){
     $('.film').href='https://www.youtube.com/watch?v=KWYHUlxf4Rc&t='+[9,88,312,467][i]+'s';
     $('.film').textContent=stages[i]+' 강의 보기 ↗';
   }
   if(keep)update();else setCount(i===2?1:0);
 }
 prev.onclick=()=>{if(phase){phase--;setCount(step===2&&!phase?1:0)}else show(step-1)};
 next.onclick=()=>{
   if(step===2&&phase<3||step===3&&phase<2){$('.horn-detail button').click();return}
   if(step===3)location.hash='lab/animals';else show(step+1)};
 $('.reset').onclick=()=>{yaw=0;show(0)};
 const [left,right,front]=buttons('.rotate');
 left.onclick=()=>{yaw=Math.max(-38,yaw-19);paint()};
 right.onclick=()=>{yaw=Math.min(38,yaw+19);paint()};
 front.onclick=()=>{yaw=0;paint()};
 show(0);
 return (i,n,p)=>{
   if(step!==i||(!i&&!n))show(i);
   phase=p;setCount(n);
 };
}

// Reuse the shared pizza's camera, slider and four cuts. Keep the follow-up
// diagrams local to this course so the original study viewer is unchanged.
function fractionLesson(host){
 const $=s=>host.querySelector(s),rail=$('.lab-progress'),model=$('.model');
 const cuts=Array.from(rail.children,b=>b.onclick);
 const extra=[
  ['엇갈려 곱해 볼까요?','분모를 8로 맞추면 두 분자 모두 4가 돼요. 그림에서 같은 색끼리 곱해 보세요.','1 × 4 = 2 × 2 = 4'],
  ['빈칸에 어떤 자연수가 들어갈까요?','분모를 35로 맞춰요. □에 2를 넣으면 14칸, 3을 넣으면 21칸이에요. 20칸보다 적어야 해요.','7 × □ < 20 → 1, 2'],
  ['직사각형을 나눠 봐요','세로가 2인 직사각형을 가로가 가인 부분과 3인 부분으로 나눠요. 두 넓이를 더하면 처음 넓이와 같아요.','2 × (가 + 3) = 2 × 가 + 6']
 ];
 const art=document.createElement('div');
 art.className='board';art.setAttribute('role','img');$('canvas').after(art);
 rail.classList.add('fraction-tabs');
 const [prev,next]=host.querySelectorAll('.lab-actions button');
 const tabs=[...Array.from(rail.children,b=>b.getAttribute('aria-label')),...extra.map(e=>e[0])].map((title,i)=>{
  const btn=document.createElement('button');btn.setAttribute('aria-label',title);
  btn.onclick=()=>show(i);return btn;
 });
 let step=0;
 function show(i){
  step=i;
  const drawing=i>=cuts.length;
  model.classList.toggle('fraction-drawing',drawing);art.hidden=!drawing;
  // The shared viewer rebuilds its buttons on each cut. Stop any running
  // rotation before showing a diagram, and keep its private controls offscreen.
  if(!drawing||!art.childElementCount)cuts[drawing?3:i]();
  if(drawing){
   const [title,copy,math]=extra[i-cuts.length];
   $('h2').textContent=title;$('.guide [aria-live] p').textContent=copy;$('.formula').textContent=math;
   $('.tools strong').textContent=['같은 크기의 분수','분수의 크기 비교','직사각형의 넓이'][i-cuts.length];
   art.innerHTML=board(6,i);art.setAttribute('aria-label',title+' '+math);
   $('.model-data').textContent=['분모를 8로 맞추면 둘 다 4/8','한 줄에 35칸씩 있어요.','왼쪽 넓이 + 오른쪽 넓이'][i-cuts.length];
  }else{
   art.replaceChildren();$('.tools strong').textContent='피자 한 판';
  }
  if(rail.firstChild!==tabs[0])rail.replaceChildren(...tabs);
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  if($('.playbar span')&&!host.classList.contains('explaining')){
   $('.playbar span').textContent=(i+1)+' / '+tabs.length;
   $('.playbar progress').value=(i+1)/tabs.length;
  }
  prev.disabled=!i;next.textContent=i===tabs.length-1?'핵심문제 1 →':'다음 단계 →';
 }
 prev.onclick=()=>show(step-1);
 next.onclick=()=>{
  if(step<tabs.length-1)show(step+1);
  else location.hash='lab/pizza/c1';
 };
 $('.reset').onclick=()=>show(0);
 show(0);
}
