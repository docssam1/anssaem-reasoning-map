import {docssamFace} from './docssam-face.js';
import {voices} from './ink-voice.js';

// Default to speech on every visit. Remember mute only while navigating this page.
let soundOn=true;

// Keep one media element through a run so a single play gesture suffices.
export function inkSpeaker(tabs,id,steps,onChange,answer) {
  const clips=voices[id]?.clips;
  if(!clips || clips.length!==steps.length)return;
  // Invalidate a recording if the answer key or any board step changes.
  const text=[answer,...steps.map(step=>step.text)].join('\n');
  let signature=2166136261;
  for(let i=0;i<text.length;i++)signature=Math.imul(signature^text.charCodeAt(i),16777619);
  if((signature>>>0)!==voices[id].signature)return;
  let enabled=soundOn,frame=0,current=-1,token=0,timeout,failed=false;
  const button=document.createElement('button'),canvas=document.createElement('canvas');
  button.className='ink-speaker';button.type='button';
  canvas.width=canvas.height=192;canvas.setAttribute('aria-hidden','true');
  const label=document.createElement('span');
  button.append(canvas,label);tabs.append(button);
  const ctx=canvas.getContext('2d'),im=new Image(),audio=new Audio();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function draw(){
    cancelAnimationFrame(frame);
    if(!im.naturalWidth)return;
    const active=current>=0&&!audio.paused&&!audio.ended&&!reduced.matches;
    const t=active?audio.currentTime:0;
    const open=active?Number(clips[current][1][Math.floor(24*t)]||0)/9:0;
    docssamFace(ctx,im,96,96,96,t,open,enabled?'#87efd7':'#dae5ea');
    if(active)frame=requestAnimationFrame(draw);
  }
  im.onload=draw;im.src=new URL('./docssam.webp',import.meta.url);
  function update(){
    const text=failed?'다시 듣기':enabled?'음성 켜짐':'음성 꺼짐';
    label.textContent=text;
    button.title=failed?'독쌤 음성 다시 듣기':enabled?'독쌤 음성 끄기':'독쌤 음성 켜기';
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(enabled));
    draw();
  }
  function stop(){
    token++;clearTimeout(timeout);
    audio.onended=audio.onerror=audio.onplaying=audio.onwaiting=null;
    audio.pause();current=-1;draw();
  }
  button.onclick=()=>{
    enabled=failed||!enabled;failed=false;stop();
    soundOn=enabled;
    update();onChange(enabled);
  };
  function read(i,speed,done,resume=false){
    if(!enabled||!clips[i])return false;
    const continuing=resume&&current===i&&!audio.ended;
    if(!continuing){
      stop();current=i;
      audio.src=new URL('./ink-voice/'+clips[i][0]+'.mp3',import.meta.url);
    }
    const run=++token;
    const finish=error=>{
      if(run!==token)return;
      stop();failed=error;update();done?.(error);
    };
    audio.onended=()=>finish(false);
    audio.onerror=()=>finish(true);
    audio.onplaying=()=>{clearTimeout(timeout);draw()};
    audio.onwaiting=()=>{clearTimeout(timeout);timeout=setTimeout(()=>finish(true),10000)};
    audio.onwaiting();
    audio.playbackRate=speed;
    audio.play().catch(()=>finish(true));
    return true;
  }
  update();
  return {
    get enabled(){return enabled},
    read,stop,
    pause(){token++;clearTimeout(timeout);audio.onwaiting=audio.onplaying=null;audio.pause();draw()},
    rate(value){audio.playbackRate=value},
    dispose(){stop();im.onload=null;audio.removeAttribute('src');audio.load();button.remove()}
  };
}
