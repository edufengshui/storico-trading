// S100 (Edu 08/12/2026: "Si rafforza l'idea che il qimen deve contare di piu'"). Tutti i trade di Lio per forza di Lio e verdetto della
// bilancia del qimen (coi pip macinati e il canale, come dal vivo): accordo / muto / contro. Serve /tmp/dump.json e /tmp/storia.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require(__dirname+'/../qmdj.js'), fs=require('fs'), QR=require(__dirname+'/../qmdj_registro.js'), BR='子丑寅卯辰巳午未申酉戌亥';
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&(x.liDir==='LONG'||x.liDir==='SHORT'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);}; const o0={}; for(const c in M) for(const b of M[c]) if(b.t.slice(11,13)==='00') o0[c+'|'+b.t.slice(0,10)]=b.o;
const T={}; const add=(k,per,ok,pip)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0},{n:0,ok:0,p:0}]))[per]; r.n++; if(ok) r.ok++; r.p+=pip;};
for(const x of D){ const op=o0[x.cross+'|'+x.date]; if(op==null) continue; const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend);
  const seed=parseInt(f3(op),10), d=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(d[0],d[1]-1,d[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  if(p&&p.verso===x.trend){ c.pipZF=p.forza; c.pipTesto=p.testo; c.pipCanale=p.canale?p.canale.stato:null; }
  let b; try{ b=Q.bilancia(c,x.trend); }catch(e){continue;} const v=!b||!b.dir?'muto':b.dir===x.liDir?'accordo':'contro', marg=b?Math.abs((b.long||0)-(b.short||0)):0;
  const per=x.date<'2024'?0:1, ok=x.real===x.liDir, pip=Math.abs(x.move)*(ok?1:-1);
  add('Lio '+x.liForza+' | qimen '+v,per,ok,pip); if(v==='contro') add('Lio '+x.liForza+' | qimen contro di '+(marg>=3?'3 o piu\'':marg>=2?'2':'1'),per,ok,pip); }
console.log('colonne: trade | Lio vince | pip di Lio   || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()) console.log(k.padEnd(40),T[k].map(r=>String(r.n).padStart(5)+' '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% '+String(Math.round(r.p)).padStart(6)).join('  ·  '));
