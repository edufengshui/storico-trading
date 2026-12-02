global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const F={ attivaPonteZF:1, portaCombinaZFctl:1, attivaCmdTYvuoto:1, attivaCmdTYdebole:1, stimolaZF:1, colpiscePonteTY:1,
          eliminaCmd:-1, oraNelTY:-1, colpisceZFoppostoCtl:-1, clashaZFView:-1, attivaCmdGeneraTY:-1, attivaPonteTY:-1, generaIntero:-1 };
const out=[];
for(const x of D){ if(x.date<(process.argv[2]||'2025-06-01')) continue; const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, s=x.trend==='LONG'?1:-1;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=QO.ore(c,null)||[]; for(let i=1;i<=9;i++){ const o=O[i], h=2*i-1; if(!o||!B[h]||!B[h+1]) continue; for(const k in F) if(o[k] && !(F[k]>0 && o.zfVuotoGiorno) && !(F[k]>0 && Q.fanYinTotale(c))){
    const m2=Math.round((B[h+1].c-B[h].o)/pip*s), m21=Math.round((B[21].c-B[h].o)/pip*s);
    out.push({cross:x.cross,date:x.date,seed,trend:x.trend,move:x.move,real:x.real,h,ora:(o.gz||o.nome||''),k,verso:F[k]>0?'segue':'non segue',t2:m2*F[k],t21:m21*F[k]}); } } }
out.sort((a,b)=>a.t21-b.t21); const n=+process.argv[3]||40;
for(const r of out.slice(0,n)) console.log(r.cross,r.date,'seme',r.seed,'trend',r.trend,'giorno',r.real,r.move,'| ora',r.h+'-'+(r.h+2),r.ora,r.k,r.verso,'| 2 ore',r.t2,'fino 21',r.t21);
console.log('tot',out.length,'vinti',out.filter(r=>r.t21>0).length);
