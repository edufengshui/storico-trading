// S107 (Edu 16/12/2026: "Con EMA non definita non si trada. Non abbiamo i pip macinati"; "Mezzo pip e' poco, non c'e' un trend ancora").
// Trade di Lio saltati per definizione di "trend non definito": pendenza della EMA 12 sotto soglia, e/o tratto del contatore dei pip ancora del verso vecchio.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const QR=require(__dirname+'/../qmdj_registro.js'),fs=require('fs'),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),D=JSON.parse(fs.readFileSync('/tmp/dump.json')),R=require('../registro_live.json');
const E={};for(const c in H){const G={},pf=c.includes('JPY')?100:1e4;for(const b of H[c])if(+b.t.slice(11,13)<=21)(G[b.t.slice(0,10)]??=[]).push(b);const cl=[];
 for(const d of Object.keys(G).sort()){const w=new Date(d+'T00:00Z').getUTCDay();if(w===0||w===6||G[d].length<18)continue;if(cl.length>=13){let e=0;for(let j=0;j<12;j++)e+=cl[j];e/=12;const s=[e];for(let i=12;i<cl.length;i++){e=cl[i]*2/13+e*11/13;s.push(e)}const n=s.length,q=(s[n-1]-s[n-2])*pf;let run=1;for(let k=n-2;k>=1;k--){if(((s[k]-s[k-1])>0)===(q>0))run++;else break}E[c+'|'+d]={v:q>0?'LONG':'SHORT',p:Math.abs(q),run}}cl.push(G[d].at(-1).c)}}
const V=[],A=[],cp=(c,d,t)=>{try{const p=QR.contatorePip('/tmp/storia',c,d,t);return p&&p.verso?{vs:p.verso,f:p.forza,su:p.su,giu:p.giu}:null}catch(e){return null}};
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const e=E[x.cross+'|'+d],b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!e||e.v!==x.trend||!b.length||!/^(LONG|SHORT)$/.test(x.signal))continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);V.push({d,c:x.cross,e,k:cp(x.cross,d,x.trend),t:x.trend,pip:x.signal==='LONG'?mv:-mv})}}
for(const x of D){const e=E[x.cross+'|'+x.date];if(!e||e.v!==x.trend||!x.real||!/^(LONG|SHORT)$/.test(x.liDir))continue;A.push({d:x.date,c:x.cross,e,k:cp(x.cross,x.date,x.trend),t:x.trend,pip:Math.abs(x.move)*(x.liDir===x.real?1:-1)})}
const r=(nm,f)=>console.log(nm.padEnd(44),[V,A.filter(t=>t.d<'2024'),A.filter(t=>t.d>='2024')].map(T=>{const a=T.filter(f);return String(a.length).padStart(4)+' su '+T.length+', vinti '+(a.length?(100*a.filter(t=>t.pip>0).length/a.length).toFixed(0):'-')+'%, pip '+Math.round(a.reduce((s,t)=>s+t.pip,0))}).join(' | '));
const vecchio=t=>t.k&&t.k.vs!==t.t;
r('tutti i trade di Lio',t=>true);for(const s of [.5,1,1.5,2,3,4])r('pendenza sotto '+s,t=>t.e.p<s);
r('tratto del contatore ancora del verso vecchio',vecchio);for(const s of [1,2,3,4])r('tratto vecchio E pendenza sotto '+s,t=>vecchio(t)&&t.e.p<s);for(const s of [1,2,3])r('tratto vecchio O pendenza sotto '+s,t=>vecchio(t)||t.e.p<s);
for(const n of [1,2,3,5])r('verso EMA nato da '+n+' giorni o meno',t=>t.e.run<=n);for(const n of [2,3,5])r('tratto vecchio E eta\' fino a '+n,t=>vecchio(t)&&t.e.run<=n);
console.log(V.filter(vecchio).map(t=>t.d+' '+t.c+' pend '+t.e.p.toFixed(2)+' eta '+t.e.run+' contatore '+t.k.vs+' +'+t.k.su+'/-'+t.k.giu+' pip '+Math.round(t.pip)).join('\n'));
