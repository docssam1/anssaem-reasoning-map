import {concepts} from './olympiad.js';
const money=n=>n.toLocaleString('ko-KR')+'원';
const rad=t=>t*Math.PI/180;
const examples=[
 [
 ['모두 작은 동전이라면?','3월에는 날마다 한 개씩 동전을 넣었어요. 우선 31개 모두 100원이라고 생각해 봐요.','31 × 100 = 3,100원'],
 ['한 개만 바꿔 봐요','100원짜리 한 개를 500원짜리로 바꾸면 동전 수는 그대로예요. 금액은 얼마나 늘어날까요?','500 − 100 = 400원'],
 ['목표 금액을 맞춰요','아래 조절 막대로 500원짜리 수를 바꿔 보세요. 10,700원을 만들려면 몇 개가 필요할까요?','10,700 − 3,100 = 7,600원'],
 ['개수와 금액을 확인해요','400원씩 늘려서 7,600원을 더하려면 19개를 바꿔야 해요. 100원짜리는 12개 남아요.','19 × 500 + 12 × 100 = 10,700원']
 ],
 [
 ['작은 정삼각형을 찾아요','정사각형 윗변이 큰 정삼각형의 밑변과 나란해요. 위에 생기는 작은 삼각형도 세 각이 모두 같아요.','180° ÷ 3 = 60°'],
 ['길이가 같은 변을 이어요','분리한 조각을 맞춰 보세요. 파란 변과 분홍 변은 모두 정사각형의 한 변과 길이가 같아요. 두 변 사이의 각을 더해요.','60° + 90° = 150°'],
 ['같은 두 밑각을 구해요','색칠한 이등변삼각형에서 150°를 빼면 두 밑각의 합은 30°예요. 반으로 나누면 한 각은 몇 도일까요?','(180° − 150°) ÷ 2 = 15°'],
 ['맞꼭지각을 찾아요','오른쪽 직각삼각형에서 15°를 뺀 각과 ㉮는 서로 마주 보는 각이에요. 두 각의 크기는 같아요.','㉮ = 90° − 15° = 75°']
 ]
];
// Concept introductions, separate from the matched worked examples.
const intro=[
 [
  ['학과 거북이가 모두 30마리예요','다리가 모두 100개래요. 우선 30마리가 전부 학이라고 우겨 볼까요? 학 한 마리에는 다리가 두 개씩 있어요.','30 × 2 = 60개'],
  ['한 마리만 바꾸면?','학 한 마리가 나가고 거북이 한 마리가 들어왔어요. 두 다리가 빠지고 네 다리가 들어오니 몇 개가 늘었나요?','4 − 2 = 2개'],
  ['표에서 규칙을 찾아요','마릿수는 그대로예요. 거북이를 한 마리씩 늘려 보세요. 다리가 100개가 되는 줄을 찾았나요?','100 − 60 = 40개'],
  ['왜 2로 나눌까요?','한 번 바꿀 때마다 다리가 두 개 늘어요. 40개를 늘리려면 20번 바꿔요. 학 10마리와 거북이 20마리의 다리를 세어 볼까요?','40 ÷ 2 = 20마리']
 ],
 [
  ['세 변이 같으면 세 각은?','정삼각형은 세 변의 길이가 같고 세 각의 크기도 같아요. 삼각형의 세 각을 더한 180°를 똑같이 나눠 봐요.','180° ÷ 3 = 60°'],
  ['한 변을 늘여 볼까요?','밑변을 오른쪽으로 길게 그어 보세요. 60°와 나란히 붙어 있는 바깥쪽 각은 몇 도일까요?','180° − 60° = 120°'],
  ['정삼각형을 반으로 접어요','꼭짓점에서 밑변에 수직인 선을 그어요. 그 선을 따라 왼쪽을 접어 보세요. 두 조각이 포개지니 꼭짓각도 반으로 나뉘어요.','60° ÷ 2 = 30°'],
  ['삼각자와 닮았죠?','30°, 60°, 90°가 있는 삼각형은 정삼각형의 절반이에요. 가장 짧은 변이 3이면 가장 긴 변인 빗변은 얼마일까요?','3 × 2 = 6']
 ],
 [
  ['피자를 똑같이 나눠요','피자 한 판을 똑같이 세 조각으로 나누었어요. 그중 두 조각을 골랐어요. 전체를 나눈 수는 분모, 고른 수는 분자예요.','3조각 중 2조각 → 2/3'],
  ['한 조각을 둘로 나누면?','고른 피자와 남은 피자를 똑같이 둘로 나눠 보세요. 조각은 많아졌는데 먹을 양도 늘었나요?','2/3 = 4/6'],
  ['몇 조각으로 나눠도 같을까요?','처음의 한 조각을 몇 등분할지 바꿔 보세요. 분모와 분자에 0보다 큰 같은 자연수를 곱하면 고른 넓이는 그대로예요.','2/3 = 4/6 = 6/9'],
  ['다시 묶어 보세요','여섯 조각 중 네 조각을 골랐어요. 두 조각씩 묶으면 세 묶음 중 두 묶음이에요. 분모와 분자를 같은 수로 나눠도 크기는 같아요.','4/6 = (4 ÷ 2)/(6 ÷ 2) = 2/3']
 ]
];
// Orthographic projection. All solids and markings share the same model coordinates.
function scene(canvas,geo,k,n,rotation,tilt,gap,kind){
 const ctx=canvas.getContext('2d'),scale=2;
 canvas.width=640*scale;canvas.height=435*scale;ctx.scale(scale,scale);
 const yaw=rad(rotation),pitch=rad(tilt);
 function project([x,y,z=0]){
   const u=x*Math.cos(yaw)+z*Math.sin(yaw),v=z*Math.cos(yaw)-x*Math.sin(yaw);
   return [320+u,(geo?290:216)+y*Math.cos(pitch)-v*Math.sin(pitch),v*Math.cos(pitch)+y*Math.sin(pitch)];
 }
 function path(vertices,fill,stroke='#263555',width=2){
   ctx.beginPath();vertices.forEach((p,i)=>{const [x,y]=project(p);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});
   if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
   if(stroke){ctx.lineJoin='round';ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function label(p,t,size=22,color='#172946'){
   const [x,y]=project(p);ctx.font='bold '+size+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
   ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeText(t,x,y);ctx.fillText(t,x,y);
 }
 function solid(top,h,face,side,stroke){
   const bottom=top.map(([x,y,z])=>[x,y,z-h]);
   top.forEach((a,i)=>{const j=(i+1)%top.length;path([a,top[j],bottom[j],bottom[i]],side,stroke,1)});
   path(top,face,stroke,2);
 }
 if(kind==='pizza'){
   const total=3*n;
   for(let i=0;i<total;i++){
     const t=-90+360*i/total,chosen=i<2*n,z=chosen?20:0;
     const rim=Array.from({length:41},(_,j)=>[175*Math.cos(rad(t+360*j/40/total)),175*Math.sin(rad(t+360*j/40/total)),z]);
     solid([[0,0,z],...rim],24,chosen?'#ffcc59':'#ffefc8','#d99044','#954416');
     path(rim,null,'#d78131',10);
   }
   for(let i=0;i<12;i++){
     const t=rad(-75+30*i),z=i<8?21:1;
     const x=115*Math.cos(t),y=115*Math.sin(t);
     path(Array.from({length:24},(_,j)=>[x+14*Math.cos(rad(j*15)),y+14*Math.sin(rad(j*15)),z]),i<8?'#ec6144':'#e6b991',null);
   }
   return;
 }
 if(kind==='animals'){
   for(let i=0;i<30;i++){
     const x=i%6*100-250,y=Math.floor(i/6)*81-156,turtle=i<n;
     const oval=(x,y,a,b,z,color)=>path(Array.from({length:28},(_,j)=>[x+a*Math.cos(rad(j*360/28)),y+b*Math.sin(rad(j*360/28)),z]),color,'#273c51',2);
     const stick=(a,b)=>path([a,b],null,'#273c51',4);
     if(turtle){
       for(const dir of [-1,1])for(const step of [-1,1])oval(x+step*17,y+dir*16,7,8,2,'#86c498');
       oval(x+29,y,10,10,7,'#99db9a');oval(x+31,y-2,1,1,8,'#243346');
       oval(x,y,26,20,8,'#449478');oval(x,y,16,12,13,'#a6da64');
     }else{
       for(const f of [-7,7]){stick([x+f,y+5,1],[x+f,y+28,1]);stick([x+f,y+28,1],[x+f+7,y+28,1])}
       oval(x-6,y,23,13,6,'white');oval(x-14,y,12,7,7,'#a7c9e4');
       stick([x+13,y,5],[x+18,y-18,5]);oval(x+20,y-17,9,8,6,'white');
       path([[x+27,y-19,6],[x+42,y-15,6],[x+27,y-13,6]],'#f49041','#273c51',1);
       oval(x+21,y-19,1,1,8,'#243346');
     }
   }
   return;
 }
 if(kind==='fold'){
   const t=rad(gap*1.8),a=[0,-245,0],m=[0,58,0],c=[303/Math.sqrt(3),58,0],l=[-c[0]*Math.cos(t),58,c[0]*Math.sin(t)];
   solid([a,m,c],7,'#afdafa','#78ace0','#244e8e');
   if(k<3)path([a,l,m],'#ffb6cebf','#c93067',3);
   if(k<2){
     label([0,-163],'60°');label([-115,34],'60°');label([115,34],'60°');
     if(k===1){path([c,[280,58,0]],null,'#c93067',4);label([206,22],'120°')}
   }else{
     path([[0,38],[20,38],[20,58]],null,'#213554',3);
     label([30,-114],'30°');label([117,30],'60°');label([45,13],'90°');
     if(k===3){label([87,86],'3');label([119,-105],'6')}
   }
   return;
 }
 if(!geo){
   const coins=Array.from({length:31},(_,i)=>{
    const x=(i%8-3.5)*70,y=(Math.floor(i/8)-1.5)*86;
    return {x,y,i,depth:project([x,y])[2]};
   }).sort((a,b)=>a.depth-b.depth);
   for(const {x,y,i} of coins){
    const gold=i<n,z=gold?23:0;
    const ring=r=>Array.from({length:40},(_,j)=>[x+r*Math.cos(j*Math.PI/20),y+r*Math.sin(j*Math.PI/20),z]);
    solid(ring(30),11,gold?'#ffda60':'#f9fdff',gold?'#d98b22':'#95aaca',gold?'#a16217':'#5f7497');
    path(ring(24),null,gold?'#e7a740':'#b7c8dc',1.6);
    label([x,y,z],gold?'500':'100',18,gold?'#9e5005':'#334f76');
   }
   return;
 }
 const h=145*Math.sqrt(3)/2,A=[0,-h-72.5],L=[-72.5,-72.5],R=[72.5,-72.5],D=[72.5,72.5],E=[-72.5,72.5],X=[72.5*h/(145+h),-72.5];
 const at=(p,z)=>[...p,z],z=gap+9;
 const half=72.5+145/Math.sqrt(3);
 solid([A,[-half,72.5],[half,72.5]].map(p=>at(p,0)),10,'#f9f5e9','#c1bdb1','#556584');
 solid([L,R,D,E].map(p=>at(p,9)),9,'#ffe1ec','#df97b1','#bf407c');
 solid([A,R,L].map(p=>at(p,z)),9,'#b8e1ff','#76a7e0','#366ac2');
 function arc(p,start,end,r,level,color){
  path(Array.from({length:33},(_,i)=>{const t=rad(start+(end-start)*i/32);return [p[0]+r*Math.cos(t),p[1]+r*Math.sin(t),level]}),null,color,4);
 }
 if(k<2){
   arc(R,180,240,31,z,'#275fd3');label([18,-99,z],'60°');
   if(k===1){
    path([at(A,z),at(R,z)],null,'#2258d4',6);path([at(R,9),at(D,9)],null,'#d92771',6);
    path([[50,-72.5,9],[50,-50,9],[72.5,-50,9]],null,'#b72967',3);label([21,-31,9],'90°');
   }
 }else{
   path([A,R,D].map(p=>at(p,10)),'#ffd4539c','#92611d',3);
   path([at(A,10),at(D,10)],null,'#b32b64',4);
   if(k===2){
    arc(R,90,240,25,10,'#b66112');label([24,-60,10],'150°');
    arc(D,255,270,58,10,'#174dad');label([105,4,10],'15°');
   }else{
    path([at(X,10),at(R,10),at(D,10)],'#baebcf','#117565',3);
    arc(X,0,75,20,10,'#047c71');arc(X,180,255,20,10,'#047c71');
    label([-23,-99,10],'㉮');label([50,-40,10],'75°',17);label([99,30,10],'15°',18);
   }
 }
}
export async function lab(host,slug,api,course,assumptionSteps=null){
 const example=(slug||'').endsWith('-example');
 const topic=concepts.find(t=>t.slug===(slug||'').replace(/-example$/,''))||concepts[0];
 const idx=concepts.indexOf(topic),geo=idx===1,apply=example&&!!topic.id;
 const kind=apply?'example':['animals','fold','pizza'][idx];
 const steps=apply?examples:intro;
 const lesson=apply?await api('/api/lesson?id='+topic.id):null;
 const units=await api('/api/units?id='+course.id);
 const unit=units.find(u=>Number(u.chapter)===topic.chapter);
 if(!host.isConnected)return;
 if(apply&&!lesson.lecture&&!document.documentElement.dataset.public)throw Error('강의와 문제의 연결을 다시 확인하고 있어요.');
 const back=topic.id?'#q/'+topic.id:'#unit/'+course.id+'/'+unit.id;
 const action=apply||!topic.id?back:'#lab/'+topic.slug+'-example';
 host.innerHTML=`<div class="lab-head"><h1>3D 개념 실험실</h1><div>${concepts.map((t,i)=>`<a href="#lab/${t.slug}" ${idx===i?'aria-current="page"':''}>${t.chapter}단원 · ${t.name}</a>`).join('')}</div></div>
 <div class="lab-stage"><section class="model">
 <div class="tools"><strong>${apply?(geo?'정삼각형과 정사각형':'동전 31개'):['학과 거북이','정삼각형','피자 한 판'][idx]}</strong><button class="reset">처음부터 ↺</button></div>
 <canvas aria-label="${topic.name} 입체 모형" tabindex="0"></canvas>
 <div class="model-data" aria-live="polite"></div>
 <label class="control">${apply?(geo?'조각 벌리기':'500원 개수'):['거북이 수','접기','한 조각을'][idx]}<input type="range" min="${idx===2?1:0}" max="${geo?100:idx===2?5:apply?31:30}"><output></output></label>
 <div class="rotate"><button aria-label="왼쪽으로 회전">↶</button>드래그해서 돌려 보세요<button aria-label="오른쪽으로 회전">↷</button><button>정면</button></div>
 </section><section class="guide"><div class="lab-progress"></div>
 <div aria-live="polite"><h2></h2><p></p><div class="formula"></div></div>
 <div class="lab-table"></div><div class="lab-actions"><button>이전</button><button>다음 단계 →</button></div></section></div>
 <div class="lab-links"><a href="${back}">${topic.chapter}단원 ${topic.id?'유제 1 · 문제와 계통도':'문제 보기'} →</a>${topic.id?`<a href="${apply?'#lab/'+topic.slug:action}">${apply?'개념으로 돌아가기':'유제에 적용하기'} →</a>`:''}<a class="film" target="_blank" rel="noopener noreferrer">강의 보기 ↗</a></div>`;
 const $=s=>host.querySelector(s),canvas=$('canvas'),input=$('input'),control=$('.control');
 if(apply&&!lesson.lecture) $('.film').remove();
 else {
 $('.film').href=apply?lesson.lecture.url:'https://www.youtube.com/watch?v='+topic.video+'&t='+topic.start+'s';
 $('.film').textContent=apply?lesson.lecture.title+' 강의 ↗':'도입 강의 0:'+String(topic.start).padStart(2,'0')+' ↗';
 }
 const [prev,next]=host.querySelectorAll('.lab-actions button');


 let k=0,n=0,rotation,tilt,gap,frame;
 const stop=()=>cancelAnimationFrame(frame);
 function animate(){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const start=performance.now(),angle=rotation,fold=kind==='fold'&&k===2;
   if(k!==0&&!fold)return;
   function move(now){
     if(!canvas.isConnected)return;
     const t=Math.min(1,(now-start)/(fold?2300:1100));
     if(fold){
       gap=Math.round(100*Math.sin(t*Math.PI/2)**2);
       input.value=gap;
       rotation=-22*Math.sin(t*Math.PI);
       tilt=16*Math.sin(t*Math.PI);
     }else rotation=angle+14*Math.sin(t*Math.PI);
     draw();
     if(t<1)frame=requestAnimationFrame(move);
   }
   frame=requestAnimationFrame(move);
 }
 function draw(){
   scene(canvas,geo,k,n,rotation,tilt,gap,kind);
   if(!apply){
     $('output').textContent=[n+'마리',gap+'%',n+'등분'][idx];
     $('.model-data').textContent=[`학 ${30-n}마리 + 거북이 ${n}마리 · 다리 ${60+2*n}개`+(n===20?' ✓':''),k===2?'왼쪽 조각을 오른쪽으로 접어 보세요.':'정면에서 각의 크기를 확인하세요.',`전체 ${n*3}조각 중 ${n*2}조각 · ${n*2}/${n*3}`][idx];
     $('.lab-table').innerHTML=!geo&&idx===0&&k>0?'<table><tr><th>학</th><th>거북이</th><th>다리</th></tr>'+[...new Set([0,1,n])].map(v=>`<tr><td>${30-v}</td><td>${v}</td><td>${60+2*v}</td></tr>`).join('')+'</table>':'';
     return;
   }
   $('output').textContent=geo?gap+'%':n+'개';
   const total=3100+400*n,diff=total-10700;
   $('.model-data').textContent=geo?(gap?'조각을 맞춰 원래 각을 확인해 보세요.':'각도는 정면에서 확인하세요.'):`100원 ${31-n}개 + 500원 ${n}개 = ${money(total)}`+(k===2?(diff?' · '+money(Math.abs(diff))+(diff>0?' 초과':' 부족'):' · 맞았어요!'):'');
 }
 function show(i){
   stop();
   k=i;
   const sequence=assumptionSteps||steps[idx];
   const [title,body,math]=sequence[i];
   $('h2').textContent=title;$('.guide [aria-live] p').textContent=body;$('.formula').textContent=math;
   $('.lab-progress').replaceChildren(...sequence.map(([title],j)=>{
     const b=document.createElement('button');b.textContent=j+1;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',j===k);b.onclick=()=>show(j);return b;
   }));
   prev.disabled=!k;next.textContent=k===3?(!apply&&topic.id?'유제에 적용하기 →':'문제 보기 →'):'다음 단계 →';
   n=[0,1,1,19][k];gap=geo&&k===0?68:0;rotation=geo?k===0?-28:0:-8;tilt=geo?k===0?22:0:27;
   if(!apply){
     n=idx===2?[1,2,3,2][k]:[0,1,2,20][k];gap=geo&&k===2?25:0;
     rotation=geo?(k===2?-16:0):0;tilt=geo?0:idx===2?33:10;
   }
   if(assumptionSteps)n=[1,0,0,apply?19:20][k];
   input.value=geo?gap:n;control.hidden=apply&&geo?k>1:k!==2;draw();animate();
 }
 input.oninput=()=>{stop();if(geo){gap=+input.value;rotation=gap&&(apply||gap<100)?-20:0;tilt=gap&&(apply||gap<100)?18:0}else n=+input.value;draw()};
 prev.onclick=()=>show(k-1);
 next.onclick=()=>{if(k===3)location.hash=action;else show(k+1)};
 $('.reset').onclick=()=>show(0);
 function rotate(dx,dy=0){stop();rotation=Math.max(-45,Math.min(45,rotation+dx));tilt=Math.max(-34,Math.min(45,tilt+dy));draw()}
 const [left,right,front]=host.querySelectorAll('.rotate button');
 left.onclick=()=>rotate(-12);right.onclick=()=>rotate(12);front.onclick=()=>{stop();rotation=tilt=0;draw()};
 canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-10:10)}};
 canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))rotate(e.movementX*.4,e.movementY*.4)};
 show(0);
}
