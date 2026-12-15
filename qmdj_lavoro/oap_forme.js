global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.liDir);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const L=x.liDir;
  for(const o of (Q.oreCarta(c,x.trend)||[])){ if(o.ora_gmt<1||o.ora_gmt>19||o.dir===L) continue; const a=B[o.ora_gmt], b=B[o.ora_gmt+2]||B[o.ora_gmt+1]; if(!a||!b) continue;
    const s=o.dir==='LONG'?1:-1; R.push({d:x.date,c:x.cross,h:o.ora_gmt,pil:o.pilastro,dir:o.dir,trend:x.trend,lio:L,fz:x.liForza,r:Math.round(s*(b.o-a.o)/pip),forme:o.forme||[],seed}); } }
fs.writeFileSync('/tmp/w/oap_ore.json',JSON.stringify(R));
const F={}; for(const t of R) for(const f of t.forme){ const k=f+(t.d<'2024'?'|A':'|B'); (F[k]=F[k]||[]).push(t.r); }
const names=[...new Set(Object.keys(F).map(k=>k.split('|')[0]))];
const st=a=>a?`${a.length} ore, giuste ${(100*a.filter(v=>v>0).length/a.length).toFixed(0)}%, pip ${a.reduce((s,v)=>s+v,0)}`:'-';
for(const n of names.sort((a,b)=>((F[b+'|A']||[]).length+(F[b+'|B']||[]).length)-((F[a+'|A']||[]).length+(F[a+'|B']||[]).length))) console.log(n,'\n    ',st(F[n+'|A']),' · ',st(F[n+'|B']));
console.log('TOT',R.length, st(R.filter(t=>t.d<'2024').map(t=>t.r)), st(R.filter(t=>t.d>='2024').map(t=>t.r)));
