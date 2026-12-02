// S90 (02/12/2026). Edu su EURJPY 06/10/2026: DS e HS nello stesso palazzo, "Il DS e' autopunito dal suo stesso ramo, mentre l'ora Geng Shen
// e' compatta su Kun. Basta questo a capire chi vince". Conto della regola (DsHs) e dello specchio (prova di Claude, QMDJ_STESSO_SPECCHIO).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/stesso_intero.js   (base /tmp/dump.json; giornate sopra i 10 pip)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
global.QMDJ_STESSO_SPECCHIO=true; const R={}; const add=(k,per,ok,x)=>{const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,ok:0,es:[]}); r.n++; if(ok) r.ok++; if(x.date>='2026') r.es.push(x.date+' '+x.cross+' '+(ok?'giusta':'sbagliata'));};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; if(Math.abs(B[21].c-B[0].o)/pip<10) continue;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const z=Q.lettura(c,x.trend,'dshs'); if(!z||!/stesso palazzo/.test(z.motivo||'')) continue; const per=x.date<'2024'?'prima':'dopo';
  const k=/vince l'ora/.test(z.motivo)?'regola di Edu (vince l\'ora)':/vince il giorno/.test(z.motivo)?'specchio (vince il giorno)':'fermo';
  add(k,per,z.dir===x.real,x); }
for(const k of ['regola di Edu (vince l\'ora)','specchio (vince il giorno)','fermo']) console.log(k.padEnd(30),['prima','dopo'].map(p=>{const r=R[k+'|'+p]||{n:0,ok:0}; return p+' 2024: '+r.n+' giornate'+(k==='fermo'?'':', giuste '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'%');}).join(' · '));
console.log('dal 2026, regola di Edu:', (R["regola di Edu (vince l'ora)|dopo"]||{es:[]}).es.join('; '));
