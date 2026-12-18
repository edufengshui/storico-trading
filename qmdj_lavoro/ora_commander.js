// S110 (18/12/2026). Edu: "L'uso dell'ora nella predizione di un cross acquista importanza". La forma della dottrina del 28/10 ("l'ora colpisce
// il Commander": qmdj_ore.js o.ecc, o.forma) non segna le ore. Conto: in quell'ora (due ore) e dall'ora alle 21 GMT il cross va col trend / nel
// verso della carta? Con lo ZF forte (timely, non vuoto)? Col "blocco del mese" (prova di Claude) e senza? prima 2024 | dal 2024.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[]; const forme={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!(B[20]||B[21])) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c,OQ,sos; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); OQ=QO.ore(c,null); sos=Q.sostegnoZF(c); }catch(e){ continue; } if(!c||!OQ) continue; let bil=null;
  for(let h=1;h<=9;h++){ const o=OQ[h]; if(!o||!o.ecc) continue; const g=2*h-1, b0=B[g], b1=B[g+1], fin=B[20]||B[21]; if(!b0||!b1) continue;
    if(bil===null){ try{ const bl=Q.bilancia(c,x.trend); let lo=0,sh=0; for(const v of bl.voci){ if(!v.dir||!v.peso) continue; if(/^ore della carta|attivato|ora del seme/.test(v.k||'')) continue; if(/Lio/.test(v.t||v.k||'')) continue; if(v.dir==='LONG') lo+=v.peso; else sh+=v.peso; } bil=Math.sign((lo-sh)*sg); }catch(e){ bil=0; } }
    forme[o.forma]=(forme[o.forma]||0)+1;
    R.push({per:x.date<'2024'?'prima':'dopo',m:Math.round((b1.c-b0.o)/pip*sg),f:Math.round((fin.c-b0.o)/pip*sg),forma:o.forma,blocco:!!o.bloccataMese,bst:!!o.bloccataStagione,vuoto:!!o.zfVuoto||!!o.zfVuotoGiorno,unt:!!o.zfUntimely,timely:sos&&sos.timely,bil,propria:!!o.propria,x,g}); } }
console.log('forme:',JSON.stringify(forme));
const pc=(a,b)=>b?String(Math.round(100*a/b)).padStart(3)+'%':'  - ';
const so=(l,k)=>{ if(!l.length) return '  -'.padEnd(60); const s=r=>k==='carta'?r.bil:1; const d=l.filter(r=>s(r)!==0); if(!d.length) return '  -'.padEnd(60);
  return (pc(d.filter(r=>r.m*s(r)>0).length,d.filter(r=>r.m!==0).length)+' nell\'ora (media '+(d.reduce((a,r)=>a+r.m*s(r),0)/d.length).toFixed(1).padStart(5)+') · '+pc(d.filter(r=>r.f*s(r)>0).length,d.length)+' fino alle 21 ('+String(d.reduce((a,r)=>a+r.f*s(r),0)).padStart(6)+' pip) su '+String(d.length).padStart(4)).padEnd(64); };
const riga=(n,f,k)=>console.log(n.padEnd(40)+so(R.filter(r=>r.per==='prima'&&f(r)),k)+' | '+so(R.filter(r=>r.per==='dopo'&&f(r)),k));
for(const k of ['trend','carta']){ console.log('\n=== verso contato: '+(k==='trend'?'COL TREND':'NEL VERSO DELLA CARTA (bilancia senza ore e senza Lio)')+' ===   prima 2024 | dal 2024');
  riga('tutte le ore della forma',r=>true,k);
  riga('ZF timely',r=>r.timely&&!r.vuoto,k); riga('ZF non timely',r=>!r.timely,k); riga('ZF vuoto',r=>r.vuoto,k);
  riga('bloccata dal mese (prova mia)',r=>r.blocco,k); riga('non bloccata dal mese',r=>!r.blocco,k);
  riga('ZF timely, non bloccata',r=>r.timely&&!r.vuoto&&!r.blocco,k); riga('ZF timely, bloccata dal mese',r=>r.timely&&!r.vuoto&&r.blocco,k);
  for(const f of Object.keys(forme)) riga('forma: '+f,r=>r.forma===f,k); for(const f of Object.keys(forme)) riga('forma: '+f+', ZF timely',r=>r.forma===f&&r.timely&&!r.vuoto,k); }
console.log('\n=== SOLO L\'ORA PROPRIA DEL COMMANDER (l\'ora Jia che il Commander porta: es. Jia Wu con Xin) ===');
for(const k of ['trend','carta']){ console.log(k==='trend'?'col trend':'nel verso della carta'); riga('  ora propria',r=>r.propria,k); riga('  ora propria, ZF timely non vuoto',r=>r.propria&&r.timely&&!r.vuoto,k); riga('  ora propria, ZF non timely',r=>r.propria&&!r.timely,k); riga('  ora propria, ZF vuoto',r=>r.propria&&r.vuoto,k);
  for(const g of [7,9,11,13,15,17]) riga('  ora propria alle '+g+' GMT',r=>r.propria&&r.g===g,k); }
if(process.env.ELENCO) for(const r of R.filter(r=>r.propria&&r.timely&&!r.vuoto&&r.m<=-35&&r.x.date>='2024').sort((a,b)=>a.m-b.m).slice(0,14)) console.log('CONTRO',r.x.date,r.x.cross,'trend',r.x.trend,r.g+' GMT','ora',r.m,'fino alle 21',r.f,'carta',r.bil,r.forma);
