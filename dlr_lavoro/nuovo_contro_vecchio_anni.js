const {leggi}=require('./messaggio_controlla_campione.js'),fs=require('fs');
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const R=require('../registro_live.json');let ss=0,sn=0;
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)};const T=[];
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=leggi(x.date,f3(op));if(!z)continue;const q=(R[x.date]||[]).find(y=>y.cross===x.cross);if(q){sn++;if(q.seed===f3(op)&&q.trend===x.trend)ss++;}
 const id=z.L[0]===z.L[2]&&z.L[1]===z.L[3];const v=r=>r==='pari'||id?null:r==='segue'?x.trend:x.trend==='LONG'?'SHORT':'LONG';T.push({d:x.date,r:x.real,m:Math.abs(x.move),vec:/LONG|SHORT/.test(x.DLR)?x.DLR:null,let:v(z.r),msg:v(z.r23)});}
console.log('carte',T.length,'fino al',T.at(-1).d,'| seme e trend uguali al registro',ss+'/'+sn);
const p=(a,k)=>{const w=a.filter(t=>t[k]===t.r).length;return `${(100*w/a.length).toFixed(0)}% ${a.reduce((q,t)=>q+(t[k]===t.r?t.m:-t.m),0).toFixed(0)} pip`};
const row=(n,f)=>{const a=T.filter(t=>f(t)&&t.vec&&t.msg);console.log(n.padEnd(14),a.length,'| vecchio',p(a,'vec'),'| letture',p(a,'let'),'| coi messaggi',p(a,'msg'))};
for(const y of ['2020','2021','2022','2023','2024','2025','2026'])row(y,t=>t.d.startsWith(y));row('tutti',t=>1);row('prima 2024',t=>t.d<'2024');row('dal 2024',t=>t.d>='2024');
