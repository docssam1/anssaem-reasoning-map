import {drawVisual} from './visual.js?v=fb463';

const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n};
const btn=(label,cls='lesson-button')=>{const b=el('button',cls,label);b.type='button';return b};
const GLYPHS={
  '0':['M.5 .06 C.05 .06 .08 .95 .5 .95 C.94 .95 .94 .06 .5 .06'],'1':['M.25 .28 L.52 .05 L.52 .95','M.27 .95 L.79 .95'],
  '2':['M.2 .25 C.2 .04 .81 .02 .82 .25 C.83 .39 .69 .5 .53 .64 L.2 .94 L.86 .94'],'3':['M.18 .16 C.42 .02 .8 .08 .81 .29 C.82 .43 .66 .5 .5 .5 M.5 .5 C.72 .49 .88 .59 .83 .78 C.78 1 .39 1 .18 .84'],
  '4':['M.69 .96 L.69 .05 L.15 .65 L.88 .65'],'5':['M.81 .08 L.27 .08 L.23 .45 C.42 .34 .78 .38 .84 .62 C.97 1 .38 1 .17 .82'],
  '6':['M.79 .1 C.48 .05 .17 .34 .18 .67 C.18 .99 .81 1 .84 .69 C.86 .43 .49 .36 .2 .61'],'7':['M.14 .1 L.87 .1 L.43 .96'],
  '8':['M.5 .49 C.19 .39 .25 .06 .51 .06 C.78 .06 .81 .39 .5 .49 C.13 .6 .2 .96 .51 .96 C.83 .96 .87 .6 .5 .49 Z'],'9':['M.8 .42 C.55 .62 .18 .56 .18 .31 C.18 .02 .81 .01 .83 .31 L.8 .89'],
  '+':['M.5 .2 L.5 .8','M.2 .5 L.8 .5'],'−':['M.2 .5 L.8 .5'],'-':['M.2 .5 L.8 .5'],'=':['M.22 .38 L.78 .38','M.22 .63 L.78 .63'],'×':['M.22 .22 L.78 .78','M.78 .22 L.22 .78'],'÷':['M.22 .5 L.78 .5','M.5 .2 L.5 .21','M.5 .79 L.5 .8'],'°':['M.5 .11 C.23 .11 .23 .43 .5 .43 C.77 .43 .77 .11 .5 .11 Z'],':':['M.5 .3 L.51 .31','M.5 .72 L.51 .73'],'/':['M.72 .08 L.28 .92'],'.':['M.5 .82 L.51 .83'],',':['M.58 .78 C.55 .88 .44 .98 .34 1'],'(':['M.62 .08 C.25 .28 .25 .72 .62 .92'],')':['M.38 .08 C.75 .28 .75 .72 .38 .92']
};

function makeInk(text,animate=true,speed=34){
  const line=el('div','lesson-ink-line');
  line.setAttribute('role','img');line.setAttribute('aria-label',String(text));
  let delay=0;
  const makeGlyph=char=>{const group=el('span','lesson-ink-number');group.setAttribute('role','img');group.setAttribute('aria-label',char);const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 1 1');svg.setAttribute('aria-hidden','true');svg.classList.add('lesson-glyph');if(char==='.'||char===',')svg.classList.add('lesson-punctuation');for(const d of GLYPHS[char]||[]){const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);p.setAttribute('pathLength','1');if(animate){p.style.animationDelay=`${delay}ms`;delay+=speed;p.addEventListener('animationend',()=>p.classList.add('is-static'),{once:true})}else p.classList.add('is-static');svg.append(p)}group.append(svg);return group};
  const source=[...String(text)];
  for(let i=0;i<source.length;){
    if(/[0-9]/.test(source[i])){let j=i+1;while(j<source.length&&/[0-9,.]/.test(source[j]))j++;const group=el('span','lesson-ink-number');group.setAttribute('role','img');group.setAttribute('aria-label',source.slice(i,j).join(''));for(const ch of source.slice(i,j)){const glyph=makeGlyph(ch);glyph.setAttribute('aria-hidden','true');group.append(glyph)}line.append(group);i=j;continue}
    const char=source[i++],paths=GLYPHS[char];
    if(paths){line.append(makeGlyph(char));}
    else{const span=el('span','lesson-ink-char',char);if(animate){span.style.animationDelay=`${delay}ms`;delay+=speed;}else span.classList.add('is-static');line.append(span)}
  }
  return line;
}

function groundedAnchors(prompt,step,anchors){
  if(anchors){
    return anchors.map(text=>({text,start:prompt.indexOf(text),
      end:prompt.indexOf(text)+text.length,shape:/^\d/.test(text)?'circle':'underline'}))
      .filter(m=>m.start>=0).sort((a,b)=>a.start-b.start);
  }
  const candidates=[];
  for(const m of String(step).matchAll(/[0-9][0-9,]*(?:°|원|일|개|명)?/gu))candidates.push({text:m[0],shape:'circle',rank:0});
  for(const m of String(step).matchAll(/[㉠-㉿]/gu))candidates.push({text:m[0],shape:'circle',rank:1});
  for(const m of String(step).matchAll(/[가-힣]{3,}/gu))candidates.push({text:m[0],shape:'underline',rank:2});
  const found=[],occupied=[];
  for(const c of candidates.sort((a,b)=>a.rank-b.rank||b.text.length-a.text.length)){
    let from=0,index;while((index=prompt.indexOf(c.text,from))>=0){from=index+c.text.length;if(/^\d/.test(c.text)&&(/\d/.test(prompt[index-1]||'')||/\d/.test(prompt[from]||'')))continue;if(!occupied.some(x=>index<x.end&&index+c.text.length>x.start)){found.push({...c,start:index,end:index+c.text.length});occupied.push({start:index,end:index+c.text.length});break}}
    if(found.length>=3)break;
  }
  return found.sort((a,b)=>a.start-b.start);
}
function mathLines(step){
  const text=String(step||'');
  // Keep the complete explanation if extracting digits could drop part of a formula.
  if(!text.includes('=') || /[()≤≥<>/%:□△○◯㉠-㉿a-zA-Z]|\d[.]\d|(?:^|\s)[−-]\d/u.test(text))return [];
  const equations=[...text.matchAll(/\d+(?:,\d{3})*(?:°|원|일|개|명)?(?:\s*[+−\-×÷=]\s*\d+(?:,\d{3})*(?:°|원|일|개|명)?)+/gu)]
    .map(m=>m[0].replace(/\s+/g,'')).filter(x=>x.includes('='));
  const ops=s=>s.replace(/[^+−×÷=\-]/gu,'');
  return ops(text)===ops(equations.join('')) ? [...new Set(equations)] : [];
}

export function mountLesson(host,item,{api,back,next,add,speakerFactory,playOnLoad=false,reviewInk=false}={}){
  let speaker,disposed=false,timer=0,stepIndex=-1,playing=false,speed=1,steps=[],lessonData=null,paused=false;
  host.replaceChildren();host.classList.add('lesson');
  const row=item?.row||{}, similar=item?.similar===true, practice=typeof item?.practice==='string'?item.practice:'', rawPrompt=item?.prompt||'문항을 불러오지 못했어요.', prompt=item?.visual?rawPrompt.replace(/오른쪽 그림/g,'아래 그림'):rawPrompt;
  const practiceMatch=practice.match(/^(easy|same|hard)-([0-2])$/), practiceTitle=practiceMatch?({easy:'더 쉽게',same:'같은 난이도',hard:'더 어렵게'}[practiceMatch[1]]+' · 연습 '+(Number(practiceMatch[2])+1)):'';
  const top=el('div','lesson-topline');
  const backBtn=btn('← 목록','lesson-back');backBtn.onclick=()=>back?.();
  const locator=[row.book,row.chapter&&`${row.chapter}단원`,row.unit,practice&&'기준 문제 '+[row.page&&`${row.page}쪽`,row.number].filter(Boolean).join(' ')].filter(Boolean).join('  /  ');
  top.append(backBtn,el('span','lesson-locator',locator));
  const columns=el('div','lesson-columns');
  const problem=el('section','lesson-problem');
  const identity=el('div','lesson-identity');
  const title=el('h1','lesson-title');
  if(practice)title.textContent=practiceTitle;
  else {
    if(row.adapted&&!similar)title.append(el('span','lesson-kicker','조건 보완 문항'));
    if(similar)title.append(el('span','lesson-kicker','유사문제'));
    title.append(el('span','lesson-number',row.number||'문제'));
    if(row.page)title.append(el('span','lesson-page',row.page+'쪽'));
  }
  identity.append(title);problem.append(identity);
  if(practice)problem.append(el('p','lesson-practice-source',[row.page&&`${row.page}쪽`,row.number].filter(Boolean).join(' ')+'에서 만든 문제'));
  const promptNode=el('p','lesson-prompt');promptNode.textContent=prompt;problem.append(promptNode);
  let visualHost=null;if(item?.visual){visualHost=el('div','lesson-visual');drawVisual(visualHost,item.visual);problem.append(visualHost)}
  const writeSpace=el('div','lesson-write-space');writeSpace.setAttribute('aria-label','문제 아래 풀이 공간');writeSpace.setAttribute('aria-live','polite');problem.append(writeSpace);
  const addBtn=btn('＋ 시험지에 담기','lesson-add');add?.(addBtn,row,item.mode|| (similar?'similar':'main'));identity.append(addBtn);

  const help=el('section','lesson-help');
  const tabs=el('div','lesson-tabs');const hintTab=btn(item?.unitHint?'단원 힌트':'힌트','lesson-tab is-active'),solveTab=btn('손글씨 풀이','lesson-tab');if(item?.review!==true)solveTab.hidden=true;hintTab.setAttribute('aria-pressed','true');solveTab.setAttribute('aria-pressed','false');tabs.append(hintTab,solveTab);
  const hintPane=el('div','lesson-hints');
  const intro=el('div','lesson-hint-intro');
  const bulb=el('span','lesson-bulb');
  bulb.setAttribute('aria-hidden','true');
  bulb.innerHTML='<svg viewBox="0 0 76 70" width="76" height="70" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(11 38 35)"><path fill="#ffdf71" d="M30 50c0-8-11-11-11-23a19 19 0 0 1 38 0c0 12-11 15-11 23z"/><path d="M35 49v-9l-6-10 9 5 9-5-6 10v9M31 55h14m-12 5h10m-7 4h4M5 26h7m-2-16 6 5M63 26h7m-10-11 6-5M11 43l5-4m44 0 5 4"/><path d="M26 24q1-6 7-8" stroke="white" stroke-width="4"/></g></svg>';
  const question=el('strong','','어디서부터 풀어 볼까요?');
  if(item.unitHint)question.textContent='이 단원에서 배운 내용을 떠올려 볼까요?';
  intro.append(bulb,question);
  hintPane.append(intro);
  const hintList=el('ol','lesson-hint-list');hintPane.append(hintList);
  const reveal=btn('첫 힌트 보기','lesson-reveal lesson-primary');hintPane.append(reveal);
  const solvePane=el('div','lesson-solution');solvePane.hidden=true;
  const solveIntro=el('p','lesson-help-intro','풀이를 재생하면 생각한 순서대로 한 줄씩 적어 갑니다.');solvePane.append(solveIntro);
  const comparisonSwitch=el('div','lesson-comparison-switch');comparisonSwitch.hidden=true;
  const equationMode=btn('식으로 풀기','lesson-mode is-active'),tableMode=btn('표로 풀기','lesson-mode');comparisonSwitch.append(equationMode,tableMode);solvePane.append(comparisonSwitch);
  const lectureLink=el('a','lesson-lecture-link','선생님 강의 보기 ↗');lectureLink.hidden=true;lectureLink.target='_blank';lectureLink.rel='noopener noreferrer';solvePane.append(lectureLink);
  const board=el('div','lesson-board');board.setAttribute('aria-live','polite');board.setAttribute('aria-label','손글씨 수학 풀이');
  const caption=el('p','lesson-caption','풀이를 준비했어요. 재생을 누르면 시작합니다.');
  const playLabel=host.classList.contains('fields-study')?'▶ 손필기 풀이':'▶ 재생';
  const controls=el('div','lesson-controls');const play=btn(playLabel,'lesson-primary'),replay=btn('↻ 다시 보기'),speedBtn=btn('속도 1×'),full=btn('전체 풀이 보기'),answerButton=btn('정답 보기','lesson-answer-button');answerButton.hidden=true;controls.append(play,replay,speedBtn,full,answerButton);
  full.classList.add('lesson-full');
  const advance=btn('한 단계씩','lesson-advance');
  controls.insertBefore(advance,full);
  advance.onclick=()=>{
    if(!steps.length)return;
    halt();
    board.classList.remove('is-full');
    paintStep(stepIndex+1>=steps.length?0:stepIndex+1,true);
    speakStep();
  };
  solvePane.append(board,caption,controls);
  const status=el('p','lesson-status');status.hidden=true;help.append(tabs,hintPane,solvePane,status);
  columns.append(problem,help);
  const nextBtn=btn('다음 문제 →','lesson-next lesson-primary');nextBtn.onclick=()=>next?.();top.append(nextBtn);
  host.append(top,columns);

  const hintData=Array.isArray(item?.hints)?item.hints:[];let shown=0;
  const revealHint=()=>{if(shown>=hintData.length)return;intro.hidden=true;const li=el('li','lesson-hint');li.append(el('span','lesson-hint-number',String(shown+1).padStart(2,'0')),el('p','',hintData[shown]));hintList.append(li);shown++;reveal.textContent=shown<hintData.length?`다음 힌트 보기 (${shown+1}/${hintData.length})`:'힌트를 모두 확인했어요';reveal.disabled=shown>=hintData.length};
  if(hintData.length)intro.append(el('p','', '힌트 '+hintData.length+'개를 하나씩 볼 수 있어요.'));
  reveal.onclick=revealHint;if(!hintData.length){reveal.disabled=true;reveal.textContent='힌트가 준비되지 않았어요';}

  let loadingLesson=false;
  let solutionMode='equation', equationSteps=[];
  function selectTab(which){const solving=which==='solution';if(!solving){halt();clearTextMarks();clearFigureMark();stepIndex=-1;writeSpace.replaceChildren();board.replaceChildren();answerButton.hidden=true;play.textContent=playLabel}hintPane.hidden=solving;solvePane.hidden=!solving;hintTab.classList.toggle('is-active',!solving);solveTab.classList.toggle('is-active',solving);hintTab.setAttribute('aria-pressed',String(!solving));solveTab.setAttribute('aria-pressed',String(solving));if(solving&&!lessonData)loadLesson();else if(solving&&stepIndex<0)paintStep(0,false,{mark:true});}
  hintTab.onclick=()=>selectTab('hint');solveTab.onclick=()=>selectTab('solution');
  async function loadLesson(){
    if(loadingLesson)return;
    loadingLesson=true;
    solveIntro.textContent='검토한 풀이를 불러오고 있어요…';
    try{lessonData=await api(`/api/lesson?id=${encodeURIComponent(row.id)}${similar?'&similar=1':''}${/^(easy|same|hard)-[0-2]$/.test(item.mode||'')?'&practice='+encodeURIComponent(item.mode):''}`);if(disposed)return;if(!lessonData||typeof lessonData.solution!=='string')throw Error('손글씨 풀이가 준비되지 않았어요.');
      steps=Array.isArray(lessonData.inkSteps)&&lessonData.inkSteps.length?lessonData.inkSteps:(Array.isArray(lessonData.lines)&&lessonData.lines.length?lessonData.lines:lessonData.solution.split(/\n+/).map(s=>s.trim()).filter(Boolean));if(!steps.length)steps=[lessonData.solution];equationSteps=steps;solveIntro.textContent=reviewInk?'손글씨를 누르면 그 단계의 그림과 설명을 다시 볼 수 있어요.':'';solveIntro.hidden=!reviewInk;comparisonSwitch.hidden=!(lessonData.comparison&&Array.isArray(lessonData.comparison.headers)&&Array.isArray(lessonData.comparison.rows));if(lessonData.alternateSteps){
        comparisonSwitch.hidden=false;
        equationMode.textContent='가로 먼저';
        tableMode.textContent='세로 먼저';
      }
      if(lessonData.fields && !similar && !practice && speakerFactory){
        speaker=speakerFactory(tabs,row.id,steps,enabled=>{
          clearTimeout(timer);
          if(solvingNow()&&!paused){
            if(enabled)speakStep();
            else if(playing)timer=setTimeout(tick,duration(stepIndex));
          }
        },lessonData.answer);
      }
      lectureLink.hidden=!(lessonData.lecture?.url&&!practice&&!similar);if(!lectureLink.hidden){lectureLink.textContent=(lessonData.comparison?'선생님 강의에서 식 풀이 보기 · ':'선생님 강의 · ')+lessonData.lecture.title+' ↗';lectureLink.href=lessonData.lecture.url;lectureLink.title=lessonData.lecture.title||'선생님 강의 보기'}if(!solvePane.hidden){
        if(playOnLoad&&!host.classList.contains('fb-practising')){
          playOnLoad=false;
          startPlaying();
        }else paintStep(0,false,{mark:true});
      }
    }catch(error){lessonData=null;solveIntro.textContent='';status.hidden=false;status.textContent=error.message||'풀이를 불러오지 못했어요.';}finally{loadingLesson=false}
  }
  let angleOverlay=null;
  function clearFigureMark(){angleOverlay?.remove();angleOverlay=null;}
  function clearTextMarks(){if(visualHost)visualHost.hidden=false;promptNode.replaceChildren(document.createTextNode(prompt));}
  function drawTextMarks(step,anchors){
    promptNode.replaceChildren();const marks=groundedAnchors(prompt,step,anchors);if(!marks.length){promptNode.append(document.createTextNode(prompt));return}let cursor=0;
    for(const m of marks){if(m.start<cursor)continue;promptNode.append(document.createTextNode(prompt.slice(cursor,m.start)));const span=el('span',`lesson-anchor lesson-anchor-${m.shape}`,prompt.slice(m.start,m.end));span.classList.add('is-marking');promptNode.append(span);cursor=m.end}
    promptNode.append(document.createTextNode(prompt.slice(cursor)));
  }
  // These annotations are only enabled by the verified illustration.
  // Draw in the existing illustration's coordinate system so both resize together.
  function drawFigureMark(visible,idx,animate){
    const marks=visible.map(step=>step?.mark).filter(Boolean);
    const svg=visualHost?.shadowRoot?.querySelector('.visual-content svg');
    const stage=visible.at(-1);
    const inline=stage?.onProblem && stage.figure;
    if(!svg || similar || practice || solutionMode==='table')return;
    if(!marks.length && !inline && (stage?.figure || !item.review))return;
    if(!lessonData.fields&&!visualHost.shadowRoot.querySelector('#lesson-print-ink')){
      const style=el('style');
      style.id='lesson-print-ink';
      style.textContent='@media print{.lesson-mark-overlay{display:none!important}}';
      visualHost.shadowRoot.append(style);
    }
    const ns=svg.namespaceURI;
    angleOverlay=document.createElementNS(ns,'g');
    angleOverlay.classList.add('lesson-mark-overlay');
    angleOverlay.setAttribute('aria-hidden','true');
    svg.append(angleOverlay);
    if(inline){
      // Only the last group contains teacher ink. Keep the question SVG intact.
      const scratch=el('div');
      drawVisual(scratch,inline);
      const drawn=scratch.shadowRoot.querySelector('svg');
      const ink=drawn?.lastElementChild;
      if(ink?.localName==='g')angleOverlay.append(ink);
      const arm=angleOverlay.querySelector('.fields-turn');
      if(arm){
        arm.setAttribute('opacity','0');
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          arm.style.transformOrigin='80px 48px';
          arm.style.transformBox='view-box';
          arm.animate([{transform:'rotate(0deg)',opacity:1},{transform:'rotate(90deg)',opacity:1,offset:.78},{transform:'rotate(90deg)',opacity:0}],{duration:1450/speed,easing:'ease-in-out'});
        }
      }
      if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        // Unfold on the printed panels in reverse order. Earlier marks
        // stay still, including when replaying a single step.
        const panels=angleOverlay.querySelectorAll('.fb-unfold-'+(idx+1));
        if(panels.length){
          panels.forEach(panel=>{
            for(const mark of panel.querySelectorAll('path,circle')){
              const colour=mark.getAttribute('stroke');
              if(colour!=='#195eb3'&&colour!=='#c6265b')continue;
              const length=mark.getTotalLength();
              if(!length)continue;
              const delay=colour==='#c6265b'?260:0;
              mark.animate([{strokeDasharray:String(length),strokeDashoffset:length,opacity:0},
                {strokeDasharray:String(length),strokeDashoffset:0,opacity:1}],
                {duration:360/speed,delay:delay/speed,fill:'backwards'});
            }
          });
          return;
        }
        const previous=visible.at(-2)?.figure || '';
        const skip=(previous.match(/<text[ >]/g)||[]).length-(item.visual.match(/<text[ >]/g)||[]).length;
        const labels=[...angleOverlay.querySelectorAll('text')];
        const start=skip>0&&skip<labels.length?skip:0;
        labels.slice(start).forEach((n,i)=>n.animate([{opacity:0},{opacity:1}],{duration:170/speed,delay:i*45/speed,fill:'backwards'}));
        angleOverlay.querySelectorAll('path,polygon').forEach(n=>{
          const length=n.getTotalLength();
          n.animate([{strokeDasharray:String(length),strokeDashoffset:length,opacity:0},
            {strokeDasharray:String(length),strokeDashoffset:0,opacity:1}],{duration:460/speed});
        });
      }
      return;
    }
    if(!marks.length){
      markReferences(svg,angleOverlay,visible,animate);
      return;
    }
    if(marks.includes('grid')){
      const given=new Set([...svg.querySelectorAll('text')].map(t=>t.getAttribute('x')+','+t.getAttribute('y')));
      const motion=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
      visible.forEach(({cells},leg)=>cells.forEach(([col,row,value],i)=>{
        if(leg&&i===0)return;
        const x=col*62, y=row*38;
        const g=document.createElementNS(ns,'g');
        const cell=document.createElementNS(ns,'rect');
        const color=leg?'#2454ad':'#007767';
        const target=col===6&&row===7;
        for(const [k,v] of Object.entries({x:x+2,y:y+2,width:58,height:34,rx:5,fill:color,'fill-opacity':.10,stroke:color,'stroke-width':target?3:1.5}))cell.setAttribute(k,v);
        g.append(cell);
        if(!given.has((x+31)+','+(y+25))){
          const label=document.createElementNS(ns,'text');
          label.setAttribute('x',x+31);label.setAttribute('y',y+26);
          label.setAttribute('text-anchor','middle');label.setAttribute('font-size',21);
          label.setAttribute('font-weight',700);label.setAttribute('fill',color);
          label.textContent=value;g.append(label);
        }
        angleOverlay.append(g);
        if(motion&&leg===idx)g.animate([{opacity:0},{opacity:1}],{duration:180/speed,delay:i*155/speed,fill:'backwards'});
      }));
      return;
    }
    const line=(mark,d,width=2.7)=>{
      if(!marks.includes(mark))return;
      const path=document.createElementNS(ns,'path');
      for(const [attr,value] of Object.entries({d,fill:'none',stroke:'#cb4036','stroke-width':width,
            'stroke-linecap':'round','stroke-linejoin':'round'}))path.setAttribute(attr,value);
      angleOverlay.append(path);
      if(animate && visible[idx]?.mark===mark && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        const len=path.getTotalLength();
        path.animate([{strokeDasharray:String(len),strokeDashoffset:String(len)},
                      {strokeDasharray:String(len),strokeDashoffset:'0'}],{duration:540,easing:'ease-out'});
      }
    };
    const note=(mark,x,y,text)=>{
      if(!marks.includes(mark))return;
      const label=document.createElementNS(ns,'text');
      for(const [attr,value] of Object.entries({x,y,fill:'#ba322b','font-size':16,'font-weight':700,
             'paint-order':'stroke',stroke:'#fff','stroke-width':3}))label.setAttribute(attr,value);
      label.textContent=text;angleOverlay.append(label);
    };
    const diagonal=svg.querySelector('line');
    const [ax,ay,x,bottom]=['x1','y1','x2','y2'].map(k=>Number(diagonal.getAttribute(k)));
    const y=bottom-2*(x-ax);
    line('known',`M${x-11} ${y}v11h11`);
    line('known',`M${x-19} ${y}a19 19 0 0 1 9.5 -16.455`);
    note('known',x-32,y-22,'60°');
    const tick=(a,b,c,d)=>{
      const t=Math.atan2(d-b,c-a),sx=6*Math.sin(t),sy=6*Math.cos(t),mx=(a+c)/2,my=(b+d)/2;
      line('equal',`M${mx-sx} ${my+sy}l${2*sx} ${-2*sy}`);
    };
    tick(ax,ay,x,y);tick(x,y,x,bottom);
    line('base',`M${ax} ${ay}L${x} ${bottom}`,3.4);
    const angle=Math.atan2(x-ax,bottom-ay);
    line('base',`M${x} ${bottom-34}a34 34 0 0 0 ${-34*Math.sin(angle)} ${34*(1-Math.cos(angle))}`);
    line('base',`M${x-3} ${bottom-24}l21 -9`,1.4);note('base',x+21,bottom-30,'15°');
    const arc=svg.querySelector('path[d*="A24"]');
    if(arc)line('target',arc.getAttribute('d'),3.5);
  }
  function shapeControls(stage){
    const shapes=stage.examples;
    if(!reviewInk || !stage.onProblem || !Array.isArray(shapes) || shapes.length<2)return;
    const group=el('div','ink-examples'),prev=btn('‹'),next=btn('›'),count=el('span');
    prev.setAttribute('aria-label','이전 도형');next.setAttribute('aria-label','다음 도형');
    count.setAttribute('aria-live','polite');
    let index=0;
    const refresh=()=>{count.textContent='도형 '+(index+1)+' / '+shapes.length};
    function show(delta){
      const outline=angleOverlay?.querySelector('polygon');
      if(!outline)return;
      halt();
      index=(index+delta+shapes.length)%shapes.length;
      outline.getAnimations().forEach(a=>a.cancel());
      outline.setAttribute('points',shapes[index].map(p=>p.join(',')).join(' '));
      refresh();
    }
    prev.onclick=()=>show(-1);next.onclick=()=>show(1);
    refresh();group.append(prev,count,next);writeSpace.append(group);
  }
  function renderWriting(lines,animate=false,selected=lines.length-1){
    writeSpace.replaceChildren();
    if(solutionMode==='table'){
      const data=lessonData.comparison;
      writeSpace.append(el('p','lesson-comparison-caption',data.caption));
      const table=el('table','lesson-comparison-table'),head=table.createTHead().insertRow();
      for(const value of data.headers){
        const th=el('th','',value);th.scope='col';head.append(th);
      }
      const body=table.createTBody();
      data.rows.slice(0,lines.length).forEach((row,i)=>{
        const tr=body.insertRow();
        if(i===lines.length-1)tr.className='is-current';
        row.forEach(value=>tr.append(el('td','',value)));
      });
      writeSpace.append(table);
      return;
    }
    const last=lines[selected];
    if(last)shapeControls(last);
    const drawing=last?.onProblem && visualHost ? null : last?.figure || (lines.length===steps.length && lessonData?.visual && !lessonData.inkSteps ? lessonData.visual : null);
    if(visualHost && lessonData?.inkSteps?.[0]?.figure)visualHost.hidden=Boolean(drawing);
    if(drawing){
      const pane=el('div','lesson-diagram');
      writeSpace.append(pane);
      drawVisual(pane,drawing);
      if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const prev=lines.at(-2)?.figure||'';
        const labels=[...pane.shadowRoot.querySelectorAll('svg text')];
        const oldCount=(prev.match(/<text[ >]/g)||[]).length;
        labels.slice(oldCount).forEach((label,i)=>label.animate([{opacity:0},{opacity:1}],{duration:240/speed,delay:i*68/speed,fill:'backwards'}));
        const paths=prev?[]:pane.shadowRoot.querySelectorAll('svg path,svg rect');
        paths.forEach((shape,i)=>{
          const length=shape.getTotalLength();
          shape.animate([{strokeDasharray:String(length),strokeDashoffset:length,opacity:0},
            {strokeDasharray:String(length),strokeDashoffset:0,opacity:1}],
            {duration:400/speed,delay:Math.min(i*24,450)/speed,fill:'backwards'});
        });
      }
    }
    lines.forEach((step,i)=>{
      const formulas=lessonData.fields?[]:step.math?[step.math]:mathLines(step);
      const rowEl=el('div','lesson-writing-row'),body=el('div','lesson-writing-body');
      if(reviewInk && step.figure){
        rowEl.setAttribute('role','button');rowEl.tabIndex=0;
        rowEl.setAttribute('aria-pressed',String(i===selected));
        rowEl.title=(i+1)+'단계 다시 보기';
        rowEl.onclick=()=>{
          halt();
          paintStep(i,false,{mark:true,keep:lines.length});
          speakStep();
          writeSpace.querySelectorAll('.lesson-writing-row')[i]?.focus({preventScroll:true});
          const target=step.onProblem?visualHost:writeSpace;
          if(target.getBoundingClientRect().top<0)target.scrollIntoView({block:'start'});
        };
        rowEl.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rowEl.click()}};
        if(formulas.length && step.text && !formulas.includes(step.text))
          body.append(el('span','lesson-writing-note ink-reason',step.text));
      }
      // Use a verbal line if there is no complete calculation to copy.
      if(!formulas.length){
        const note=el('span','lesson-writing-note',step.text||step);
        if(animate&&i===lines.length-1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
          note.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:540/speed});
        body.append(note);
      }
      for(const formula of formulas)body.append(makeInk(formula,animate&&i===lines.length-1,Math.round(42/speed)));
      rowEl.append(el('span','lesson-writing-number',i+1+'.'),body);
      writeSpace.append(rowEl);
    });
  }
  function paintStep(idx,animate=true,{mark=animate,keep=0}={}){
    board.replaceChildren();if(!steps.length){board.append(el('p','lesson-empty','풀이를 재생할 수 있도록 준비 중이에요.'));return;}stepIndex=idx;
    const visible=idx<0?[]:steps.slice(0,Math.min(idx+1,steps.length));visible.forEach((line,i)=>{const text=typeof line==='object'?String(line.text||''):String(line);const rowEl=el('div','lesson-solution-row'+(i===idx?' is-current':''));rowEl.append(el('span','lesson-solution-no',`${i+1}.`),el('p','lesson-solution-note',text));board.append(rowEl)});
    clearTextMarks();clearFigureMark();renderWriting(keep?steps.slice(0,keep):visible,animate,idx);if(mark&&idx>=0){const step=steps[idx],text=typeof step==='object'?String(step.text||''):String(step);drawTextMarks(text,lessonData?.fields?[...new Set(visible.flatMap(s=>s.anchors))]:step?.anchors);drawFigureMark(visible,idx,animate)}
    advance.textContent=idx>=steps.length-1?'첫 단계':'한 단계씩';answerButton.hidden=idx<steps.length-1;caption.textContent=idx<0?'재생하거나 한 단계씩 넘겨 보세요.':idx>=steps.length-1?'풀이가 끝났어요. 답을 확인해 보세요.':`풀이 ${idx+1} / ${steps.length}단계`;board.scrollTop=board.scrollHeight;
  }
  function halt(){speaker?.stop();playing=false;paused=false;clearTimeout(timer);board.classList.remove('is-paused');host.classList.remove('is-paused');play.textContent=playLabel;}
  const duration=i=>Math.max(900,(String(typeof steps[i]==='object'?steps[i]?.text||'':steps[i]||'').length*52+420)/speed);
  function solvingNow(){return !disposed&&!solvePane.hidden&&stepIndex>=0&&solutionMode==='equation'}
  function speakStep(resume=false){
    if(!solvingNow()||!speaker?.enabled)return false;
    if(playing)caption.textContent=`풀이 ${stepIndex+1} / ${steps.length}단계`;
    const index=stepIndex;
    return speaker.read(index,speed,failed=>{
      if(!solvingNow()||index!==stepIndex)return;
      if(playing)timer=setTimeout(tick,failed?duration(index):220/speed);
    },resume);
  }
  function tick(){
    if(disposed||!playing)return;
    if(stepIndex+1>=steps.length){halt();paintStep(steps.length-1,false,{mark:true});return}
    paintStep(stepIndex+1,true);
    if(!speakStep())timer=setTimeout(tick,duration(stepIndex));
  }
  function startPlaying(){
    board.classList.remove('is-paused','is-full');host.classList.remove('is-paused');
    playing=true;play.textContent='Ⅱ 일시정지';
    if(paused){
      paused=false;
      if(!speakStep(true))timer=setTimeout(tick,duration(stepIndex));
      return;
    }
    if(stepIndex>=steps.length-1||speaker?.enabled&&stepIndex===0){
      stepIndex=-1;writeSpace.replaceChildren();clearTextMarks();clearFigureMark();
    }
    if(speaker?.enabled)tick();else timer=setTimeout(tick,0);
  }
  play.onclick=()=>{
    if(!steps.length)return;
    if(!playing){startPlaying();return}
    playing=false;paused=true;clearTimeout(timer);speaker?.pause();
    board.classList.add('is-paused');host.classList.add('is-paused');play.textContent='▶ 이어서';
  };
  replay.onclick=()=>{
    if(!steps.length)return;
    halt();stepIndex=-1;writeSpace.replaceChildren();clearTextMarks();clearFigureMark();
    answerButton.hidden=true;startPlaying();
  };
  speedBtn.onclick=()=>{speed=speed===1?1.5:speed===1.5?2:1;speaker?.rate(speed);speedBtn.textContent=`속도 ${speed}×`;};
  full.onclick=()=>{halt();paintStep(steps.length-1,false,{mark:true});play.textContent=playLabel;board.classList.remove('is-paused');board.classList.add('is-full');board.scrollTop=0;};
  answerButton.onclick=()=>{if(!lessonData?.answer)return;const answer=el('div','lesson-answer');answer.append(el('span','lesson-answer-label','답'),makeInk(lessonData.answer,false));writeSpace.append(answer);answerButton.hidden=true};
  play.addEventListener('click',()=>board.classList.remove('is-full'));replay.addEventListener('click',()=>board.classList.remove('is-full'));
  const chooseMode=mode=>{solutionMode=mode;steps=mode==='alternate'?lessonData.alternateSteps:mode==='table'?lessonData.comparison.lines:equationSteps;equationMode.classList.toggle('is-active',mode==='equation');tableMode.classList.toggle('is-active',mode!=='equation');equationMode.setAttribute('aria-pressed',String(mode==='equation'));tableMode.setAttribute('aria-pressed',String(mode!=='equation'));halt();stepIndex=-1;writeSpace.replaceChildren();board.replaceChildren();answerButton.hidden=true;clearTextMarks();clearFigureMark();board.classList.remove('is-full');play.textContent=playLabel;if(steps.length)paintStep(0,false,{mark:true})};
  equationMode.setAttribute('aria-pressed','true');tableMode.setAttribute('aria-pressed','false');equationMode.onclick=()=>chooseMode('equation');tableMode.onclick=()=>chooseMode(lessonData.alternateSteps?'alternate':'table');
  host.addEventListener('stop-lesson',halt);
  const cleanup=()=>{host.removeEventListener('stop-lesson',halt);disposed=true;halt();speaker?.dispose();clearTimeout(timer);clearFigureMark();host.classList.remove('lesson');host.replaceChildren();};
  return cleanup;
}

// Use only labels actually referenced by a revealed line. A label can be
// inside a scaled or translated group, so transform its box into SVG space.
function markReferences(svg,layer,visible,animate){
  const ns=svg.namespaceURI;
  const notes=visible.map(line=>String(line?.text??line));
  const motion=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root=svg.getScreenCTM();
  if(!root)return;
  for(const node of svg.querySelectorAll('text')){
    const label=node.textContent.trim();
    if(!label||label.length>12)continue;
    const value=label.replace(/\s/g,'');
    const match=notes.findIndex(note=>{
      const tokens=note.replace(/(\d)\s+(cm|mm|kg)/g,'$1$2').match(/\d+(?:[.]\d+)?(?:°|cm|mm|kg)?|[ㄱ-ㅎ㉠-㉿A-Z]/gu)||[];
      return tokens.includes(value)||(/^[0-9]+°$/.test(value)&&tokens.includes(value.slice(0,-1)))||
        (/^[ㄱ-ㅎ㉠-㉿]$/.test(value)&&note.includes(value));
    });
    if(match<0)continue;
    const rect=node.getBBox(), matrix=node.getScreenCTM();
    if(!matrix||!rect.width)continue;
    const ring=document.createElementNS(ns,'ellipse');
    const attrs={cx:rect.x+rect.width/2,cy:rect.y+rect.height/2,rx:rect.width*.56+2,ry:rect.height*.56+1,
      fill:'none',stroke:match===notes.length-1?'#c04424':'#166fc1','stroke-width':1.7,'vector-effect':'non-scaling-stroke',
      transform:root.inverse().multiply(matrix).toString(),pathLength:1};
    for(const [k,v] of Object.entries(attrs))ring.setAttribute(k,v);
    layer.append(ring);
    if(motion&&match===notes.length-1)ring.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:420});
  }
}
