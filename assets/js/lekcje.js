// Interaktywne rysunki na stronach tematów. Nazwa rysunku pochodzi z pola „animacja” w pliku tematu.
window.rysunekTematu=()=>{
const $=s=>document.querySelector(s),en=document.documentElement.lang==='en',t=a=>Array.isArray(a)?a[+en]:a;
const RYS={'lennard-jones':[0,['Odległość r/σ','Distance r/σ'],[.97,2.5,.01,1.4]],'calkowanie':[1,['Krok czasowy ωΔt','Time step ωΔt'],[.01,.6,.01,.12]],'rozklad-par':[2,['Poszerzenie pików','Peak broadening'],[.015,.14,.005,.04]]};
const wyb=RYS[$('#fig').dataset.animacja];if(!wyb)return;
let lk=0,lv=0,fb='fcc';
const line=(p,x,y,c,w=2.5)=>`<path d="M${p.map(q=>x(q[0]).toFixed(1)+' '+y(q[1]).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}"/>`,num=(v,d=2)=>v.toFixed(d).replace('.',en?'.':',').replace('-','−');
const txt=(x,y,s,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
function fig(){const s=$('#fig');if(!s)return;const W=s.clientWidth||600,H=Math.min(400,Math.max(280,W*.42)),Y='#fde725',G='#2fb59b';s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';let h='';const gr=`<defs><radialGradient id="kk" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#d9fff4"/><stop offset=".35" stop-color="${G}"/><stop offset="1" stop-color="#0c4a4a"/></radialGradient></defs>`;
 if(lk==0){const x=r=>40+(r-.9)/1.7*(W-60),y=v=>H*.58-v*H*.28,u=r=>4*(r**-12-r**-6),P=[];for(let r=.97;r<=2.55;r+=.01)P.push([r,Math.min(1.9,u(r))]);const F=24*(2*lv**-13-lv**-7);
  h=gr+line([[.9,0],[2.6,0]],x,y,'#ffffff80',1)+line(P,x,y,G,3)+`<circle cx="${x(lv)}" cy="${y(Math.min(1.9,u(lv)))}" r="7" fill="${Y}"/>`+txt(x(2.6),y(0)-8,'r/σ','end')+txt(W-20,30,`E = ${num(u(lv))} ε`,'end')+txt(W-20,54,`F = ${num(F)} ε/σ`,'end')+(()=>{const R=22,d=lv*2*R,c=W*.6;return `<circle cx="${c-d/2}" cy="${H*.16+10}" r="${R}" fill="url(#kk)"/><circle cx="${c+d/2}" cy="${H*.16+10}" r="${R}" fill="url(#kk)"/>`})()}
 if(lk==1){const R=H*.2,X=v=>W/2+v*R,Z=v=>H/2-v*R,E=[],V=[];let a=1,b=0,c=1,d=0;for(let i=0;i<=20/lv;i++){E.push([a,b]);V.push([c,d]);const n=a+lv*b;b-=lv*a;a=n;if(Math.hypot(a,b)>4)break;d-=lv/2*c;c+=lv*d;d-=lv/2*c}
  h=`<clipPath id="cc"><rect width="${W}" height="${H}"/></clipPath><g clip-path="url(#cc)">`+line([[-9,0],[9,0]],X,Z,'#ffffff50',1)+line([[0,-9],[0,9]],X,Z,'#ffffff50',1)+line(E,X,Z,Y,2)+line(V,X,Z,G,3)+'</g>'+`<g fill="${Y}">${txt(16,28,'Euler')}</g><g fill="#5fe0c4">${txt(16,52,'Verlet')}</g>`+txt(W-12,H/2-8,en?'position':'położenie','end')+txt(W/2+8,20,en?'velocity':'prędkość')}
 if(lk==2){const sh=k=>{const o={},B=k=='bcc'?[[0,0,0],[.5,.5,.5]]:[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]],nn=k=='bcc'?Math.sqrt(3)/2:Math.SQRT1_2;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)for(let l=-5;l<=5;l++)for(const q of B){const r=Math.hypot(i+q[0],j+q[1],l+q[2])/nn;if(r>.1&&r<4.2)o[r.toFixed(4)]=(o[r.toFixed(4)]||0)+1}return [Object.entries(o),B.length*nn**3]},[S,rh]=sh(fb),P=[];let m=0;for(let r=.6;r<=3.6;r+=.008){let g=0;for(const [d,c] of S){const w=lv*Math.sqrt(d);g+=c*Math.exp(-((r-d)**2)/2/w/w)/(w*2.5066)}g/=4*Math.PI*r*r*rh;P.push([r,g]);m=Math.max(m,g)}
  const x=r=>40+(r-.6)/3*(W-60),y=v=>H-34-v/m*(H-80);h=line([[.6,0],[3.6,0]],x,y,'#ffffff80',1)+line([[.6,1],[3.6,1]],x,y,'#ffffff40',1)+line(P,x,y,fb=='bcc'?Y:'#5fe0c4',2.5)+txt(16,28,'g(r), '+fb)+txt(W-20,H-12,en?'r / nearest-neighbour distance':'r / odległość najbliższych sąsiadów','end')}
 s.innerHTML=h}
lk=wyb[0];lv=wyb[2][3];$('#lsl').textContent=t(wyb[1]);
const r=$('#lr');[r.min,r.max,r.step]=wyb[2];r.value=lv;r.oninput=()=>{lv=+r.value;fig()};
const guziki=()=>{$('#lb').innerHTML=['fcc','bcc'].map(k=>`<button data-k="${k}" aria-pressed="${k==fb}">${k}</button>`).join('')};
$('#lb').hidden=lk!=2;guziki();$('#lb').onclick=e=>{const b=e.target.closest('button');if(b){fb=b.dataset.k;guziki();fig()}};
const ro=new ResizeObserver(fig);ro.observe($('#fig'));fig();
};
