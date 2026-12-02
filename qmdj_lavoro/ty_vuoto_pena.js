// S91 (02/12/2026). Edu su EURJPY 09/12/2025: "Il TY e' vuoto e ha una penalita' interna". Giornate con il TY vuoto coi vuoti del giorno e penalizzato
// (tyVuotoPena di qmdj_ore.js): quante seguono, e la bilancia di oggi. Uso: NODE_PATH=node_modules node qmdj_lavoro/ty_vuoto_pena.js [soglia]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.move>=(+process.argv[2]||10));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const op={}; for(const c in H) for(const b of H[c]) if(b.t.slice(11,13)==='00') op[c+'|'+b.t.slice(0,10)]=b.o;
const R={}; const add=(k,x,bil)=>{const per=x.date<'2024'?'prima':'dopo', r=R[k+'|'+per]||(R[k+'|'+per]={n:0,s:0,b:0}); r.n++; if(x.real===x.trend) r.s++; if(bil===x.real) r.b++;};
for(const x of D){ const o=op[x.cross+'|'+x.date]; if(!o) continue; const seed=parseInt(f3(o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const O=QO.ore(c,null)||[]; const tvp=O.some(q=>q&&q.tyVuotoPena); const b=Q.bilancia(c,x.trend);
  add('tutte',x,b.dir); if(tvp) add('TY vuoto e penalizzato',x,b.dir); }
for(const k of Object.keys(R).sort()){ const r=R[k]; console.log(k.padEnd(34),r.n,'giornate, segue',(100*r.s/r.n).toFixed(0)+'%, bilancia giusta',(100*r.b/r.n).toFixed(0)+'%'); }
