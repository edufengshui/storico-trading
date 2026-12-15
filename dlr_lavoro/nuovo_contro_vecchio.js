// Metodo in prova (ospite = trend) contro il DLR dentro Lio, sulle STESSE carte; squadre identiche saltate (Edu 15/12/2026).
const {leggi}=require('./messaggio_controlla_campione.js'),fs=require('fs');
const R=require('../registro_live.json'),h=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),T=[];
for(const d in R){if(d>='2026-12-15')continue;for(const x of R[d]){const b=h[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;
 const z=leggi(d,x.seed);const id=z.L[0]===z.L[2]&&z.L[1]===z.L[3];const op=x.trend==='LONG'?'SHORT':'LONG',v=r=>r==='pari'||id?null:r==='segue'?x.trend:op;
 const m=String(x.voci||x.decisore).match(/‖.*?DLR (LONG|SHORT)/)||String(x.voci||x.decisore).match(/Da Liu Ren (LONG|SHORT)/);T.push({d,c:x.cross,m:Math.abs(mv),r:mv>0?'LONG':'SHORT',vec:m?m[1]:null,let:v(z.r),msg:v(z.r23)});}}
const s=(n,k,f=t=>1)=>{const a=T.filter(t=>t[k]&&f(t)),w=a.filter(t=>t[k]===t.r);console.log(n.padEnd(48),w.length+'/'+a.length,(100*w.length/a.length).toFixed(0)+'%','pip',a.reduce((q,t)=>q+(t[k]===t.r?t.m:-t.m),0).toFixed(0));};
console.log('giorni',T[0].d,T.at(-1).d,'carte',T.length);
for(const [n,f] of [['tutto',t=>1],['fino al 20/11 (mai lette prima)',t=>t.d<'2026-11-24'],['dal 24/11 (carte su cui e nato)',t=>t.d>='2026-11-24']]){console.log('--',n);
s('DLR dentro Lio, dove parla','vec',f);s('nuovo, quattro letture','let',f);s('nuovo, coi messaggi 2 e 3','msg',f);
const g=t=>f(t)&&t.vec&&t.let;s('stesse carte: DLR vecchio','vec',g);s('stesse carte: nuovo letture','let',g);s('stesse carte: nuovo messaggi','msg',g);
const k=t=>g(t)&&t.vec!==t.msg;s('discordi: vecchio','vec',k);}
