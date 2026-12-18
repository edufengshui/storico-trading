// S111 (18/12/2026). Edu, USDCAD 07/10/2026: "Geng sta nel di pan ma hero nel Tien Pan quindi funziona uguale come attivatore dello ZF nel palazzo opposto".
// Forma attivaZFfronte (qmdj_ore.js). Conto: quante ore in sei anni, col trend nell'ora, e' l'ora piu' grossa della giornata? prima 2024 | dal 2024.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const S=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in S) for(const b of S[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const ema={}; for(const c in S){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[]; let giorni=0;
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c,OQ; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); OQ=QO.ore(c,null); }catch(e){ continue; } if(!c||!OQ) continue; giorni++;
  const mv=[]; let ok=true; for(let h=1;h<=9;h++){ const a=B[2*h-1], z=B[2*h]; if(!a||!z){ok=false;break;} mv[h]=Math.round((z.c-a.o)/pip*sg); } if(!ok) continue;
  const mx=Math.max(...mv.slice(1).map(Math.abs));
  for(let h=1;h<=9;h++){ const o=OQ[h]; if(!o||!o.attivaZFfronte) continue; const altre=Q.oreCarta(c,x.trend).find(z=>z.ora_gmt===2*h-1);
    R.push({per:x.date<'2024'?'prima':'dopo',m:mv[h],top:Math.abs(mv[h])===mx,f:Math.round((B[20].c-B[2*h-1].o)/pip*sg),x,h,gz:o.pilastro,net:altre?altre.segue:null}); } }
const pc=(a,b)=>b?Math.round(100*a/b)+'%':'-';
const so=l=>{ const g=l.filter(r=>Math.abs(r.m)>=10); return 'ore '+l.length+' · col trend '+pc(l.filter(r=>r.m>0).length,l.filter(r=>r.m!==0).length)+' (media '+(l.reduce((a,r)=>a+r.m,0)/(l.length||1)).toFixed(1)+') · sopra 10 pip: '+pc(g.filter(r=>r.m>0).length,g.length)+' su '+g.length+' · ora piu\' grossa del giorno '+pc(l.filter(r=>r.top).length,l.length)+' · fino alle 21: '+pc(l.filter(r=>r.f>0).length,l.length)+' (media '+(l.reduce((a,r)=>a+r.f,0)/(l.length||1)).toFixed(1)+')'; };
console.log('giornate',giorni); for(const p of ['prima','dopo']) console.log(p.padEnd(6),so(R.filter(r=>r.per===p)));
console.log('tutte ',so(R));
if(process.env.ELENCO) for(const r of R.sort((a,b)=>Math.abs(b.m)-Math.abs(a.m)).slice(0,+process.env.ELENCO)) console.log(r.x.date,r.x.cross,'trend',r.x.trend,r.gz,(2*r.h-1)+' GMT','ora',r.m,'alle 21',r.f,r.top?'TOP':'');
