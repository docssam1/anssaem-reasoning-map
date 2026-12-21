export function routeArt(){
 return `<svg class="gm-traces" viewBox="0 0 1440 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g fill="none" stroke-linecap="round">
   <path stroke="#36d3b8" stroke-width="5" d="M-85 538 Q65 548 65 398 V243 Q65 100 0 100 H-20"/>
   <path stroke="#ffba3e" stroke-width="6" d="M480 -70 Q487 55 743 55 T945 -55"/>
   <path stroke="#ab8afb" stroke-width="6" d="M1510 130 Q1350 130 1350 275 V456 Q1350 584 1530 584"/>
   <path stroke="#42a4ff" stroke-width="3" d="M1465 76 C1150 66 1480 533 1160 710"/>
  </g>
  <g stroke="#fff" stroke-width="4"><circle cx="65" cy="339" r="10" fill="#18c8a0"/><circle cx="1350" cy="313" r="11" fill="#9f74ef"/><circle cx="706" cy="55" r="10" fill="#ffa81b"/></g>
 </svg>`;
}
const paths=[
 ['수와 숫자 구별하기','필즈 베이직 상 · 22쪽 대표문제 1','56fa08cf544376ca12','1부터 15까지 수 카드는 15장이에요. 카드에 적힌 숫자도 15개일까요?'],
 ['자리별로 세기','필즈 베이직 상 · 24쪽 대표문제 2','5e58ecf8ba24d433e9','1부터 40까지 쓸 때 숫자 3은 몇 번 나올까요? 십의 자리와 일의 자리를 따로 세어 보세요.'],
 ['세 자리 수로 넓히기','3% 올림피아드 1과정 · 14쪽 특강탐구문제 2','18db54e2e16903822f','300부터 550까지 쓸 때 숫자 4와 5는 각각 몇 번 나올까요?']
];
const feedback=[
 '33이라는 수는 하나예요. 이 수를 쓰려면 숫자 3이 두 개 필요해요. 수와 숫자가 어떻게 다른지 살펴보세요.',
 '맞아요. 십의 자리에 한 번, 일의 자리에 한 번 써요. 이제 1부터 40까지 범위를 넓혀 볼까요?',
 '33을 손으로 쓰면서 3을 쓸 때마다 동그라미를 그려 보세요. 동그라미 두 개가 생기죠?'
];
export function addIntro(host,home=false){
 const intro=document.createElement('section');
 intro.className='gm-intro';
 intro.setAttribute('aria-labelledby','gm-question');
 intro.innerHTML=`${routeArt()}<div class="gm-inner">
  <div class="gm-head">
   <div><p class="gm-over">사고력 계통맵으로 진단하기</p>
   <h2 id="gm-question">같은 문제에서<br>왜 또 막힐까요?</h2>
   <p>“3이 들어간 수를 세었니? 3을 쓴 횟수를 세었니?”</p>
   <p>아이의 대답을 듣고, 어디서부터 다시 살펴볼지 정해 보세요. 아래 지도에서 먼저 배운 개념을 짚고 다른 교재의 응용문제까지 풀어 보세요.</p></div>
   <div class="gm-example">
    <div class="gm-number" aria-label="33"><span>3</span><span>3</span></div>
    <div><strong id="gm-prompt">33을 쓸 때 숫자 3을 몇 번 썼나요?</strong>
    <div role="group" aria-labelledby="gm-prompt" class="gm-options">${['한 번','두 번','잘 모르겠어요'].map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('')}</div>
    <p class="gm-feedback" aria-live="polite">답을 고르면 아래 지도에 다시 볼 문제가 표시돼요.</p></div>
   </div>
  </div>
  <nav class="gm-path" aria-label="수와 숫자 학습 순서">${paths.map(([name,book,id,question],i)=>`<a href="#q/${id}/solve">
   <i aria-hidden="true"></i><small>${['먼저 확인할 개념','지금 풀 문제','다음 도전'][i]}</small>
   <strong>${name} <span aria-hidden="true">↗</span></strong><p>${question}</p><b>${book}</b></a>`).join('')}</nav>
  <div class="gm-connection"><span>함께 볼 교과 단원</span> 초등 2학년 2학기 · 6. 규칙 찾기
   <a href="#q/18db54e2e16903822f/map">3% 올림피아드 계통맵 열기 →</a></div>
 </div>
 <div class="gm-tools"><div class="gm-inner">
  <h2>막힌 곳을 찾았다면,<br>이번에는 혼자 풀 수 있게</h2>
  <div class="gm-guide">
   <article><span aria-hidden="true">✎</span><h3>그림 위에서 한 단계씩</h3><p>색종이를 펼치면 잘라 낸 자리는 어디로 갈까요? 독쌤의 목소리와 손필기를 따라가다 잠깐 멈추고, 아이가 다음 선을 직접 그어 보게 하세요.</p><a href="#q/fb210000000000011b/play">색종이 접기 손필기 보기 →</a></article>
   <article><span aria-hidden="true">×3</span><h3>다른 문제로 다시 확인하기</h3><p>풀이를 들은 뒤에는 비슷한 문제를 혼자 풀어 보세요. 교재에서 여러 문제를 골라 난이도와 문제당 개수를 정하면 한 장씩 뽑아 쓸 수 있는 시험지가 만들어져요.</p><a href="#fields/upper/2">수와 숫자 유사문제 만들기 →</a></article>
   <article><span aria-hidden="true">✓</span><h3>우리 아이에게 맞춘 시험지</h3><p>한 교재에서 복습할 단원을 골라 시험지에 담으세요. 아이에게 줄 문제지와 채점할 때 볼 정답·풀이를 따로 인쇄하세요.</p><a href="#bank/fields">필즈 베이직 문제은행 →</a>${home?'<a href="#bank/olympiad">3% 올림피아드 1과정 문제은행 →</a>':''}</article>
  </div>
  ${home?'<a class="gm-watch" href="#fields">필즈 베이직 소개 영상 보기 →</a>':''}
 </div></div>`;
 const spark=document.createElement('i');
 spark.className='gm-spark';
 spark.setAttribute('aria-hidden','true');
 intro.append(spark);
 const buttons=intro.querySelectorAll('.gm-options button'),nodes=intro.querySelectorAll('.gm-path a');
 buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
   const digits=intro.querySelector('.gm-number');
   digits.classList.remove('gm-counted');
   void digits.offsetWidth;
   digits.classList.add('gm-counted');
   intro.querySelector('.gm-feedback').textContent=feedback[i];
   nodes.forEach((node,j)=>{
     const current=j===(i===1?1:0);
     node.classList.toggle('gm-current',current);
     node.querySelector('small').textContent=current?'여기부터 살펴보세요':['먼저 확인할 개념','지금 풀 문제','다음 도전'][j];
   });
   if(!spark.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const origin=intro.getBoundingClientRect(),from=button.getBoundingClientRect(),to=nodes[i===1?1:0].getBoundingClientRect();
   const x=from.left+from.width/2-origin.left,y=from.bottom-origin.top;
   const end=to.left+to.width/2-origin.left,top=to.top-origin.top;
   spark.getAnimations().forEach(anim=>anim.cancel());
   spark.animate([
     {transform:`translate(${x}px,${y}px) scale(.5)`,opacity:0},
     {transform:`translate(${x}px,${y+22}px)`,opacity:1,offset:.18},
     {transform:`translate(${end}px,${top}px)`,opacity:1,offset:.8},
     {transform:`translate(${end}px,${top}px) scale(3)`,opacity:0}
   ],{duration:680,easing:'ease-in-out'});
 });
 host.append(intro);
}
