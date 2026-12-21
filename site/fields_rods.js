// Every bar spans 36 units. A screw is a shared pivot, never a free end.
const shapes = [
  {letter:'ㅜ', hub:[62,48], tips:[[26,48],[98,48]], joint:[62,84], end:[62,120]},
  {letter:'ㅂ', bars:[[44,61,44,97],[80,61,80,97],[44,77,80,77],[44,97,80,97]],
    screws:[[44,77],[80,77],[44,97],[80,97]]},
  {letter:'ㅏ', hub:[62,84], tips:[[98,84],[62,120]], joint:[62,48], end:[62,12]},
  {letter:'ㅗ', hub:[62,84], tips:[[26,84],[98,84]], joint:[62,48], end:[62,12]},
  {letter:'ㅋ', hub:[80,84], tips:[[44,84],[80,120]], joint:[80,48], end:[44,48]}
];
const labels = '①②③④⑤';
function bar([x,y,u,v]){
  const d='M'+x+' '+y+'L'+u+' '+v;
  return [['#79583f',11],['#f9be8d',9],['#ffd1aa',5]].map(([color,w])=>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
}
function screw([x,y]){
  return `<circle cx="${x}" cy="${y}" r="4" fill="#ffe4c9" stroke="#79583f" stroke-width="1.2"/>
    <path d="M${x-1.6} ${y-1.6}l3.2 3.2 M${x-1.6} ${y+1.6}l3.2 -3.2" stroke="#79583f" stroke-width="1.3" stroke-linecap="round"/>`;
}
function base(shape,i){
  const {bars,screws,hub,tips,joint,end}=shape;
  const pieces=bars || [...tips.map(t=>[...hub,...t]),[...hub,...joint],[...joint,...end]];
  return pieces.map(bar).join('')+(screws || [hub,joint]).map(screw).join('')+
    `<text x="62" y="147" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#282d42">${labels[i]}</text>`;
}
function ink({hub,joint,letter},step){
  if(!step)return '';
  const ring=([x,y],color)=>`<circle cx="${x}" cy="${y}" r="8.4" stroke="${color}" stroke-width="2.3" fill="none"/>`;
  if(letter==='ㅂ'){
    if(step<3)return '';
    return `<rect x="44" y="77" width="36" height="20" fill="#ff6374" fill-opacity=".22" stroke="#db3455" stroke-width="2.5" rx="2"/>
      ${step===4?'<ellipse cx="62" cy="140" rx="16" ry="13" transform="rotate(-12 62 140)" stroke="#d72a4f" stroke-width="2.5" fill="none"/>':''}`;
  }
  let marks=ring(hub,'#176bc4')+ring(joint,'#07836f');
  if(letter==='ㅋ' && step>=2)marks+=`<path d="M80 36V12" stroke="#048775" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 7" fill="none"/>
    <path d="M45 39A36 36 0 0 1 71 13M63 9L72 13L66 21" stroke="#048775" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if(letter==='ㅋ' && step===2)marks+='<g class="fields-turn"><line x1="80" y1="48" x2="44" y2="48" stroke="#048775" stroke-width="8" stroke-linecap="round" opacity=".8"/></g>';
  return marks;
}
// Individual views are also used by the geometry check.
export function rods(stage=0){
  return `<div class="fields-rods">${shapes.map((s,i)=>`<svg viewBox="0 0 124 156" role="img" aria-label="${s.letter} 막대 모양">${base(s,i)}${ink(s,stage)}</svg>`).join('')}</div>`;
}
// The shared lesson player adds the final group directly over the question.
export function rodBoard(stage=0){
  const layer=fn=>shapes.map((s,i)=>`<g transform="translate(${i*108} 0)">${fn(s,i)}</g>`).join('');
  return `<svg viewBox="0 0 556 158" role="img" aria-label="① ㅜ, ② ㅂ, ③ ㅏ, ④ ㅗ, ⑤ ㅋ 모양으로 연결한 막대">${layer(base)}<g>${layer(s=>ink(s,stage))}</g></svg>`;
}
