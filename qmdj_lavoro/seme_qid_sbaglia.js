// S96 (03/12/2026). Carte dal 2024 dove la voce "ora del seme" o "Qi della data" va contro il mercato E la bilancia sbaglia (o pareggia).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.date>='2024');
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const K=process.argv[2]||'ora del seme', MIN=+(process.argv[3]||50); const out=[]; const st={n:0,ok:0};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, mv=Math.round((B[21].c-B[0].o)/pip); if(Math.abs(mv)<10) continue; const real=mv>0?'LONG':'SHORT';
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const b=Q.bilancia(c,x.trend), v=(b.voci||[]).find(v=>v.k===K&&v.dir); if(!v) continue; st.n++; if(v.dir===real) st.ok++;
  if(v.dir!==real && b.dir!==real && Math.abs(mv)>=MIN) out.push(x.cross+' '+x.date+' seme '+seed+' '+mv+' trend '+x.trend+' bil '+b.dir+' '+b.long+'-'+b.short+' | '+v.t); }
console.log(K+': dal 2024 '+st.n+' giornate, giusta '+(100*st.ok/st.n).toFixed(1)+'%; sbagliate con bilancia sbagliata >= '+MIN+' pip: '+out.length); out.forEach(l=>console.log(l));
