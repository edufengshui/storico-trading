global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses;
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.date>=(process.argv[2]||'2026-08-01'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const out=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const pip=x.cross.includes('JPY')?0.01:0.0001, seed=parseInt(f3(B[0].o),10); const p=x.date.split('-').map(Number);
 let c; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);}catch(e){continue;} if(!c) continue;
 const s=x.trend==='LONG'?1:-1, OQ=QO.ore(c,null), ore=[]; let ok=true;
 for(let i=1;i<=9;i++){const h=2*i-1; if(!B[h]||!B[h+1]){ok=false;break;} const q=OQ[i]||{}; const flags=Object.keys(q).filter(k=>q[k]===true); ore.push({gz:q.pilastro,h,m:Math.round((B[h+1].c-B[h].o)/pip*s),flags});}
 if(!ok) continue; const day=Math.round((B[20].c-B[0].o)/pip*s); const srt=ore.slice().sort((a,b)=>Math.abs(b.m)-Math.abs(a.m));
 if(Math.abs(day)<10||Math.abs(srt[0].m)<40||Math.abs(srt[0].m)<2*Math.abs(srt[2].m)) continue;
 out.push(x.date+' '+x.cross+' seme '+seed+' trend '+x.trend+' giornata '+day+' move '+x.move+' lio '+x.liDir+'/'+x.liForza+' | '+srt.slice(0,3).map(o=>o.gz+' '+String(o.h).padStart(2,'0')+' '+o.m+' ['+o.flags.join(',')+']').join(' ; ')); }
console.log(out.sort().join('\n'));
