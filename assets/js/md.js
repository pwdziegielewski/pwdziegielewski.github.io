// Animacja na stronie głównej: trójwymiarowa dynamika molekularna i obraz dyfrakcyjny liczony na żywo.
window.animacjaMD=()=>{
const $=s=>document.querySelector(s),en=document.documentElement.lang==='en',t=a=>Array.isArray(a)?a[+en]:a;
const cv=$('#md'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k|0),css=c=>`rgb(${c})`;
const hero=rgb('#440154'),hi=rgb('#2fb59b'),lo=rgb('#fde725');
const NAME={fcc:['fcc, pallad','fcc, palladium'],hcp:['hcp','hcp'],bcc:['bcc, molibden','bcc, molybdenum']};
const CAP={fcc:['Kryształ fcc widziany wzdłuż [111].','An fcc crystal seen along [111].'],hcp:['Pallad ułożony w strukturę hcp, widziany wzdłuż [0001].','Palladium stacked as hcp, seen along [0001].'],bcc:['Kryształ bcc widziany wzdłuż [001].','A bcc crystal seen along [001].']};
const REST=['Obraz po prawej liczy się na żywo z położeń atomów po lewej. Impuls topi środek próbki, a refleksy przechodzą w pierścień cieczy; potem kryształ odrasta od chłodnych brzegów. Poglądowa symulacja 3D, nie wynik z publikacji.','The pattern on the right is computed live from the atoms on the left. The pulse melts the middle of the sample and the spots turn into a liquid ring; the crystal then regrows from the cold edges. Illustrative 3D simulation, not a published result.'];
let W0=0,H0=0,D1=1,kind='fcc',ED=5,left=0,phase=0,gx,gy,I,oc=document.createElement('canvas'),xw=0,cnt=0;
// Dynamika molekularna 3D: pallad (Sutton-Chen) i molibden (Finnis-Sinclair). Jednostki: eV, Å, u.
const KB=8.617e-5,DT=.5,SC={e:4.179e-3,a:3.89,c:108.27,rc:5.4},FS={A:1.887117,d:4.114825,c:3.25,c0:43.4475218,c1:-31.9332978,c2:6.0804249};
const A0=3.89/Math.SQRT2,B0=A0*Math.sqrt(3),C0=3.89/Math.sqrt(3);
const X={fcc:{m:106.42,rc:5.4,cell:[A0,B0,3*C0],nz:2,b:[0,1,2].flatMap(k=>[[0,k/3,k/3],[.5,.5+k/3,k/3]]),t:[300,6000,6000],g:[[2/A0,0,0],[1/A0,3/B0,0],[1/A0,-3/B0,0],[0,0,1/C0]]},
bcc:{m:95.95,rc:4.114825,cell:[3.1472,3.1472,3.1472],nz:3,b:[[0,0,0],[.5,.5,.5]],t:[300,9000,9000],g:[[1/3.1472,1/3.1472,0],[1/3.1472,-1/3.1472,0],[0,0,2/3.1472]]}};
X.hcp={...X.fcc,cell:[A0,B0,2*C0],nz:3,b:[[0,0,0],[.5,.5,0],[0,1/3,.5],[.5,5/6,.5]]};
let M,N3=0,Bx=[1,1,1],r3,v3,f3,rho,o3,nl,np=0,r0,TT=300;
const gs3=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());
function make(k,w,h){M=X[k];M.k=k;M.ed=ED;const nx=Math.max(4,Math.round(w/M.cell[0])),ny=Math.max(3,Math.round(h/M.cell[1]));Bx=[nx*M.cell[0],ny*M.cell[1],M.nz*M.cell[2]];const p=[];
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let l=0;l<M.nz;l++)for(const b of M.b)p.push((i+b[0]+.25)*M.cell[0]%Bx[0],((j+b[1]+.1)%ny)*M.cell[1],(l+b[2]+.1)*M.cell[2]);
 N3=p.length/3;r3=Float64Array.from(p);v3=new Float64Array(3*N3);f3=new Float64Array(3*N3);rho=new Float64Array(N3);o3=new Float64Array(N3).fill(1);r0=new Float64Array(3*N3);nl=new Int32Array(N3*110);TT=300;const s=Math.sqrt(KB*300*2/M.m);for(let i=0;i<3*N3;i++)v3[i]=s*gs3();list();return force3()}
function list(){np=0;const R=(M.rc+.7)**2,[a,b,c]=Bx;r0.set(r3);for(let i=0;i<N3;i++)for(let j=i+1;j<N3;j++){let x=r3[3*i]-r3[3*j];x-=a*Math.round(x/a);if(x*x>R)continue;let y=r3[3*i+1]-r3[3*j+1];y-=b*Math.round(y/b);if(x*x+y*y>R)continue;let z=r3[3*i+2]-r3[3*j+2];z-=c*Math.round(z/c);if(x*x+y*y+z*z<R&&np+1<nl.length){nl[np++]=i;nl[np++]=j}}}
function force3(){const [a,b,c]=Bx,R=M.rc**2,bcc=M.k=='bcc';f3.fill(0);rho.fill(0);let U=0;
 const D=force3.d&&force3.d.length>=np*2?force3.d:(force3.d=new Float64Array(np*3));
 for(let p=0;p<np;p+=2){const i=nl[p]*3,j=nl[p+1]*3;let x=r3[i]-r3[j],y=r3[i+1]-r3[j+1],z=r3[i+2]-r3[j+2];x-=a*Math.round(x/a);y-=b*Math.round(y/b);z-=c*Math.round(z/c);const q=x*x+y*y+z*z,o=p*2;D[o]=x;D[o+1]=y;D[o+2]=z;D[o+3]=q;if(q>=R)continue;
  const e=Math.sqrt(q);let h;if(bcc)h=(e-FS.d)**2;else{const s2=SC.a*SC.a/q;h=s2*s2*s2*SC.a/e}rho[nl[p]]+=h;rho[nl[p+1]]+=h}
 for(let i=0;i<N3;i++){const s=Math.sqrt(rho[i]||1e-9);U-=(bcc?FS.A:SC.e*SC.c)*s;rho[i]=(bcc?FS.A:SC.e*SC.c)/(2*s)}
 for(let p=0;p<np;p+=2){const o=p*2,q=D[o+3];if(q>=R)continue;const i=nl[p],j=nl[p+1],e=Math.sqrt(q);let dV,dh;
  if(bcc){dh=2*(e-FS.d);dV=0;if(e<FS.c){const g=FS.c0+FS.c1*e+FS.c2*q,u=e-FS.c;U+=u*u*g;dV=2*u*g+u*u*(FS.c1+2*FS.c2*e);}if(e<2.5)dV-=60*(2.5-e)**2}
  else{const s2=SC.a*SC.a/q,s6=s2*s2*s2,s12=SC.e*s6*s6;dh=-7*s6*SC.a/q;dV=-12*s12/e;U+=s12}
  let k=-(dV-(rho[i]+rho[j])*dh)/e;const x=k*D[o],y=k*D[o+1],z=k*D[o+2];f3[3*i]+=x;f3[3*i+1]+=y;f3[3*i+2]+=z;f3[3*j]-=x;f3[3*j+1]-=y;f3[3*j+2]-=z}
 return U}
// impuls grzeje środek próbki; brzeg pozostaje zimny i jest zarodkiem krystalizacji
let seed=false;
function step3(){const n=3*N3,k=DT/2/M.m,gm=seed?.03:.03,c=Math.exp(-DT*gm);let mv=0;
 for(let i=0;i<n;i++)v3[i]+=k*f3[i];
 for(let i=0;i<N3;i++){const ed=Math.min(r3[3*i],Bx[0]-r3[3*i]),T=seed&&ed<M.ed?Math.min(TT,300):TT,s=Math.sqrt((1-c*c)*KB*T/M.m);for(let d=0;d<3;d++){const u=3*i+d;v3[u]=v3[u]*c+s*gs3();r3[u]+=DT*v3[u];if(r3[u]<0){r3[u]+=Bx[d];r0[u]+=Bx[d]}else if(r3[u]>=Bx[d]){r3[u]-=Bx[d];r0[u]-=Bx[d]}}
  const a=r3[3*i]-r0[3*i],b=r3[3*i+1]-r0[3*i+1],e=r3[3*i+2]-r0[3*i+2];mv=Math.max(mv,a*a+b*b+e*e)}
 if(mv>.1225)list();force3();for(let i=0;i<n;i++)v3[i]+=k*f3[i]}
function order3(a=.3){const g=M.g,s=new Float64Array(N3),n=new Uint8Array(N3),R=M.k=='bcc'?12.2:11.5,D=force3.d;
 for(let p=0;p<np;p+=2){const o=p*2;if(D[o+3]>R)continue;let h=0;for(const G of g)h+=Math.cos(6.283185*(G[0]*D[o]+G[1]*D[o+1]+G[2]*D[o+2]));h/=g.length;s[nl[p]]+=h;s[nl[p+1]]+=h;n[nl[p]]++;n[nl[p+1]]++}
 let m=0;for(let i=0;i<N3;i++){o3[i]+=((n[i]?s[i]/n[i]:0)-o3[i])*a;m+=o3[i]}return m/N3}

function scatter(a){const n=N3,h=gy>>1,dq=2*6.4/Math.min(gx,gy),cX=new Float32Array(n*gx),sX=new Float32Array(n*gx),c=new Float32Array(n),s=new Float32Array(n);
 for(let i=0;i<n;i++){const X=r3[3*i],w=(Math.sin(Math.PI*X/Bx[0])*Math.sin(Math.PI*r3[3*i+1]/Bx[1]))**2;for(let p=0;p<gx;p++){const f=(p-gx/2+.5)*dq*X;cX[i+n*p]=Math.cos(f)*w;sX[i+n*p]=Math.sin(f)*w}}
 for(let q=0;q<h;q++){const Q=(q-gy/2+.5)*dq;for(let i=0;i<n;i++){const f=Q*r3[3*i+1];c[i]=Math.cos(f);s[i]=Math.sin(f)}
  for(let p=0;p<gx;p++){let r=0,m=0;const o=n*p;for(let i=0;i<n;i++){r+=cX[i+o]*c[i]-sX[i+o]*s[i];m+=cX[i+o]*s[i]+sX[i+o]*c[i]}const v=(r*r+m*m)/(n*.14),e=p+gx*q;I[e]+=(v-I[e])*a;I[gx*gy-1-e]=I[e]}}}
function tag(s,X){cx.font=`600 ${14*D1}px Archivo,Arial,sans-serif`;const w=cx.measureText(s).width;cx.fillStyle=css(hero);cx.fillRect(X,cv.height-30*D1,w+20*D1,30*D1);cx.fillStyle='#fff';cx.fillText(s,X+10*D1,cv.height-10*D1)}
let balls={},bR=0;
function ball(a,z,R){if(R!=bR){bR=R;balls={}}const k=a*6+z;if(balls[k])return balls[k];const c=balls[k]=document.createElement('canvas'),g=c.getContext('2d'),f=.42+.58*z/5,m=q=>css(mix(hero,q,f)),b=mix(lo,hi,a/12);c.width=c.height=Math.ceil(2*R);const G=g.createRadialGradient(R*.68,R*.6,R*.05,R*.9,R*.88,R*1.12);G.addColorStop(0,m(mix(b,[255,255,255],.8)));G.addColorStop(.28,m(b));G.addColorStop(.72,m(mix(b,[20,0,40],.38)));G.addColorStop(1,m(mix(b,[20,0,40],.8)));g.fillStyle=G;g.beginPath();g.arc(R,R,R-.5,0,7);g.fill();return c}
function draw(){const w=xw-4*D1,h=cv.height,S=Math.max(w/Bx[0],h/Bx[1]),ox=(w-Bx[0]*S)/2,oy=(h-Bx[1]*S)/2,id=[...Array(N3).keys()].sort((a,b)=>r3[3*a+2]-r3[3*b+2]),R=S*.86;
 cx.clearRect(0,0,cv.width,h);cx.save();cx.beginPath();cx.rect(0,0,w,h);cx.clip();
 for(const i of id){const t=Math.max(0,Math.min(1,(o3[i]-.25)/.4)),z=r3[3*i+2]/Bx[2];cx.drawImage(ball(t*12|0,Math.min(5,z*6|0),R),ox+r3[3*i]*S-R,oy+r3[3*i+1]*S-R)}cx.restore();
 const c=oc.getContext('2d'),im=c.createImageData(gx,gy);for(let k=0;k<gx*gy;k++){const v=Math.min(1,Math.log1p(I[k])/4.6),q=v<.5?mix(hero,hi,v/.5):mix(hi,lo,(v-.5)/.5);im.data.set([...q,255],k*4)}c.putImageData(im,0,0);cx.imageSmoothingQuality='high';cx.drawImage(oc,xw,0,cv.width-xw,h);
 cx.fillStyle=css(hero);cx.beginPath();cx.arc(xw+(cv.width-xw)/2,h/2,Math.min(cv.width-xw,h)*.09,0,7);cx.fill();tag(en?'Atoms':'Atomy',0);tag(en?'Detector':'Detektor',xw)}
const temp=$('#temp'),tv=()=>{$('#tv').textContent=Math.round(TT/10)*10+' K'};
function setT(v){TT=v;temp.value=v;tv()}
// kolejne etapy po impulsie: grzanie, chłodzenie z krystalizacją, powrót do 300 K
function adv(){step3();if(phase&&--left<=0){if(phase==1){phase=2;left=2600;setT(kind=='bcc'?2400:1100)}else if(phase==2){phase=0;seed=false;setT(300)}}}
function pulse(){phase=1;left=550;seed=true;setT(M.t[2]);if(still){for(let k=0;k<550;k++)adv();for(let k=0;k<8;k++)order3();scatter(1);draw()}}
function start(k){kind=k;const w=xw/D1,h=H0,s=Math.sqrt(960/(w*h)),wa=Math.max(22,w*s);ED=wa<30?4:5;phase=0;seed=false;make(k,wa,wa*h/w);temp.min=300;temp.max=M.t[1];temp.step=10;setT(300);for(let i=0;i<60;i++)step3();for(let i=0;i<6;i++)order3();
 const g=Math.min(cv.width-xw,cv.height),f=v=>Math.min(140,Math.round(72*v/g/2)*2);gx=f(cv.width-xw);gy=f(cv.height);I=new Float32Array(gx*gy);oc.width=gx;oc.height=gy;scatter(1);ctl();draw()}
function ctl(){const c=t(CAP[kind])+' '+t(REST);$('#cap').textContent=c;cv.setAttribute('aria-label',c);$('#str').innerHTML=Object.keys(NAME).map(k=>`<button data-k="${k}" aria-pressed="${k==kind}">${t(NAME[k])}</button>`).join('')}
function size(){const a=cv.clientWidth,b=cv.clientHeight;if(!a||(a==W0&&Math.abs(b-H0)<80))return;W0=a;H0=b;D1=Math.min(2,devicePixelRatio||1);cv.width=a*D1;cv.height=b*D1;xw=cv.width/2|0;start(kind)}
function tick(){if(!cv.isConnected)return;if(!still&&W0&&!document.hidden&&cv.clientWidth){const r=cv.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const s=performance.now();let k=0;do adv();while(++k<6&&performance.now()-s<9);order3(.15);if(cnt++%3==0)scatter(.25);draw()}}requestAnimationFrame(tick)}
$('#pulse').onclick=pulse;temp.oninput=()=>{phase=0;seed=false;TT=+temp.value;tv();if(still){for(let k=0;k<400;k++)step3();for(let k=0;k<8;k++)order3();scatter(1);draw()}};
$('#str').onclick=e=>{const b=e.target.closest('button');if(b)start(b.dataset.k)};
// cytaty: [oryginał łaciński lub '', po polsku, po angielsku, źródło pl, źródło en]
const ro=new ResizeObserver(size);ro.observe(cv);size();tick();
};
