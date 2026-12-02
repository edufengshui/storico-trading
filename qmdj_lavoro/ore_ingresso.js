// S92 (02/12/2026, Edu: "Vorrei aprire le posizioni nelle ore indicate nelle carte OAP per tenerle fino alla fine"). Conto sullo storico:
// trade aperto all'inizio di ogni ora segnata da Q.oreCarta (verso della somma delle forme) e chiuso alle 21 GMT.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/ore_ingresso.js   (base /tmp/dump.json)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const T=[], giorni={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=Q.oreCarta(c,x.trend); let primo=true;
  for(const o of O){ const b=B[o.ora_gmt]; if(!b) continue; const s=o.dir==='LONG'?1:-1; const r=Math.round((B[21].c-b.o)/pip*s);
    T.push({d:x.date,c:x.cross,r,primo,segue:o.segue}); primo=false; giorni[x.date]=(giorni[x.date]||0)+1; } }
const riga=(n,A)=>{ const o=[n.padEnd(34)]; for(const per of [d=>d<'2024',d=>d>='2024']){ const a=A.filter(t=>per(t.d)), k=a.length; o.push(k?k+' trade, vinti '+(100*a.filter(t=>t.r>0).length/k).toFixed(1)+'%, media '+(a.reduce((s,t)=>s+t.r,0)/k).toFixed(1)+' pip, totale '+a.reduce((s,t)=>s+t.r,0):'-'); } console.log(o.join(' · ')); };
riga('tutte le ore segnate',T); riga('solo la prima ora per cross',T.filter(t=>t.primo)); riga('ore "segue"',T.filter(t=>t.segue)); riga('ore "non segue"',T.filter(t=>!t.segue));
riga('prima ora, "segue"',T.filter(t=>t.primo&&t.segue)); riga('prima ora, "non segue"',T.filter(t=>t.primo&&!t.segue));
const g=Object.values(giorni); console.log('ore segnate per giornata (tutti i cross): media',(g.reduce((a,b)=>a+b,0)/g.length).toFixed(1),'massimo',Math.max(...g));
