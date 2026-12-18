// S112 (18/12/2026). Edu, EURUSD 18/12/2026: "Ren Chen ha dato il segnale che lo ZF e' forte e l'autoclash non l'ha danneggiato ma al contrario, lo ha attivato e quindi con una buona
// confidenza ci si poteva aspettare che nella sua ora Jia Wu Xin partisse con il suo trend short". LETTURA IN DUE TEMPI: ora di verifica = ora di autoclash sullo ZF (o.autoZF) PRIMA
// dell'ora propria del Commander (o.propria); se nella verifica il cross va col trend (SOGLIA pip) lo ZF e' attivato -> ora propria = innesco col trend. Conto prima 2024 | dal 2024.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const S=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), SG=+(process.env.SOGLIA||10), LATO=process.env.LATO||'', TIMELY=process.env.TIMELY!=='0';
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in S) for(const b of S[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const ema={}; for(const c in S){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c,OQ; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); OQ=QO.ore(c,null); }catch(e){ continue; } if(!c||!OQ) continue;
  const mv=[]; let ok=true; for(let h=1;h<=9;h++){ const a=B[2*h-1], z=B[2*h]; if(!a||!z){ok=false;break;} mv[h]=Math.round((z.c-a.o)/pip*sg); } if(!ok) continue;
  let h2=0; for(let h=2;h<=9;h++) if(OQ[h]&&OQ[h].propria){h2=h;break;} if(!h2) continue; const o2=OQ[h2]; if(TIMELY&&(o2.zfUntimely||o2.zfVuoto)) continue;
  let h1=0; for(let h=h2-1;h>=1;h--) if(OQ[h]&&OQ[h].autoZF&&!OQ[h].propria&&(!LATO||OQ[h].autoZFlato===LATO)){h1=h;break;}
  const f=Math.round((B[20].c-B[2*h2-1].o)/pip*sg), dopo=h2<9?mv[h2]+mv[h2+1]:mv[h2];
  R.push({per:x.date<'2024'?'prima':'dopo',x,h1,h2,v:h1?mv[h1]:null,m:mv[h2],dopo,f,gz1:h1?OQ[h1].pilastro:'',gz2:o2.pilastro}); }
const pc=(a,b)=>b?Math.round(100*a/b)+'%':'-', md=(l,k)=>(l.reduce((a,r)=>a+r[k],0)/(l.length||1)).toFixed(1);
const so=l=>String(l.length).padStart(4)+' · nell\'ora propria col trend '+pc(l.filter(r=>r.m>0).length,l.filter(r=>r.m!==0).length)+' (media '+md(l,'m')+') · ora+ora dopo '+pc(l.filter(r=>r.dopo>0).length,l.length)+' ('+md(l,'dopo')+') · fino alle 21 '+pc(l.filter(r=>r.f>0).length,l.length)+' ('+md(l,'f')+')';
const due=(n,fn)=>{ console.log(n.padEnd(40)+'prima '+so(R.filter(r=>r.per==='prima'&&fn(r)))); console.log(''.padEnd(40)+'dopo  '+so(R.filter(r=>r.per==='dopo'&&fn(r)))); };
console.log('soglia',SG,'lato',LATO||'tutti','ZF timely e non vuoto',TIMELY);
due('ora propria, tutte',r=>true); due('senza ora di verifica prima',r=>!r.h1); due('con ora di verifica prima',r=>r.h1);
due('verifica COL trend '+SG+'+',r=>r.h1&&r.v>=SG); due('verifica piatta',r=>r.h1&&Math.abs(r.v)<SG); due('verifica CONTRO '+SG+'+',r=>r.h1&&r.v<=-SG);
if(process.env.ELENCO) for(const r of R.filter(r=>r.h1&&r.v>=SG).sort((a,b)=>a.f-b.f).slice(0,+process.env.ELENCO)) console.log(r.x.date,r.x.cross,r.x.trend,'verifica',r.gz1,r.v,'propria',r.gz2,(2*r.h2-1)+' GMT',r.m,'alle 21',r.f);
