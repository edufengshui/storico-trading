// S90 (02/12/2026). Edu su EURJPY 02/09/2026: "Kun e' attivato ben tre volte [...] La forte attivazione di Kun sottrae energia allo ZF piu' di quanto il TY possa rifornire". Giornate col giorno che attiva il palazzo che lo ZF genera, col ramo del mese: quante ore lo attivano, e quanto non segue.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const R={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; if(Math.abs(B[21].c-B[0].o)/pip<10) continue;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=QO.ore(c,null); const n=O.slice(1,10).filter(o=>o&&o.drenaZFgiornoMese).length; const k=n===0?'nessuna':n<2?'1 ora':n<3?'2 ore':'3+ ore';
  const per=x.date<'2024'?'prima':'dopo'; const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,ns:0}); r.n++; if(x.real!==x.trend) r.ns++; }
for(const k of ['nessuna','1 ora','2 ore','3+ ore']) console.log(k.padEnd(9),['prima','dopo'].map(p=>{const r=R[k+'|'+p]||{n:0,ns:0};return p+': '+r.n+' giornate, non segue '+(r.n?(100*r.ns/r.n).toFixed(0):'-')+'%'}).join(' · '));
