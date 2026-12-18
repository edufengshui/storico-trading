// S112 (18/12/2026). Edu: "siamo interessati solo a quando l'ora accelera la direzione che gia' sappiamo dell'interpretazione"; "anche l'opposto, verso il TY o
// contro il trend ... vogliamo capire il punto di entrata nel trade". PROVA (non tocca il software): le forme che attivano/colpiscono ZF o TY, oggi etichette,
// diventano ORE D'INNESCO senza verso proprio: verso = quello della carta (Q.bilancia). Conto sui sei anni forma per forma, prima 2024 | dal 2024, e sulle 49 ore lette.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const S=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const INN=(process.env.INN||'ecc,propria,autoZF,autoTY,autoTYgenera,completoZF,completoTY,completoTYgenera,sollecitaZF,portatoZF,attivaNemicoZF,ponteNemicoZF,attivaZFstella,attivaZFfronte').split(',');
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in S) for(const b of S[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const ema={}; for(const c in S){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[]; let giorni=0, nulla=0;
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c,OQ,bl; /* ORACOLO=1: verso = quello vero della giornata (01-21 GMT), per vedere se le ore d'innesco accelerano piu' delle altre */ try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); OQ=QO.ore(c,null); bl=Q.bilancia(c,x.trend); }catch(e){ continue; } if(!c||!OQ||!bl) continue;
  if(bl.segue===null||bl.segue===undefined){ nulla++; continue; } giorni++; const cv=process.env.ORACOLO?(((B[20].c-B[1].o)*sg)>=0?1:-1):(bl.segue?1:-1); if(process.env.ORACOLO) bl={segue:cv>0};   // verso della carta rispetto al trend
  const mv=[]; let ok=true; for(let h=1;h<=9;h++){ const a=B[2*h-1], z=B[2*h]; if(!a||!z){ok=false;break;} mv[h]=Math.round((z.c-a.o)/pip*sg*cv); } if(!ok) continue;
  const mx=Math.max(...mv.slice(1).map(Math.abs)), seg=Q.oreCarta(c,x.trend);
  for(let h=1;h<=9;h++){ const o=OQ[h]||{}; const ff=INN.filter(k=>o[k]===true); const s=seg.find(z=>z.ora_gmt===2*h-1);
    R.push({per:x.date<'2024'?'prima':'dopo',m:mv[h],top:Math.abs(mv[h])===mx,f:Math.round((B[20].c-B[2*h-1].o)/pip*sg*cv),ff,h,seg:s?(s.segue===bl.segue?1:-1):0,gia:!!s}); } }
const pc=(a,b)=>b?Math.round(100*a/b)+'%':'-';
const so=l=>{ const g=l.filter(r=>Math.abs(r.m)>=10); return String(l.length).padStart(6)+' ore · nel verso '+pc(l.filter(r=>r.m>0).length,l.filter(r=>r.m!==0).length)+' · 10+ pip '+pc(g.filter(r=>r.m>0).length,g.length)+' su '+String(g.length).padStart(5)+' · botta '+pc(l.filter(r=>r.top).length,l.length)+' · alle 21 '+pc(l.filter(r=>r.f>0).length,l.length)+' (media '+(l.reduce((a,r)=>a+r.f,0)/(l.length||1)).toFixed(1)+')'; };
const due=(n,l)=>{ console.log(n.padEnd(34)+'prima '+so(l.filter(r=>r.per==='prima'))); console.log(''.padEnd(34)+'dopo  '+so(l.filter(r=>r.per==='dopo'))); };
console.log('giornate con verso della carta',giorni,'senza verso',nulla);
due('TUTTE le ore, verso della carta',R); due('ore gia\' segnate, concordi',R.filter(r=>r.seg===1)); due('ore gia\' segnate, discordi',R.filter(r=>r.seg===-1));
due('INNESCO (una forma almeno)',R.filter(r=>r.ff.length)); due('INNESCO, 2+ forme',R.filter(r=>r.ff.length>=2)); due('nessuna forma',R.filter(r=>!r.ff.length));
for(const k of INN) due('  '+k,R.filter(r=>r.ff.includes(k)));
