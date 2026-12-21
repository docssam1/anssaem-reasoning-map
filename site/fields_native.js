import {pins,direct} from './fields_direct.js';
import {entries} from './fields_full_data.js';
import {diagrams} from './fields_redraw_data.js';
import {line, label, dot} from './fields_figures.js';

const ink='#bc2051', blue='#1767b0';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function animals(){
  const face=(x,y,emoji)=>label(x,y,emoji,'#132e46',32);
  return [0,224].map((x,i)=>'<g transform="translate('+x+' 0)">'+
    line('M76 82L100 59 124 82Z','#348979',1,'#7cd6b9')+line('M16 74L184 50','#ad6628',6)+dot(100,62,4,'#fff','#9c6134',2)+
    face(30,65,i?'🦊':'🐷')+face(168,42,i?'🐶':'🦊')+label(30,96,i?'여우':'돼지','#173851',12)+label(168,96,i?'강아지':'여우','#173851',12)+'</g>').join('');
}
export function paint(node,teacher=false){
  const [kind,f,s,b,d,a,p]=node;
  if(kind==='pins')return pins(f);
  if(kind==='animal')return animals();
  if(kind==='t'){
    const x=d,y=a,size=Math.min(s,p/Math.max(.5,Array.from(b).reduce((sum,c)=>sum+(/[0-9A-Z]/.test(c)?.55:c===' '?.24:.91),0))*1.04);
    return `<text x="${x}" y="${y}" text-anchor="middle" fill="#${f}" font-size="${size.toFixed(1)}" font-weight="${teacher?700:500}">${escape(b)}</text>`;
  }
  if(kind==='choc'){
    const r=(b-f)*.48,x=(f+b)/2,y=(s+d)/2;
    return dot(x,y,r,'#804430','#583329',1)+[[0,-.6],[-.5,0],[.5,-.1],[.13,.53]].map(([i,j])=>dot(x+r*i,y+r*j,r*.15,'#f7ca87','none')).join('');
  }
  if(kind==='kid'||kind==='candy'||kind==='horse'){
    const x=(f+b)/2,y=(s+d)/2,w=b-f,h=d-s;
    if(kind==='horse')return label(x,d-6,'♞','#32395a',47);
    if(kind==='candy')return dot(x,y,6.3,'#a3ce37','#658b17',.85)+line(`M${x-4} ${y}q4 -6 7 0q-1 5 -4 2`,'white',1.4);
    const color=['#339d91','#f39f43','#5484d5','#cf5b81'][parseInt(a[0],16)%4];
    const r=Math.min(w*.37,h*.39,18),cy=s+1.25*r;
    return (h>w*1.28?line(`M${x} ${cy+r}V${Math.min(s+2.5*r,d-r*.75)}`,color,r*.95):'')+
      dot(x,cy,r,'#ffdbb4','#986945',1)+line(`M${x-r} ${cy}a${r} ${r} 0 0 1 ${2*r} 0q${-r*.8} 0 ${-r} ${-r*.5}Z`,'#60473b',.7,'#60473b')+
      [-1,1].map(i=>dot(x+i*.38*r,cy+.06*r,r*.1,'#37271c','none')).join('')+
      line(`M${x-r*.24} ${cy+.43*r}q${r*.24} ${r*.22} ${.48*r} 0`,'#a14442',r*.09);
  }
  const attrs=`fill="${f?'#'+f:'none'}" stroke="${s?'#'+s:'none'}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${d?' stroke-dasharray="'+d+'"':''}${a!==1?' opacity="'+a+'"':''}`;
  if(kind==='p')return `<path d="${p}" ${attrs}/>`;
  const [x,y,u,v]=node.slice(-4);
  return kind==='o'?`<circle cx="${(x+u)/2}" cy="${(y+v)/2}" r="${(u-x)/2}" ${attrs}/>`:
    `<rect x="${x}" y="${y}" width="${u-x}" height="${v-y}" ${attrs}/>`;
}
const base=new Map();
export function nativeFigure(tag,n,x,y,scale){
  const [items,marks]=diagrams[tag];
  if(tag==="m91b0")x+=20*scale;
  if(!base.has(tag)&&['m89a0','m91b0','m106b0'].includes(tag)){
    const square=tag!=='m91b0',small=tag==='m106b0';
    const coins=square?Array.from({length:small?3:4},(_,i)=>Array.from({length:2*i+1},(_,j)=>[j-i,i])).flat():[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2],[2,3]];
    base.set(tag,coins.map(([i,j])=>{
      const x=square?(small?108:126)+34*i:24+48.2*i,y=(small?39:24)+(square?34:48.2)*j;
      return dot(x,y,square?15.8:17,'#ffcf61','#ae6928',1.4)+dot(x,y,13,'none','#dc8a25',1.2)+line(`M${x-4} ${y-4}l4 -4v16m-4 0h8`,'#a66a20',2);
    }).join(''));
  }
  if(!base.has(tag))base.set(tag,items.filter(o=>tag!=='u34b0'||o[3]!=='○').map(o=>paint(o)).join('')+(tag==='u34b0'?[82,136].map(y=>[187.6,244.3].map(x=>line(`M${x-6} ${y}h12l-4 -3m4 3l-4 3`,blue,1.3)).join('')).join(''):''));
  const [,w,h]=entries[tag.slice(0,-1)].fig.find(f=>f[0]===tag);
  const place=content=>content?`<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`:'';
  const positions=o=>o[0]==='t'?[o[4]-o[6]/2,o[5]-o[2],o[4]+o[6]/2,o[5]]:o.slice(-4);
  if(tag==='u89b0'){
    // Reveal both blanks in the order of the narration.
    const guide=line('M32 61H196l-6 -4m6 4l-6 4',blue,1.6);
    const filled=marks.filter(o=>n===3||positions(o)[0]<149).map(o=>paint(o,true)).join('');
    return [place(base.get(tag)),place(n===0?'':n===1?guide:filled)];
  }
  // Compare one balanced scale at a time. Reveal ranks only after the third.
  if(tag==='m54b0'&&n){
    const [left,right,top]=[[36,149,18],[245,358,18],[142,256,97]][n-1];
    const arc=(cx,r)=>`<ellipse cx="${cx}" cy="${top}" rx="${r}" ry="16" fill="none" stroke="${blue}" stroke-width="2"/>`;
    const highlight=arc(left,n===1?16:29)+arc(right,[29,41,16][n-1])+label((left+right)/2,top+7,'=',blue,21);
    const ranks=n===3?marks.map(o=>paint(o,true)).join(''):'';
    return [place(base.get(tag)),place(highlight+ranks)];
  }
  const strokes=marks.flatMap(o=>{
    if(o[0]!=='p'||!o[1]||!/^M[\d.]+ [\d.]+H[\d.]+V[\d.]+H[\d.]+Z(?:M|$)/.test(o[6]))return [o];
    return o[6].match(/M[^M]+/g).map(path=>{
      const [x,y,x2,y2]=path.match(/-?[\d.]+/g).map(Number);
      return [...o.slice(0,6),path,Math.min(x,x2),Math.min(y,y2),Math.max(x,x2),Math.max(y,y2)];
    });
  });
  const sorted=strokes.sort((a,b)=>{
    const [ax,ay]=positions(a),[bx,by]=positions(b);
    return Math.abs(ay-by)<4?ax-bx:ay-by;
  });
  const active=n===3?sorted:sorted.slice(0,Math.floor(n*sorted.length/3));
  const first=sorted[0];
  let pen=active.map(o=>paint(o,true)).join('');
  if(n>0&&n<3&&first){
    const [l,t,r,b]=positions(first);
    if(sorted.length===1&&n===2){
      if(first[0]==='p'&&!first[1])pen+=paint(first,true).replace('<path ','<path pathLength="100" stroke-dasharray="62 100" ');
      else pen+=paint(first,true).replace('#c32252',blue).replace('opacity="0.46"','opacity="0.26"');
    }else pen+=line(`M${l} ${b+2}Q${(l+r)/2} ${b+4} ${r} ${b+1}`,blue,1.9);
  }
  if(n&&!marks.length)pen+=direct(tag,n,w,h);
  return [place(base.get(tag)),place(pen)];
}
