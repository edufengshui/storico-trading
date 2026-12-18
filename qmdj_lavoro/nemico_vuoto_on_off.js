// S110 (18/12/2026, Edu: "Cabla la correzione"). Il voto "palazzo nemico acceso da piu' ore" non conta se quel palazzo e' tutto vuoto (vuoti del giorno).
// Acceso contro spento (QMDJ_BIL_NEMICO3_VUOTO=false) sulla bilancia della carta, sei anni, trend definito, sopra 10 pip. prima 2024 | dal 2024.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[];
const verd=(c,t,sg)=>{ const bl=Q.bilancia(c,t); let lo=0,sh=0; for(const v of bl.voci){ if(!v.dir||!v.peso) continue; if(/Lio/.test(v.t||v.k||'')) continue; if(v.dir==='LONG') lo+=v.peso; else sh+=v.peso; } return Math.sign((lo-sh)*sg); };
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!(B[20]||B[21])) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  const mv=Math.round(((B[20]||B[21]).c-B[1].o)/pip*sg); if(Math.abs(mv)<10) continue;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue; let a,b;
  try{ global[process.env.FLAG||"QMDJ_BIL_NEMICO3_VUOTO"]=false; a=verd(c,x.trend,sg); global[process.env.FLAG||"QMDJ_BIL_NEMICO3_VUOTO"]=undefined; b=verd(c,x.trend,sg); }catch(e){ continue; }
  R.push({per:x.date<'2024'?'prima':'dopo',mv,a,b,x}); }
const sc=(l,k)=>{ const d=l.filter(r=>r[k]!==0); const w=d.filter(r=>r[k]*r.mv>0).length; return (d.length?(100*w/d.length).toFixed(1):'-')+'% su '+d.length+' ('+d.reduce((s,r)=>s+r[k]*r.mv,0)+' pip)'; };
for(const per of ['prima','dopo']){ const l=R.filter(r=>r.per===per), ch=l.filter(r=>r.a!==r.b); console.log(per, '| spento', sc(l,'a'), '| acceso', sc(l,'b'), '| carte cambiate', ch.length, ': prima', sc(ch,'a'), '-> dopo', sc(ch,'b')); }
if(process.env.ELENCO) for(const r of R.filter(r=>r.a!==r.b&&r.x.date>='2026-06')) console.log(r.x.date,r.x.cross,r.x.trend,'mossa',r.mv,'spento',r.a,'acceso',r.b);
