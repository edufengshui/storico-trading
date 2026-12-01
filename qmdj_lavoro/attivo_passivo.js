// S87 (01/12/2026). Edu su EURUSD 15/10/2026: "Xin e' lo stelo del Tien Pan quindi e' attivo. Ren Yin invece e' passivo tiene a se' e richiama".
// Conto: l'ora passiva (richiamaCmd) che viene SUBITO DOPO l'ora attiva (attivaCmdGeneraTY) torna indietro rispetto all'ora prima?
// Base: ogni ora rispetto all'ora prima. Uso: NODE_PATH=node_modules node qmdj_lavoro/attivo_passivo.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const G={}, add=(k,d,torna,rit)=>{const g=(G[k]=G[k]||[[0,0,0],[0,0,0]])[d<'2024'?0:1];g[0]++;g[1]+=torna?1:0;g[2]+=rit;}, L=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const pip=x.cross.includes('JPY')?0.01:0.0001, seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const OQ=QO.ore(c,null), o=[]; for(let i=1;i<=9;i++){ const h=2*i-1; if(!B[h]||!B[h+1]){ o.length=0; break; } const q=OQ[i]||{}; o.push({gz:q.pilastro,m:Math.round((B[h+1].c-B[h].o)/pip),a:!!q.attivaCmdGeneraTY,r:!!q.richiamaCmd}); }
  if(o.length<9) continue;
  for(let i=1;i<9;i++){ if(Math.abs(o[i-1].m)<10) continue; const torna=o[i].m*o[i-1].m<0, rit=-o[i].m*Math.sign(o[i-1].m);
    add('ogni ora dopo un\'ora di almeno 10 pip',x.date,torna,rit);
    if(o[i].r) add('ora PASSIVA (stelo nel di pan dello ZF) dopo un\'ora di almeno 10 pip',x.date,torna,rit);
    if(o[i].r&&o[i-1].a){ add('ora PASSIVA subito dopo l\'ora ATTIVA di almeno 10 pip',x.date,torna,rit); L.push(x.date+' '+x.cross+' '+o[i-1].gz+' '+o[i-1].m+' -> '+o[i].gz+' '+o[i].m); }
    if(o[i].a) add('ora ATTIVA dopo un\'ora di almeno 10 pip',x.date,torna,rit); } }
for(const k of Object.keys(G))console.log(k.padEnd(66),G[k].map(g=>g[0]?g[0]+' ore: torna indietro '+(100*g[1]/g[0]).toFixed(0)+'%, in media '+(g[2]/g[0]).toFixed(1)+' pip di ritorno':'-').join(' · '));
console.log(L.join('\n'));
