// Each cue drives the same models and calculations as the manual lesson.
const scenes={
 coins:['도깨비 10마리의 뿔은 모두 16개예요. 뿔이 한 개인 도깨비는 몇 마리일까요?',[
  [0,0,'열 마리 모두 뿔이 하나씩이라면 뿔은 열 개예요. 여섯 개가 모자라네요.'],
  [0,1,'한 마리를 바꾸면 뿔이 한 개에서 세 개로 늘어요. 두 개 더 생겼죠?'],
  [1,2,'표에서 뿔이 세 개인 도깨비가 한 마리씩 늘 때마다 뿔의 합을 봐요. 열, 열둘, 열넷, 그다음은요?'],
  [1,3,'세 마리를 바꾸면 열여섯 개예요. 한 개짜리 일곱 마리와 세 개짜리 세 마리죠.'],
  [2,1,'첫째, 차이예요. 한 마리의 뿔이 세 개와 한 개라면 둘의 차이는 두 개예요.'],
  [2,0,'둘째, 우기기예요. 모두 뿔이 하나씩이라고 우기면 열 개예요.',1],
  [2,0,'셋째, 실제와의 차이예요. 열여섯 개에서 열 개를 빼면 여섯 개가 모자라요.',2],
  [2,3,'넷째, 삼 번을 일 번으로 나눠요. 여섯 개를 두 개씩 묶으면 세 묶음이죠. 세 마리를 바꿨어요.',3],
  [3,0,'동그라미는 뿔이 한 개인 도깨비 수, 세모는 뿔이 세 개인 도깨비 수예요.'],
  [3,0,'두 식에서 같은 부분을 빼면 세모 두 개가 남아요. 두 개를 더하면 여섯이에요.',1],
  [3,3,'세모 하나는 셋이죠. 뿔이 한 개인 도깨비는 열 마리 중 일곱 마리예요.',2]
 ]],
 'horns-22':['도깨비 10마리의 뿔은 모두 22개예요. 뿔은 한 마리에 한 개 또는 세 개예요. 뿔이 한 개인 도깨비는 몇 마리일까요?',[
  [0,0,'열 마리 모두 뿔이 하나씩이라고 해 볼까요? 그럼 뿔은 열 개예요. 열두 개가 모자라네요.'],
  [0,1,'한 마리만 바꿔 볼까요? 뿔이 한 개에서 세 개로 바뀌니 두 개 늘었어요.'],
  [1,2,'표를 보세요. 뿔이 세 개인 도깨비가 한 마리 늘 때마다 뿔은 두 개씩 늘어요.'],
  [1,6,'여섯 마리를 바꾸면 뿔이 스물두 개가 돼요. 뿔이 한 개인 도깨비는 네 마리가 남아요.'],
  [2,1,'첫째, 차이예요. 뿔 세 개와 한 개의 차이는 두 개죠.'],
  [2,0,'둘째, 우기기예요. 열 마리가 모두 뿔이 한 개라고 우기면 뿔은 열 개예요.',1],
  [2,0,'셋째, 실제와의 차이예요. 스물두 개에서 열 개를 빼면 열두 개가 모자라요.',2],
  [2,6,'넷째, 삼 번을 일 번으로 나눠요. 열둘 나누기 둘은 여섯이에요. 뿔이 세 개인 도깨비가 여섯 마리니까 뿔이 한 개인 도깨비는 네 마리예요.',3],
  [3,0,'이번에는 식으로 볼까요? 동그라미는 뿔이 한 개인 도깨비 수, 세모는 세 개인 도깨비 수예요.'],
  [3,0,'위아래 식에서 같은 부분을 지우면 세모 두 개가 남아요. 이 둘을 더하면 열둘이에요.',1],
  [3,6,'세모 하나는 여섯이에요. 열 마리에서 여섯 마리를 빼면, 우리가 찾는 답은 네 마리예요.',2]
 ]],
 animals:['학과 거북이가 모두 30마리예요. 다리가 100개라면 거북이는 몇 마리일까요?',[
  [0,1,'다리 네 개와 두 개의 차이는 두 개예요.'],
  [1,0,'서른 마리가 모두 학이라고 우겨 볼까요? 다리는 예순 개예요.'],
  [2,20,'실제로는 백 개니까 마흔 개가 모자라요. 두 개씩 늘어나는 걸 보세요.'],
  [3,20,'삼 번을 일 번으로 나눠요. 마흔 나누기 둘은 스물, 거북이가 스무 마리예요.']
 ]],
 'coins-example':['3월에는 날마다 100원짜리나 500원짜리 동전을 하나씩 모았어요. 모두 10,700원이라면 500원짜리는 몇 개일까요?',[
  [0,1,'오백 원과 백 원의 차이는 사백 원이에요.'],
  [1,0,'서른한 개가 모두 백 원짜리라고 우기면 삼천백 원이에요.'],
  [2,19,'실제로 모은 만 칠백 원에서 삼천백 원을 빼면 칠천육백 원이에요.'],
  [3,19,'삼 번을 일 번으로 나눠요. 칠천육백 원을 사백 원으로 나누면 오백 원짜리는 열아홉 개예요.']
 ]],
 angles:['정삼각형의 두 변이 포개지도록 접으면 꼭짓각은 몇 도씩 나뉠까요?',[
  [0,0,'정삼각형의 세 각은 모두 같아요. 백팔십 도를 셋으로 나누면 한 각은 육십 도예요.'],
  [1,0,'밑변을 오른쪽으로 늘여 보세요. 육십 도와 합쳐서 일직선이 되는 각은 백이십 도예요.'],
  [2,100,'두 변이 포개지도록 접어요. 육십 도였던 꼭짓점의 각이 반으로 나뉘어 삼십 도가 돼요.'],
  [3,0,'정삼각형을 반으로 접으면 직각삼각형이 돼요. 짧은 변이 삼이면 그 두 배인 빗변은 육이에요.']
 ]],
 'angles-example':['정삼각형 안에 정사각형이 있어요. 그림에서 ㉮는 몇 도일까요?',[
  [0,68,'정사각형 윗변이 밑변과 나란해요. 위쪽에 생긴 작은 삼각형도 정삼각형이라서 한 각이 육십 도예요.'],
  [1,0,'같은 길이의 두 변을 찾아보세요. 두 변 사이의 각은 육십 도와 직각을 더한 백오십 도예요.'],
  [2,0,'나머지 두 각은 크기가 같아요. 삼십 도를 반으로 나누면 한 각이 십오 도예요.'],
  [3,0,'직각에서 십오 도를 빼면 칠십오 도예요. 마주 보는 각도 같으니 표시된 각도 칠십오 도예요.']
 ]],
 pizza:['피자를 더 잘게 나눠도 고른 양이 같을까요? 분수의 크기를 비교해 봐요.',[
  [0,1,'똑같이 세 조각으로 나눈 피자에서 두 조각을 골랐어요. 삼분의 이예요.'],
  [1,2,'한 조각씩 반으로 나누면 모두 여섯 조각이에요. 고른 조각은 네 조각으로 늘었지요.'],
  [2,3,'처음 조각을 세 개씩 나누면 아홉 조각 중 여섯 조각이에요. 고른 넓이는 그대로예요.'],
  [3,2,'여섯 조각을 다시 둘씩 묶어요. 세 묶음 중 두 묶음이니까 육분의 사와 삼분의 이는 크기가 같아요.'],
  [4,0,'왼쪽 위에서 오른쪽 아래로 곱하면 일 곱하기 사예요. 반대쪽은 이 곱하기 이예요. 둘 다 사니까 두 분수의 크기가 같아요.'],
  [5,0,'두 분모를 삼십오로 맞춰요. 네모에 이를 넣으면 열네 칸, 삼을 넣으면 스물한 칸이에요. 스무 칸보다 적으려면 일이나 이가 들어가요.'],
  [6,0,'직사각형을 둘로 나눠요. 세로는 둘로 같아요. 왼쪽 넓이는 이 곱하기 가, 오른쪽 넓이는 이 곱하기 삼이에요. 두 넓이를 더해요.']
 ]]
};

const voiceManifestPromise=fetch(new URL('./voice/manifest.json?v=docssam3',import.meta.url))
 .then(r=>r.ok?r.json():null).catch(()=>null);

export function walkthrough(host,slug,horn,custom){
 const scene=custom||scenes[slug];if(!scene)return;
 const [question,cues]=scene,$=s=>host.querySelector(s);
 const labels={
  animals:['① 차이','② 우기기','③ 실제와의 차이','④ ③ ÷ ①'],
  'coins-example':['① 차이','② 우기기','③ 실제와의 차이','④ ③ ÷ ①'],
  angles:['세 각','바깥 각','반으로 접기','변의 길이'],
  'angles-example':['정삼각형','변 잇기','두 밑각','맞꼭지각'],
  pizza:['세 조각','반씩','셋씩','묶기','곱하기','비교','넓이']
 }[slug];
 const rail=$('.lab-progress');
 function nameSteps(){
  if(!rail||!labels)return;
  [...rail.children].forEach((b,i)=>{
   if(b.textContent===labels[i])return;
   b.title=b.getAttribute('aria-label');b.setAttribute('aria-label',labels[i]+' · '+b.title);b.textContent=labels[i];
  });
 }
 nameSteps();
 const stepObserver=new MutationObserver(nameSteps);
 if(rail)stepObserver.observe(rail,{childList:true});
 const bar=document.createElement('div');bar.className='playbar';
 bar.innerHTML='<button class="play">▶ 자동 설명</button><progress value="0" max="1" aria-label="설명 진행률"></progress><span></span><button class="voice" aria-pressed="false">독쌤 음성 켜기</button><button class="wide" aria-pressed="false">크게 보기</button>';
 $('.lab-stage').before(bar);
 const prompt=document.createElement('div');prompt.className='scene-question';prompt.textContent=question;
 $('.guide').prepend(prompt);
 const play=$('.play'),voice=$('.voice'),wide=$('.wide'),progress=$('.playbar progress');
 const synth=window.speechSynthesis;
 let localVoice,utter,voiceAudio,voiceClips={},frame,index=-1,playing=false,ended=false,started=0,duration=0,elapsed=0,read=false,stage=-1;
 function voices(){
  localVoice=synth?.getVoices().find(v=>v.localService&&v.lang.startsWith('ko'));
  voice.hidden=!localVoice&&!Object.keys(voiceClips).length;
 }
 voiceManifestPromise.then(m=>{voiceClips=m?.clips||{};voices()});
 voices();synth?.addEventListener('voiceschanged',voices);
 function silence(){
  if(voiceAudio){voiceAudio.pause();voiceAudio.currentTime=0;voiceAudio=null}
  if(utter){utter=null;synth.cancel()}
 }
 function speakFallback(copy){
  if(!localVoice)return;
  const speech=new SpeechSynthesisUtterance(copy);
  speech.voice=localVoice;speech.lang='ko-KR';speech.rate=.98;utter=speech;
  speech.onend=speech.onerror=()=>{if(speech===utter)utter=null};
  synth.speak(speech);
 }
 function speak(){
  silence();
  if(!read||!playing)return;
  const copy=cues[index][2].replaceAll('win수','윈수'),file=voiceClips[copy];
  if(file){
   const audio=new Audio(new URL('./voice/'+file,import.meta.url));voiceAudio=audio;audio.preload='auto';
   audio.onloadedmetadata=()=>{if(audio===voiceAudio&&Number.isFinite(audio.duration))duration=Math.max(4800,audio.duration*1000)};
   audio.onended=()=>{if(audio===voiceAudio)voiceAudio=null};
   audio.onerror=()=>{if(audio===voiceAudio){voiceAudio=null;speakFallback(copy)}};
   audio.play().catch(()=>{if(audio===voiceAudio){voiceAudio=null;speakFallback(copy)}});
   return;
  }
  speakFallback(copy);
 }
 function label(){
  play.textContent=playing?'Ⅱ 일시정지':ended?'↻ 다시 듣기':index<0?'▶ 자동 설명':'▶ 이어 보기';
  if(ended&&!read)play.textContent='↻ 다시 보기';
  $('.playbar span').textContent=Math.max(1,index+1)+' / '+cues.length;
 }
 function pause(){
  if(!playing)return;
  elapsed=performance.now()-started;playing=false;cancelAnimationFrame(frame);silence();label();
 }
 function slider(value){
  const range=$('input[type=range]');if(!range)return;
  if(+range.value!==value){range.value=value;range.oninput()}
 }
 function tick(now){
  if(!host.isConnected||!playing)return;
  elapsed=now-started;
  const t=Math.min(1,elapsed/duration);
  progress.value=(index+t)/cues.length;
  const [step,target]=cues[index];
  if(slug==='unit-20'&&step===2)slider(Math.min(18,1+Math.floor(t*18)));
  if(slug==='angles'&&step===2)slider(Math.round(100*Math.min(1,t*2.5)));
  if(slug==='angles-example'&&step===0)slider(Math.round(68*(1-Math.min(1,t*1.8))));
  if(step===2&&['coins-example','animals'].includes(slug)){
   const from=cues[index-1][1];
   const x=Math.max(0,Math.min(1,(t-.12)/.64));
   slider(Math.round(from+(target-from)*x*x*(3-2*x)));
  }
  if(t===1&&!utter&&!voiceAudio){
   if(index+1<cues.length)return cue(index+1);
   ended=true;pause();return;
  }
  frame=requestAnimationFrame(tick);
 }
 function cue(i){
  cancelAnimationFrame(frame);index=i;
  const [step,n,copy,phase=0]=cues[i];
  if(horn)horn(step,n,phase);
  else{
   if(step!==stage)host.querySelectorAll('.lab-progress button')[step].click();
   if(step===2&&slug==='pizza')slider(n);
   if(slug==='angles'&&step===2)slider(0);
  }
  const desc=$('.guide [aria-live] p');
  if(step!==stage)desc.dataset.manual=desc.textContent;
  stage=step;
  $('.guide [aria-live] p').textContent=copy;
  host.classList.add('explaining');
  duration=Math.max(4800,copy.length*132+800);elapsed=0;started=performance.now();
  label();speak();frame=requestAnimationFrame(tick);
 }
 play.onclick=()=>{
  if(playing){pause();return}
  if(index<0&&smallWide.matches)expand(true);
  playing=true;
  if(index<0||ended){ended=false;stage=-1;cue(0)}
  else{started=performance.now()-(read?0:elapsed);speak();label();frame=requestAnimationFrame(tick)}
  if($('.lab-stage').getBoundingClientRect().bottom>innerHeight)bar.scrollIntoView({block:'start'});
 };
 voice.onclick=()=>{read=!read;voice.textContent=read?'독쌤 음성 끄기':'독쌤 음성 켜기';voice.setAttribute('aria-pressed',read);speak()};
 function expand(flag){
  host.classList.toggle('theater',flag);wide.textContent=flag?'작게 보기':'크게 보기';wide.setAttribute('aria-pressed',flag);
 }
 const smallWide=matchMedia('(orientation:landscape) and (max-height:600px)');
 const turn=()=>{if(playing&&smallWide.matches)expand(true)};
 smallWide.addEventListener('change',turn);
 wide.onclick=()=>expand(!host.classList.contains('theater'));
 function manual(e){
  if(e.type==='click'&&(!e.isTrusted||!e.target.closest('button,input')))return;
  clearTimeout(autoStart);
  if(index<0)return;
  const h=$('.guide [aria-live] p');
  if(h)h.textContent=h.dataset.manual||h.textContent;

  pause();index=stage=-1;ended=false;progress.value=0;host.classList.remove('explaining');label();
 }
 const stageEl=$('.lab-stage');
 stageEl.addEventListener('click',manual,true);
 stageEl.addEventListener('input',manual,true);
 stageEl.addEventListener('pointerdown',e=>{if(e.target.matches('canvas'))manual(e)},true);
 const escape=e=>{if(e.key==='Escape')expand(false)};
 const hide=()=>{if(document.hidden)pause()};
 document.addEventListener('visibilitychange',hide);
 document.addEventListener('keydown',escape);
 // Start the visual explanation automatically. Sound still requires the
 // learner to turn it on, and any step/diagram interaction takes manual control.
 const autoStart=setTimeout(()=>{
  if(host.isConnected&&index<0&&!playing)play.click();
 },700);
 const observer=new MutationObserver(()=>{
  if(host.isConnected)return;
  clearTimeout(autoStart);smallWide.removeEventListener('change',turn);pause();stepObserver.disconnect();observer.disconnect();synth?.removeEventListener('voiceschanged',voices);
  document.removeEventListener('visibilitychange',hide);document.removeEventListener('keydown',escape);
 });
 observer.observe(host.parentNode,{childList:true});label();
}
