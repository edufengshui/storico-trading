// S100 (Edu 07/12/2026: "se il qimen e' l'unico attento alle variazioni del trend bisogna dargli piu' forza decisionale. Proprio USDJPY di
// oggi ce lo dice"). Trade di Lio COL trend, per stato del canale e verdetto della bilancia del qimen (coi pip macinati e il canale):
// chi ha ragione quando il qimen dice "non segue" (contro Lio)?
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require(__dirname+'/../qmdj.js'), fs=require('fs'), QR=require(__dirname+'/../qmdj_registro.js'), BR='子丑寅卯辰巳午未申酉戌亥';
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&(x.liDir==='LONG'||x.liDir==='SHORT'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);}; const o0={}; for(const c in M) for(const b of M[c]) if(b.t.slice(11,13)==='00') o0[c+'|'+b.t.slice(0,10)]=b.o;
const T={}; const add=(k,per,ok,pip)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0},{n:0,ok:0,p:0}]))[per]; r.n++; if(ok) r.ok++; r.p+=pip;};
for(const x of D){ const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend); if(!p||!p.verso||p.verso!==x.trend||!p.canale) continue; const op=o0[x.cross+'|'+x.date]; if(op==null) continue;
  const seed=parseInt(f3(op),10), d=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(d[0],d[1]-1,d[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const ver=can=>{ c.pipZF=p.forza; c.pipTesto=p.testo; c.pipCanale=can?p.canale.stato:null; c.pipCanaleTesto=null; const b=Q.bilancia(c,x.trend); return !b||!b.dir?'muto':b.dir===x.liDir?'accordo':'contro'; };
  const per=x.date<'2024'?0:1, ok=x.real===x.liDir, pip=Math.abs(x.move)*(ok?1:-1), st=p.canale.stato, lato=x.liDir===x.trend?'Lio COL trend':'Lio CONTRO il trend', v=ver(true), v0=ver(false);
  add(st+' | '+lato+' | qimen '+v,per,ok,pip); if(x.liForza==='forte') add(st+' | '+lato+' FORTE | qimen '+v,per,ok,pip);
  if(v!==v0) add('CAMBIATI DAL CANALE: '+st+' | '+lato+' | qimen da '+v0+' a '+v,per,ok,pip); }
console.log('colonne: trade di Lio | Lio vince | pip di Lio    || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()) console.log(k.padEnd(66),T[k].map(r=>String(r.n).padStart(4)+' '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% '+String(Math.round(r.p)).padStart(6)).join('  ·  '));
