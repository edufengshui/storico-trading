// S96 (03/12/2026). Cavallo postale in un terzo palazzo VUOTO: carte dove il cavallo avrebbe parlato (lato unico), con l'esito della giornata.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const out=[], tot={v:{n:0,ok:0},p:{n:0,ok:0}};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, mv=Math.round((B[21].c-B[0].o)/pip); if(Math.abs(mv)<10) continue;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  global.QMDJ_BIL_CAVALLO_VUOTO=false; const b1=Q.bilancia(c,x.trend); global.QMDJ_BIL_CAVALLO_VUOTO=undefined; const b2=Q.bilancia(c,x.trend);
  const v1=(b1.voci||[]).find(v=>v.k==='cavallo postale'&&/ da /.test(v.t)), v2=(b2.voci||[]).find(v=>v.k==='cavallo postale'&&/ da /.test(v.t));
  if(!v1) continue; const real=mv>0?'LONG':'SHORT', ok=v1.dir===real, k=v2?'p':'v'; tot[k].n++; if(ok) tot[k].ok++;
  if(!v2) out.push({cross:x.cross,date:x.date,seed,mv,trend:x.trend,cav:v1.t,dir:v1.dir,ok,bil:b2.dir,bilAlt:b1.dir,L:b2.long,S:b2.short}); }
console.log('cavallo NON vuoto: '+tot.p.n+' carte, ha ragione '+(100*tot.p.ok/tot.p.n).toFixed(1)+'%');
console.log('cavallo VUOTO: '+tot.v.n+' carte, avrebbe ragione '+(100*tot.v.ok/tot.v.n).toFixed(1)+'%');
fs.writeFileSync('/tmp/cav_vuoto.json',JSON.stringify(out));
out.filter(o=>Math.abs(o.mv)>=80).sort((a,b)=>Math.abs(b.mv)-Math.abs(a.mv)).slice(0,30).forEach(o=>console.log(o.cross,o.date,'seme',o.seed,o.mv,'trend',o.trend,'|',o.cav,'|',o.ok?'GIUSTO':'sbagliato','| bil',o.bil,o.L+'-'+o.S,'senza vuoto',o.bilAlt));
