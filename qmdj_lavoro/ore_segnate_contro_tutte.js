global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.liDir);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const OC={}; for(const o of (Q.oreCarta(c,x.trend)||[])) OC[o.ora_gmt]=o; const L=x.liDir==='LONG'?1:-1;
  for(let h=1;h<=19;h+=2){ const a=B[h], b=B[h+2]||B[h+1]; if(!a||!b) continue; const up=(b.o-a.o)/pip, o=OC[h];
    R.push({d:x.date,fz:x.liForza,lt:x.liDir===x.trend?'Lio col trend':'Lio contro trend',k:!o?'ora non segnata':(o.dir===x.liDir?'ora con Lio':'ora contro Lio'),rl:Math.round(L*up)}); } }
const st=a=>a.length?`${String(a.length).padStart(5)} ore, con Lio ${(100*a.filter(t=>t.rl>0).length/a.filter(t=>t.rl!=0).length).toFixed(0)}%, media ${(a.reduce((s,t)=>s+t.rl,0)/a.length).toFixed(1)} pip`:'-';
for(const lt of ['Lio col trend','Lio contro trend']) for(const k of ['ora non segnata','ora con Lio','ora contro Lio']){const g=R.filter(t=>t.lt===lt&&t.k===k);console.log((lt+' | '+k).padEnd(36),st(g.filter(t=>t.d<'2024')),' · ',st(g.filter(t=>t.d>='2024')))}
console.log('solo Lio forte');
for(const lt of ['Lio col trend','Lio contro trend']) for(const k of ['ora non segnata','ora con Lio','ora contro Lio']){const g=R.filter(t=>t.fz==='forte'&&t.lt===lt&&t.k===k);console.log((lt+' | '+k).padEnd(36),st(g.filter(t=>t.d<'2024')),' · ',st(g.filter(t=>t.d>='2024')))}
console.log('colpi contro Lio (ora di 2h, 40+ pip contro)');
for(const per of [t=>t.d<'2024',t=>t.d>='2024']){const g=R.filter(t=>per(t)&&t.rl<=-40);const tot=R.filter(per);console.log(g.length,'colpi; segnati contro Lio',g.filter(t=>t.k==='ora contro Lio').length,'; segnati con Lio',g.filter(t=>t.k==='ora con Lio').length,'| quota di ore segnate contro Lio fra tutte',(100*tot.filter(t=>t.k==='ora contro Lio').length/tot.length).toFixed(1)+'%')}
