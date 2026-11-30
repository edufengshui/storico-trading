// 30/11/2026: la fine del tratto vista dalla CARTA. Nei primi 3 giorni dopo l'estremo di un tratto (quando l'EMA segna ancora il trend
// vecchio e il prezzo sta girando) la bilancia del qimen e Lio dicono "non segue" piu' del solito? Tratti come in nascita_trend.js.
// Base /tmp/dump.json. Uso: NODE_PATH=node_modules node qmdj_lavoro/fine_trend_carta.js [soglia 4] [lunghezza minima 10]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const SOG=+(process.argv[2]||4), LMIN=+(process.argv[3]||10), med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const FL={}, O={};
for(const c in H){ const days={}; for(const b of H[c]){ (days[b.t.slice(0,10)]=days[b.t.slice(0,10)]||[]).push(b); if(b.t.slice(11,13)==='00') O[c+b.t.slice(0,10)]=b.o; }
  const ds=Object.keys(days).sort(), C=ds.map(d=>days[d][days[d].length-1].c), Rg=ds.map(d=>Math.max(...days[d].map(b=>Math.max(b.o,b.c)))-Math.min(...days[d].map(b=>Math.min(b.o,b.c))));
  let dir=0, ext=60; const piv=[];
  for(let i=61;i<ds.length;i++){ const u=med(Rg.slice(i-60,i));
    if(dir===0){ if(Math.abs(C[i]-C[60])>SOG*u){ dir=C[i]>C[60]?1:-1; ext=i; } continue; }
    if((C[i]-C[ext])*dir>0) ext=i; else if((C[ext]-C[i])*dir>SOG*u){ piv.push({i:ext,u,dir}); dir=-dir; ext=i; } }
  for(let k=1;k<piv.length;k++){ const a=piv[k-1], b=piv[k], len=Math.abs(C[b.i]-C[a.i])/a.u; if(len<LMIN) continue;
    for(let j=1;j<=3;j++) if(ds[b.i+j]) FL[c+ds[b.i+j]]={j,old:b.dir>0?'LONG':'SHORT'};      // b.dir = verso del tratto che finisce in b
    for(let j=-2;j<=0;j++) if(ds[b.i+j]) FL[c+ds[b.i+j]]={j,old:b.dir>0?'LONG':'SHORT'}; } }
const R={}, add=(k,per,v)=>{const g=(R[k]=R[k]||[[0,0],[0,0]])[per]; g[0]++; g[1]+=v;};
for(const x of D){ const o=O[x.cross+x.date]; if(o==null) continue; const fl=FL[x.cross+x.date], per=x.date<'2024'?0:1;
  const gruppo=!fl?'0 giorni qualunque':fl.old!==x.trend?null:fl.j<=0?'1 ultimi 3 giorni del tratto (l\'estremo e i 2 prima)':'2 primi 3 giorni dopo l\'estremo (EMA ancora col vecchio trend)'; if(!gruppo) continue;
  const seed=parseInt(f3(o),10), p=x.date.split('-').map(Number); let c,b; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); b=Q.bilancia(c,x.trend); }catch(e){ continue; } if(!b) continue;
  add(gruppo+' | il mercato segue il trend',per,x.real===x.trend?1:0);
  if(b.dir){ add(gruppo+' | la bilancia dice NON segue',per,b.segue?0:1); add(gruppo+' | bilancia giusta',per,b.dir===x.real?1:0); }
  if(x.liv==='LI'&&x.liDir){ add(gruppo+' | Lio va CONTRO il trend',per,x.liDir!==x.trend?1:0); add(gruppo+' | Lio giusto',per,x.liDir===x.real?1:0); } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+')';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(96),f(R[k][0]),'·',f(R[k][1]));
