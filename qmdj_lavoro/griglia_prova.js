// 30/11/2026 (S83). Prova delle modifiche concrete: 1) voce "5 giorni di fila col trend -> non segue" nella bilancia (peso W);
// 2) griglia ZF/TY contraria alla carta di oggi -> il qimen resta fermo. Misura: bilancia giusta e carte, prima del 2024 · dal 2024.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/griglia_prova.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real).sort((a,b)=>a.date<b.date?-1:1);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const O={}; for(const c in H) for(const b of H[c]) if(b.t.slice(11,13)==='00') O[c+b.t.slice(0,10)]=b.o;
const R={}, add=(k,x,v,pip)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[x.date<'2024'?0:1]; g[0]++; g[1]+=v; g[2]+=pip;};
const byc={};
for(const x of D){ const o=O[x.cross+x.date]; if(o==null) continue; const seed=parseInt(f3(o),10), p=x.date.split('-').map(Number); let b;
  try{ b=Q.bilancia(Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]),x.trend); }catch(e){ continue; } if(!b) continue;
  x.m=(x.trend==='LONG'?b.long-b.short:b.short-b.long); x.ok=x.real===x.trend?1:0; (byc[x.cross]=byc[x.cross]||[]).push(x); }
const val=(k,x,m)=>{ if(m===0) return; const d=m>0?1:0, g=d===x.ok; add(k,x,g?1:0,(g?1:-1)*Math.abs(x.move||0)); };
for(const c in byc){ const L=byc[c];
  for(let i=0;i<L.length;i++){ const x=L[i], P=i>=5?L.slice(i-5,i):null, stesso=P&&!P.some(p=>p.trend!==x.trend);
    const fila=stesso&&P.every(p=>p.ok), som=stesso?P.reduce((s,p)=>s+p.m,0):0, contraria=stesso&&((som>0&&x.m<0)||(som<0&&x.m>0));
    val('0 bilancia com\'e\' oggi',x,x.m);
    for(const W of [1,2,3]) val('1 voce "5 di fila col trend -> non segue" peso '+W,x,x.m-(fila?W:0));
    val('2 griglia ZF/TY contraria -> fermo',x,contraria?0:x.m);
    val('3 tutte e due (peso 2 + fermo)',x,contraria?0:x.m-(fila?2:0));
    if(fila) { val('   solo le carte dopo 5 di fila: bilancia com\'e\'',x,x.m); val('   solo le carte dopo 5 di fila: con la voce peso 2',x,x.m-2); val('   solo le carte dopo 5 di fila: con la voce peso 3',x,x.m-3); }
    // Lio
    if(x.liv==='LI'&&x.liDir){ const g=x.liDir===x.real; add('L Lio, tutti i trade',x,g?1:0,(g?1:-1)*Math.abs(x.move||0));
      if(fila){ add('L Lio dopo 5 di fila, Lio '+(x.liDir===x.trend?'COL':'CONTRO il')+' trend',x,g?1:0,(g?1:-1)*Math.abs(x.move||0)); } } } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(7)+' pip';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(60),f(R[k][0]),'·',f(R[k][1]));
