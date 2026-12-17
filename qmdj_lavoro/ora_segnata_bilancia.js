// S107 (17/12/2026, Edu su USDJPY 17/12: "il calo e' avvenuto proprio all'ora Chen! Questo e' importante"). Conto: la PRIMA ora segnata della
// giornata (Q.oreCarta) e il resto della bilancia della carta (tolte le voci delle ore). Nell'ora (2 ore) e dall'ora alle 21 GMT il cross va
// nel verso segnato? Periodi: prima 2024 | dal 2024 (base /tmp/dump.json) | dal vivo (qmdj_live.json). Fuori i giorni con EMA 12 mossa di meno di 2 pip.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}, giorni={};
for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?{mossa:Math.abs(e-prev)/pip,dir:e>prev?'LONG':'SHORT'}:null;
    const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend).map(x=>({date:x.date,cross:x.cross,trend:x.trend}));
const seen=new Set(D.map(x=>x.cross+'|'+x.date)); const QL=JSON.parse(fs.readFileSync(__dirname+'/../qmdj_live.json'));
for(const d in QL) for(const k of ['trades','fermi']) for(const t of (QL[d][k]||[])) if(t.trend&&!seen.has(t.cross+'|'+d)){ seen.add(t.cross+'|'+d); D.push({date:d,cross:t.cross,trend:t.trend,vivo:true}); }
const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]) continue; const em=ema[x.cross+'|'+x.date]; if(em&&em.mossa<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=Q.oreCarta(c,x.trend); if(!O.length) continue; const o=O[0]; const b0=B[o.ora_gmt], b1=B[o.ora_gmt+1]; const fin=B[20]||B[21]; if(!b0||!b1||!fin) continue;
  let bl; try{ bl=Q.bilancia(c,x.trend); }catch(e){ bl=null; } if(!bl) continue;
  let lo=0,sh=0; for(const v of bl.voci){ if(!v.dir||!v.peso) continue; if(/^ore della carta|attivato/.test(v.k||'')) continue; if(v.dir==='LONG') lo+=v.peso; else sh+=v.peso; }
  const s=o.dir==='LONG'?1:-1, sc=(lo-sh)*s; const prima=B[1]?Math.round((b0.o-B[1].o)/pip*s):0;
  R.push({per:x.vivo?'vivo':(x.date<'2024'?'prima':'dopo'),segue:o.segue,sc,ora:Math.round((b1.c-b0.o)/pip*s),fine:Math.round((fin.c-b0.o)/pip*s),prima,h:o.ora_gmt,x});
}
const cl=r=>r.sc>=2?'concorde 2+':r.sc===1?'concorde 1':r.sc===0?'pari':r.sc===-1?'contraria 1':'contraria 2+';
const st=l=>{ if(!l.length) return '   -'; const w=l.filter(r=>r.fine>0).length, wo=l.filter(r=>r.ora>0).length, g=l.filter(r=>r.ora>=10).length, gc=l.filter(r=>r.ora<=-10).length;
  return (String(Math.round(100*w/l.length)).padStart(3)+'% fino alle 21 ('+String(l.reduce((a,r)=>a+r.fine,0)).padStart(6)+' pip) · nell\'ora '+Math.round(100*wo/l.length)+'%, colpi 10+ a favore '+g+' contro '+gc+' · su '+l.length); };
for(const sg of [false,true]){ console.log('\n=== prima ora segnata '+(sg?'COL trend (segue)':'CONTRO il trend (non segue)')+' ===');
  for(const k of ['concorde 2+','concorde 1','pari','contraria 1','contraria 2+','TUTTE']){ console.log(k.padEnd(13)); for(const per of ['prima','dopo','vivo']) console.log('   '+per.padEnd(6)+st(R.filter(r=>r.segue===sg&&r.per===per&&(k==='TUTTE'||cl(r)===k)))); } }
if(process.env.VIVO) for(const r of R.filter(r=>r.per==='vivo')) console.log(r.x.date,r.x.cross,'trend',r.x.trend,r.segue?'segue':'non segue','h',r.h,'resto',r.sc,'ora',r.ora,'fine',r.fine);
