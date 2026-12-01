// S87 (01/12/2026). Lettura di Edu su EURJPY 22/09/2026: "Wu Chen elimina il Commander Ji (Xu) di un palazzo senza forza, vuoto e untimely".
// Conto dell'indicazione eliminaCmd di qmdj_ore.js: nelle ore segnate il cross va contro il trend? E' l'ora piu' forte del giorno?
// Uso: NODE_PATH=node_modules node qmdj_lavoro/elimina_cmd.js   (base /tmp/dump.json)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const E=[],G=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const pip=x.cross.includes('JPY')?0.01:0.0001, seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const s=x.trend==='LONG'?1:-1, OQ=QO.ore(c,null), ore=[]; for(let i=1;i<=9;i++){ const h=2*i-1; if(!B[h]||!B[h+1]){ ore.length=0; break; } const q=OQ[i]||{}; ore.push({gz:q.pilastro,h,m:Math.round((B[h+1].c-B[h].o)/pip*s),e:!!q[process.env.CAMPO||"eliminaCmd"],dopo:Math.round((B[21].c-B[h].o)/pip*s)}); }
  if(ore.length<9) continue; const mx=Math.max(...ore.map(o=>Math.abs(o.m))), med=ore.map(o=>Math.abs(o.m)).sort((a,b)=>a-b)[4]||1;
  for(const o of ore) { const r={d:x.date,c:x.cross,tr:x.trend,segue:x.real===x.trend,gz:o.gz,h:o.h,m:o.m,top:Math.abs(o.m)===mx,rap:Math.abs(o.m)/med,dopo:o.dopo}; G.push(r); if(o.e) E.push(r); } }
const riga=(nome,A)=>{ const out=[nome.padEnd(34)]; for(const per of [d=>d<'2024',d=>d>='2024']){ const a=A.filter(r=>per(r.d)), n=a.length; if(!n){out.push('-');continue;}
  out.push(n+' ore: contro il trend '+(100*a.filter(r=>r.m<0).length/n).toFixed(0)+'%, media '+(a.reduce((s,r)=>s+r.m,0)/n).toFixed(1)+' pip, ora piu\' forte '+(100*a.filter(r=>r.top).length/n).toFixed(0)+'%, da li\' alle 21 '+(a.reduce((s,r)=>s+r.dopo,0)/n).toFixed(1)+' pip, giornata non segue '+(100*a.filter(r=>!r.segue).length/n).toFixed(0)+'%'); } console.log(out.join(' · ')); };
riga('tutte le ore (01-19 GMT)',G); riga('ore segnate ('+(process.env.CAMPO||'eliminaCmd')+')',E);
riga('  nei giorni che non seguono',E.filter(r=>!r.segue)); riga('  tutte le ore, giorni non seguono',G.filter(r=>!r.segue));
console.log('\nle ore segnate dal 2026:'); for(const r of E.filter(r=>r.d>='2026').sort((a,b)=>a.d<b.d?-1:1)) console.log(' ',r.d,r.c,'trend',r.tr,r.gz,String(r.h).padStart(2,'0')+'-'+String(r.h+2).padStart(2,'0'),(r.m<0?Math.abs(r.m)+' contro':r.m+' con'),r.top?'(ora piu\' forte)':'');
