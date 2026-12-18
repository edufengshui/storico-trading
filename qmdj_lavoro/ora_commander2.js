// S111 (18/12/2026), ora_commander2.js: la lettura INTERA di Edu su EURUSD 18/12 (carta dice segue, ZF forte, un'ora prima ha gia' dato il segnale col trend, poi l'ora propria del Commander = innesco). Base: ora_commander.js.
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
    R.push({per:x.date<'2024'?'prima':'dopo',m:Math.round((b1.c-b0.o)/pip*sg),f:Math.round((fin.c-b0.o)/pip*sg),forma:o.forma,blocco:!!o.bloccataMese,bst:!!o.bloccataStagione,vuoto:!!o.zfVuoto||!!o.zfVuotoGiorno,unt:!!o.zfUntimely,timely:sos&&sos.timely,bil,propria:!!o.propria,x,g,pre:Math.round((b0.o-B[1].o)/pip*sg),seg:(()=>{let mx=0,mn=0;for(let k=1;k<h;k++){const a=B[2*k-1],z=B[2*k];if(!a||!z)continue;const v=Math.round((z.c-a.o)/pip*sg);if(v>mx)mx=v;if(v<mn)mn=v;}return {mx,mn};})(),nx:(B[g+2]&&B[g+3])?Math.round((B[g+3].c-b0.o)/pip*sg):null}); } }

const P=R.filter(r=>r.propria);
const pc=(a,b)=>b?String(Math.round(100*a/b)).padStart(3)+'%':'  - ';
const so=l=>{ if(!l.length) return '  -'.padEnd(74); const n=l.filter(r=>r.m!==0).length; const l4=l.filter(r=>r.nx!=null);
  return (pc(l.filter(r=>r.m>0).length,n)+' ora ('+(l.reduce((a,r)=>a+r.m,0)/l.length).toFixed(1).padStart(5)+') · '+pc(l4.filter(r=>r.nx>0).length,l4.length)+' 4 ore ('+(l4.reduce((a,r)=>a+r.nx,0)/(l4.length||1)).toFixed(1).padStart(5)+') · '+pc(l.filter(r=>r.f>0).length,l.length)+' alle 21 ('+(l.reduce((a,r)=>a+r.f,0)/l.length).toFixed(1).padStart(5)+') su '+String(l.length).padStart(4)).padEnd(74); };
const riga=(n,f)=>console.log(n.padEnd(58)+so(P.filter(r=>r.per==='prima'&&f(r)))+' | '+so(P.filter(r=>r.per==='dopo'&&f(r))));
console.log('ORA PROPRIA DEL COMMANDER, verso contato COL TREND: % nell\'ora (media pip) · % ora + ora dopo · % fino alle 21 (media)   prima 2024 | dal 2024');
const S=+(process.env.SEG||15);
const forte=r=>r.timely&&!r.vuoto, segue=r=>r.bil>0, segn=r=>r.seg.mx>=S&&r.seg.mn>-S;
riga('tutte',r=>true);
riga('carta segue',segue); riga('carta non segue',r=>r.bil<0);
riga('ZF forte',forte); riga('carta segue + ZF forte',r=>segue(r)&&forte(r));
riga('segnale prima (un\'ora '+S+'+ col trend, nessuna contro)',segn);
riga('nessun segnale prima',r=>r.seg.mx<S);
riga('segnale CONTRO prima (un\'ora '+S+'+ contro)',r=>r.seg.mn<=-S);
riga('carta segue + segnale',r=>segue(r)&&segn(r));
riga('ZF forte + segnale',r=>forte(r)&&segn(r));
riga('LETTURA INTERA: segue + ZF forte + segnale',r=>segue(r)&&forte(r)&&segn(r));
riga('segue + ZF forte + segnale CONTRO',r=>segue(r)&&forte(r)&&r.seg.mn<=-S);
riga('segue + ZF forte + nessun segnale',r=>segue(r)&&forte(r)&&r.seg.mx<S&&r.seg.mn>-S);
riga('NON segue + segnale contro',r=>r.bil<0&&r.seg.mn<=-S);
console.log('per ora GMT, lettura intera:'); for(const g of [5,7,9,11,13,15,17]) riga('  alle '+g+' GMT',r=>r.g===g&&segue(r)&&forte(r)&&segn(r));
console.log('confronto: QUALUNQUE ora (non propria) con segue + ZF forte + segnale');
const P2=R; // tutte le ore della forma larga
const so2=l=>so(l); console.log('  forma larga non propria'.padEnd(58)+so(R.filter(r=>!r.propria&&r.per==='prima'&&segue(r)&&forte(r)&&segn(r)))+' | '+so(R.filter(r=>!r.propria&&r.per==='dopo'&&segue(r)&&forte(r)&&segn(r))));
