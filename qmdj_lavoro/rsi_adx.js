// S101 (07/12/2026, Edu: "Prova questi intanto"): divergenza dell'RSI e ADX sui sei anni, per stato del canale del tratto.
// DEFINIZIONI DI CLAUDE: giornaliero = barre 00-21 GMT; RSI 14 e ADX 14 (Wilder) noti alla chiusura del giorno prima.
// Divergenza (trend LONG): negli ultimi 5 giorni il prezzo ha fatto il massimo dei 25 giorni, ma l'RSI di quel giorno e' piu' basso
// dell'RSI al massimo precedente (il massimo dei giorni da 6 a 25 prima). SHORT rovesciato.
const fs=require('fs'),QR=require('/home/claude/storico-trading/qmdj_registro.js');
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const G={};
for(const c in M){const g={};for(const b of M[c]){const d=b.t.slice(0,10),h=+b.t.slice(11,13);if(h>21)continue;const hi=Math.max(b.h??-1e9,b.o,b.c),lo=Math.min(b.l??1e9,b.o,b.c);
  const r=g[d]||(g[d]={d,h:-1e9,l:1e9,c:null,ha0:false});r.h=Math.max(r.h,hi);r.l=Math.min(r.l,lo);if(h===0)r.ha0=true;if(h===21)r.c=b.c;}
  const A=Object.values(g).filter(r=>r.ha0&&r.c!=null&&![0,6].includes(new Date(r.d+'T12:00:00Z').getUTCDay())).sort((a,b)=>a.d<b.d?-1:1);
  // RSI Wilder
  let ag=0,al=0;for(let i=1;i<A.length;i++){const ch=A[i].c-A[i-1].c,u=Math.max(ch,0),dn=Math.max(-ch,0);
    if(i<=14){ag+=u/14;al+=dn/14;if(i===14)A[i].rsi=100-100/(1+ag/(al||1e-12));}else{ag=(ag*13+u)/14;al=(al*13+dn)/14;A[i].rsi=100-100/(1+ag/(al||1e-12));}}
  // ADX Wilder
  let tr=0,pd=0,md=0,adx=null,dxs=[];for(let i=1;i<A.length;i++){const up=A[i].h-A[i-1].h,dw=A[i-1].l-A[i].l,P=up>dw&&up>0?up:0,N=dw>up&&dw>0?dw:0,T=Math.max(A[i].h-A[i].l,Math.abs(A[i].h-A[i-1].c),Math.abs(A[i].l-A[i-1].c));
    if(i<=14){tr+=T;pd+=P;md+=N;}else{tr=tr-tr/14+T;pd=pd-pd/14+P;md=md-md/14+N;}
    if(i>=14){const pi=100*pd/tr,mi=100*md/tr,dx=100*Math.abs(pi-mi)/((pi+mi)||1e-12);if(adx==null){dxs.push(dx);if(dxs.length===14)adx=dxs.reduce((a,b)=>a+b)/14;}else adx=(adx*13+dx)/14;A[i].adx=adx;A[i].pdi=pi;A[i].mdi=mi;}}
  G[c]={A,ix:Object.fromEntries(A.map((r,i)=>[r.d,i]))};}
function diverg(A,i,dir){ // i = ultimo giorno noto
  if(i<26)return null;let b=-1;for(let k=i-24;k<=i;k++){if(b<0||(dir==='LONG'?A[k].h>A[b].h:A[k].l<A[b].l))b=k;}
  if(b<i-4)return false;let p=-1;for(let k=i-24;k<=b-5;k++){if(k<0)continue;if(p<0||(dir==='LONG'?A[k].h>A[p].h:A[k].l<A[p].l))p=k;}
  if(p<0||A[p].rsi==null||A[b].rsi==null)return false;return dir==='LONG'?A[b].rsi<A[p].rsi:A[b].rsi>A[p].rsi;}
const T={};const add=(k,per,ok,pip)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0},{n:0,ok:0,p:0}]))[per];r.n++;if(ok)r.ok++;r.p+=pip;};
const out=[];
for(const x of D){const g=G[x.cross];if(!g)continue;let i=g.ix[x.date];if(i==null)continue;i--;const A=g.A;if(i<30||A[i].adx==null)continue;
  const per=x.date<'2024'?0:1,ok=x.real===x.trend,pip=Math.abs(x.move)*(ok?1:-1);
  const dv=diverg(A,i,x.trend),adx=A[i].adx,cala=A[i].adx<A[i-3].adx,rsi=A[i].rsi,ecc=x.trend==='LONG'?rsi>=70:rsi<=30;
  const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend);const st=p&&p.verso===x.trend&&p.canale?p.canale.stato:'senza canale';
  const lio=(x.liDir==='LONG'||x.liDir==='SHORT')&&x.liDir===x.trend; // Lio col trend
  const B=adx<20?'ADX sotto 20':adx<30?'ADX 20-30':'ADX 30+';
  const reg=(pre)=>{add(pre+'TUTTE',per,ok,pip);add(pre+(dv?'divergenza RSI: SI':'divergenza RSI: no'),per,ok,pip);add(pre+B,per,ok,pip);add(pre+B+(cala?' che cala':' che sale'),per,ok,pip);
    add(pre+(ecc?'RSI in eccesso (70/30)':'RSI non in eccesso'),per,ok,pip);
    add(pre+'canale '+st+' | '+(dv?'divergenza SI':'divergenza no'),per,ok,pip);add(pre+'canale '+st+' | '+B,per,ok,pip);add(pre+'canale '+st+' | ADX '+(cala?'cala':'sale'),per,ok,pip);};
  reg('MERCATO  ');if(lio)reg('LIO col trend  ');
  out.push({d:x.date,c:x.cross,tr:x.trend,ok,pip,dv,adx:+adx.toFixed(1),cala,rsi:+rsi.toFixed(1),st,lio,forza:x.liForza});}
fs.writeFileSync('/tmp/rsi_adx.json',JSON.stringify(out));
console.log('colonne: giornate | col trend | pip col trend     || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort())console.log(k.padEnd(58),T[k].map(r=>String(r.n).padStart(5)+' | '+(r.n?(100*r.ok/r.n).toFixed(0):'-').padStart(3)+'% | '+String(Math.round(r.p)).padStart(7)).join('  ·  '));
