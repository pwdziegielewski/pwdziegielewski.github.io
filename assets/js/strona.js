window.uruchom=()=>{
const $=s=>document.querySelector(s),en=document.documentElement.lang==='en';
// losowy cytat: po polsku na polskiej stronie, po łacinie lub angielsku na angielskiej
if($('#cytaty')){
  const C=JSON.parse($('#cytaty').textContent),q=C[Math.random()*C.length|0],B=$('#cytat');
  const el=(n,x,c,l)=>{const e=document.createElement(n);e.textContent=x;if(c)e.className=c;if(l)e.lang=l;return e};
  const w=en?(q.lacina?[el('p',q.lacina,'','la'),el('p',q.tekst_en,'tr')]:[el('p',q.tekst_en)]):[el('p',q.tekst_pl),...(q.lacina?[el('p',q.lacina,'tr','la')]:[])];
  B.replaceChildren(...w,el('footer',en?q.zrodlo_en:q.zrodlo_pl));
}
// filtr publikacji; przyciski bez pasujących prac są ukryte
if($('#filtr')){
  const F=$('#filtr'),P=[...document.querySelectorAll('#pubs li')];F.hidden=false;
  for(const b of F.children)b.hidden=!!b.dataset.k&&!P.some(p=>p.dataset.temat===b.dataset.k);
  F.onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of F.children)x.setAttribute('aria-pressed',x===b);for(const p of P)p.hidden=!!b.dataset.k&&p.dataset.temat!==b.dataset.k};
}
if($('#md'))window.animacjaMD();
if($('#fig'))window.rysunekTematu();
};
window.uruchom();
