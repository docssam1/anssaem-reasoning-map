const svg=(w,h,label,body,cls='')=>`<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" fill="#152d48">${body}</svg>`;

// A three-digit divisor d, a two-digit quotient q, and remainder q.
// Match the printed clues across ALL possible divisors, not just selected ones.
function divisionRows(d,q){
  const t=Math.floor(q/10),u=q%10;
  return [q,d,d*q+q,d*t,d*u+q,d*u,q].map(String);
}
function masked(rows,e){
  const [q,,v,p,r]=rows;
  return [q[0]+(e?q[1]:'□'),'□□□','□□□□'+v[4],'□'+p[1]+'□','□□□'+r[3],'□□□□','□□'];
}
function longDivision(rows){
  const group=(s,x,y)=>Array.from(s,(digit,j)=>
    `<text x="${x-14-28*(s.length-1-j)}" y="${y}" text-anchor="middle" font-size="23" font-family="monospace">${digit}</text>`).join('');
  return svg(300,235,rows.join(' '),`<path d="M104 33H278 M104 33Q118 49 104 66 M126 99H249 M160 172H278" stroke="#20425a" stroke-width="2" fill="none"/>`+
    rows.map((s,i)=>group(s,[274,98,274,246,274,274,274][i],[25,59,59,91,128,164,202][i])).join(''));
}
const divisionCache=new Map();
export function division({e,h,i}){
  const key=e?'easy':h?'hard':'same';
  if(!divisionCache.has(key)){
    const map=new Map();
    for(const t of h?[5,6]:e?[7,8]:[8,7]){
      // The two partial products have three and four digits respectively.
      for(let d=100;d*t<1000;d++)for(let u=t+1;u<=9;u++){
        const q=10*t+u;
        if(d*u<1000||(d+1)*q<10000)continue;
        const digits=divisionRows(d,q),mask=masked(digits,e);
        const code=mask.join('/');
        map.set(code,map.has(code)?null:{d,q,digits,mask});
      }
    }
    divisionCache.set(key,[...map.values()].filter(x=>x&&x.digits[2]!=='10680'));
  }
  const row=divisionCache.get(key)[i];
  if(!row)return;
  const {d,q,digits,mask}=row,t=Math.floor(q/10),hi=Math.floor(999/t);
  const cases=[];
  for(let u=e?q%10:t+1;u<=(e?q%10:9);u++){
    const options=[];
    for(let v=Math.ceil(1000/u);v<=hi;v++){
      if(String(v*t)[1]===mask[3][1]&&(v+1)*(10*t+u)>=10000)options.push(v);
    }
    if(options.length)cases.push(`몫이 ${10*t+u}일 때 ${options.join(', ')}`);
  }
  return {prompt:'세로셈에서 □ 한 칸에는 숫자 하나가 들어갑니다. 몫과 나머지가 같을 때 나누어지는 수를 구하세요.',
    answer:digits[2],visual:longDivision(mask),solpic:longDivision(digits),
    solution:`나누는 수의 ${t}배가 세 자리이므로 나누는 수는 ${hi} 이하입니다. ${e?'몫은 '+q+'입니다.':'두 번째 곱이 네 자리이므로 몫의 일의 자리는 '+t+'보다 큽니다.'}
첫 번째 곱의 십의 자리가 ${mask[3][1]}이고 두 번째 곱이 네 자리이며 나누어지는 수가 다섯 자리인 경우를 찾습니다. 나누는 수의 후보는 ${cases.join(' / ')}입니다.
두 번째 곱에 나머지인 몫을 더해 끝자리가 ${mask[4][3]}인지 확인합니다. ${d}×${q%10}+${q}=${digits[4]}인 경우만 맞습니다.
나누어지는 수는 ${d}×${q}+${q}=${digits[2]}입니다.`};
}

const rad=x=>x*Math.PI/180;
const step=([x,y],a,r)=>[x+r*Math.cos(rad(a)),y+r*Math.sin(rad(a))];
function polygon(n){
  const pts=[[0,0]];
  for(let i=0;i<n-1;i++)pts.push(step(pts[i],360*i/n,1));
  return pts;
}
const sub=([x,y],[s,t])=>[x-s,y-t];
const cross=([x,y],[s,t])=>x*t-y*s;
function intersection(a,b,c,d){
  const v=sub(b,a),w=sub(d,c),r=cross(sub(c,a),w)/cross(v,w);
  return [a[0]+r*v[0],a[1]+r*v[1]];
}
const point=p=>p.map(x=>+x.toFixed(3)).join(',');
const path=(pts,color,dash='',width=2.4)=>`<polyline points="${pts.map(point).join(' ')}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" fill="none" stroke-linejoin="round"/>`;
const names={6:'정육각형',8:'정팔각형',9:'정구각형',10:'정십각형',12:'정십이각형',18:'정십팔각형',20:'정이십각형',24:'정이십사각형'};
export function polygons({i,e,h}){
  if(i>=14)return;
  const extended=i>=8;
  const n=extended?[18,20,24][(i-8)%3]:[8,9,10,12][i%4],obtuse=extended?i>=11:i>=4;
  const steps=extended?3:2;
  const alpha=180/n,acute=36+alpha,angle=obtuse?180-acute:acute;
  const outer=polygon(n),left=Math.min(...outer.map(p=>p[0])),scale=1520/n;
  const fit=([x,y])=>[(x-left)*scale+25,y*scale+22];
  const p=polygon(5).map(fit),q=outer.map(fit),l=q[n-steps],r=q[steps];
  const x=intersection(p[3],p[4],l,r);
  const start=obtuse?216:180-alpha,mid=start+angle/2;
  const w=Math.ceil(50+(1-2*left)*scale),height=Math.ceil(44+Math.max(...outer.map(p=>p[1]))*scale);
  // Mark the half facing the longer chord, away from the short pentagon edge.
  const from=h&&obtuse?mid:start,to=h&&!obtuse?mid:start+angle;
  const [tx,ty]=step(x,(from+to)/2,h?57:42);
  const outline=path([...q,q[0]],'#236590')+path([...p,p[0]],'#73412d')+path([l,r],'#243453','7 5')+
    (h?path([x,step(x,mid,68)],'#b6324c','',2.8):'');
  const mark=
    `<path d="M${point(step(x,from,19))} A19 19 0 0 1 ${point(step(x,to,19))}" fill="none" stroke="#b6324c" stroke-width="2.4"/>`+
    `<text x="${tx}" y="${ty+8}" text-anchor="middle" stroke="white" stroke-width="6" paint-order="stroke" font-size="22" font-weight="bold">㉠</text>`;
  const label='정오각형과 '+names[n]+'의 교점에서 표시한 각 ㉠';
  const helper=path(extended?[q[n-1],q[1]]:[l,q[0],r],'#098679','5 4')+path([step(x,180,69),step(x,0,63)],'#098679','5 4');
  const symmetry=`점선의 두 끝은 윗변의 왼쪽 꼭짓점에서 양쪽으로 똑같이 세 변씩 떨어져 있습니다. 이 꼭짓점과 큰 정다각형의 중심을 지나는 대칭축에 점선은 수직입니다. 따라서 그 꼭짓점에서 양옆의 두 꼭짓점을 이은 선과 점선은 평행합니다.
큰 정다각형의 한 내각은 180°−360°÷${n}=${180-2*alpha}°입니다. 양옆의 두 변으로 만든 이등변삼각형의 밑각은 (180°−${180-2*alpha}°)÷2=${alpha}°이므로 점선도 윗변과 ${alpha}°를 이룹니다.`;
  return {prompt:`정오각형과 ${names[n]}의 윗변을 겹쳤습니다. ${e?'점선과 윗변이 이루는 예각은 '+alpha+'°입니다. ':''}${h?'빨간 선은 점선과 정오각형의 변이 이루는 '+(obtuse?'둔각':'예각')+'을 반으로 나눕니다. ':''}㉠의 크기를 구하세요.`,
    visual:svg(w,height,label,outline+mark,'angle-target'),solpic:svg(w,height,label+'의 보조선',outline+helper+mark,'angle-target'),
    answer:(h?angle/2:angle)+'°',
    solution:`교점에 윗변과 평행한 선을 긋습니다. 정오각형의 아래 두 변이 이루는 각은 108°이므로 한 변과 평행선 사이의 예각은 (180°−108°)÷2=36°입니다.
${e?'점선은 평행선과도 '+alpha+'°를 이룹니다.':extended?symmetry:`윗변의 왼쪽 끝에서 점선 양 끝까지 이은 두 대각선은 길이가 같습니다. ${names[n]}의 한 내각은 ${180-2*alpha}°이므로 각 대각선과 이웃한 변 사이의 각은 (180°−${180-2*alpha}°)÷2=${alpha}°입니다.
두 대각선 사이의 각은 ${180-2*alpha}°−2×${alpha}°=${180-4*alpha}°입니다. 이등변삼각형의 밑각은 (180°−${180-4*alpha}°)÷2=${2*alpha}°이므로 점선과 평행선이 이루는 예각은 ${2*alpha}°−${alpha}°=${alpha}°입니다.`}
교점의 예각은 36°+${alpha}°=${acute}°입니다.${obtuse?' 옆의 둔각은 180°−'+acute+'°='+angle+'°입니다.':''}${h?' 반으로 나누면 '+angle+'°÷2='+angle/2+'°입니다.':''}`};
}
