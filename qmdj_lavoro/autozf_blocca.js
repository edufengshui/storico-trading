// S99: la forma di Edu su EURUSD 04/12/2026 (autoZFblocca). Quante ore la mostrano, e cosa fa il cross rispetto al trend:
// nell'ora (2 barre) e dall'inizio dell'ora alle 21 GMT. Sopra SOGLIA pip nell'ora (default 0). DATO=1: solo l'ora del dato USA.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const dst=d=>{const y=+d.slice(0,4); const s=new Date(Date.UTC(y,2,1)); s.setUTCDate(1+((7-s.getUTCDay())%7)+7); const e=new Date(Date.UTC(y,10,1)); e.setUTCDate(1+((7-e.getUTCDay())%7)); const t=new Date(d+'T12:00:00Z'); return t>=s&&t<e;};
const SO=+(process.env.SOGLIA||0), R={}, casi=[];
const add=(k,per,a,b)=>{const r=R[k+'|'+per]||(R[k+'|'+per]={n:0,ora:0,pOra:0,fine:0,pFine:0}); r.n++; if(a>0) r.ora++; r.pOra+=a; if(b>0) r.fine++; r.pFine+=b;};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
  const p=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const O=QO.ore(c,null), pip=x.cross.includes('JPY')?0.01:0.0001, s=x.trend==='LONG'?1:-1, per=x.date<'2024'?'prima':'dopo';
  for(let i=1;i<=10;i++){ const o=O[i]; if(!o||!(process.env.FLAG||'autoZFblocca').split(',').every(f=>o[f])) continue; const h=2*i-1; if(!B[h]||!B[h+1]) continue;
    if(process.env.DATO && BR[i]!==(dst(x.date)?'午':'未')) continue;
    const a=s*(B[h+1].c-B[h].o)/pip, b=s*(B[21].c-B[h].o)/pip; if(Math.abs(a)<SO) continue;
    add('autoZFblocca',per,a,b); casi.push([x.cross,x.date,o.pilastro,h,Math.round(a),Math.round(b)]); } }
for(const k in R){const r=R[k]; console.log(k.padEnd(22),r.n+' ore · nell\'ora con il trend '+(100*r.ora/r.n).toFixed(0)+'% pip '+Math.round(r.pOra)+' · fino alle 21 con il trend '+(100*r.fine/r.n).toFixed(0)+'% pip '+Math.round(r.pFine));}
if(process.env.LISTA) casi.sort((a,b)=>Math.abs(b[4])-Math.abs(a[4])).slice(0,+process.env.LISTA).forEach(c=>console.log(c.join(' ')));
