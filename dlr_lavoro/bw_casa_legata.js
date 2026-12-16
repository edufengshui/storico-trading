// 16/12/2026, da GBPUSD 03/12: l'ospite ha Brothers-Wealth (per Edu non vince) ma la casa e' legata (3a e 4a in combinazione a sei, per Edu il legame impedisce). Chi vince?
const {metodo}=require('./metodo_s105.js'),fs=require('fs'),n=x=>x.replace('(V)','');
const SEI=[['Zi','Chou'],['Yin','Hai'],['Mao','Xu'],['Chen','You'],['Si','Shen'],['Wu','Wei']],leg=(a,b)=>SEI.some(p=>p.includes(n(a))&&p.includes(n(b))&&n(a)!==n(b));
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};
for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A=[];
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const z=metodo(d,x.seed);if(z)V.push({...z,d,cr:x.cross,mv,vero:(mv>0)===(x.trend==='LONG')?'segue':'non'})}}
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(z)A.push({...z,d:x.date,vero:x.real===x.trend?'segue':'non'})}
const pc=a=>a.filter(t=>t.vero==='segue').length+' su '+a.length;
for(const [nm,T] of [['vivo',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(t=>t.esito!=='salta'),lc=t=>leg(t.L[2],t.L[3]),lo=t=>leg(t.L[0],t.L[1]);
 console.log(nm,'SEGUE: ospite B-W + casa legata',pc(a.filter(t=>t.bo&&!t.bc&&lc(t)&&!lo(t))),'| ospite B-W, casa libera',pc(a.filter(t=>t.bo&&!t.bc&&!lc(t))),'| casa legata senza B-W',pc(a.filter(t=>!t.bo&&!t.bc&&lc(t)&&!lo(t))),'| ospite legato',pc(a.filter(t=>lo(t)&&!lc(t))));
 if(nm==='vivo')for(const t of a.filter(t=>lc(t)&&!lo(t)))console.log('  ',t.d,t.cr,t.L.join(' '),'bo',t.bo,'bc',t.bc,'dice',t.esito,'vero',t.vero,t.mv.toFixed(0))}
