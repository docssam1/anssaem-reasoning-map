export const svg=(w,h,body,title)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><g fill="#183a55" text-anchor="middle" font-family="sans-serif" font-size="16">${body}</g></svg>`;
export const label=(x,y,t,color='#183a55')=>`<text x="${x}" y="${y}" fill="${color}">${t}</text>`;
export const line=(d,color='#7593a5',width=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
export function table([names,...rows],n,final,code){
 const w=110+names.length*84;
 let body=`<rect x="1" y="1" width="${w-2}" height="33" rx="6" fill="#dff4ef"/>`;
 names.forEach((v,i)=>body+=label(150+i*84,23,v));
 rows.forEach(([name,...values],j)=>{
  const y=34+j*34;
  body+=line(`M1 ${y}H${w-1}`)+label(55,y+23,name);
  values.forEach((v,i)=>{
   const given=!j&&code!=='016';
   const visible=given||final||(['004','005','006'].includes(code)?i>0&&n>=(code==='006'?2:1):j+(code==='016'?1:0)<=n);
   body+=line(`M${108+i*84} ${y}v34`);
   if(visible)body+=label(150+i*84,y+23,v,given?'#183a55':'#045bb5');
  });
 });
 return svg(w,36+34*rows.length,body,'거꾸로 채우는 표');
}
export function ladder(bottom,top,a,b,c,k,n=0){
 const tracks=['M30 39V159','M110 39V159','M190 39V159','M270 39V159','M190 57H270','M30 72L110 129','M110 86H190','M190 132L270 122'];
 const routes=['M110 159V129L30 72V39','M270 159V122L190 132V86H110V39','M190 159V132L270 122V57H190V39','M30 159V72L110 129V86H190V57H270V39'];
 let body=tracks.map(d=>line(d,'#b8c7d2',5)).join('')+label(230,50,'−'+a)+label(75,92,'−'+b)+label(150,79,'+'+c)+label(230,114,'×'+k);
 if(n)body+=line(routes[n-1],'#de3654',4);
 top.forEach((v,i)=>{
   const x=30+i*80;
   body+=`<rect x="${x-18}" y="5" width="36" height="34" rx="5" stroke="#65888c" fill="#fff"/><circle cx="${x}" cy="176" r="17" fill="#e7f4ff"/>`+label(x,182,bottom[i]);
   if(i<n)body+=label(x,28,v,'#075ec2');
 });
 return svg(300,198,body,'네 줄 사다리');
}
