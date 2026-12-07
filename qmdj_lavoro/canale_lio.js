// S100 (Edu 07/12/2026: "Lio non guarda i grafici a meno che non glielo dici tu"): i trade di Lio per stato del canale del tratto.
const fs=require('fs'), QR=require(__dirname+'/../qmdj_registro.js'); const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&(x.liDir==='LONG'||x.liDir==='SHORT'));
const T={}; const add=(k,per,ok,pip)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0},{n:0,ok:0,p:0}]))[per]; r.n++; if(ok) r.ok++; r.p+=pip;};
for(const x of D){ const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend); if(!p||!p.verso||p.verso!==x.trend||!p.canale) continue;
  const per=x.date<'2024'?0:1, ok=x.real===x.liDir, pip=Math.abs(x.move)*(ok?1:-1), st=p.canale.stato, v=x.liDir===x.trend?'Lio COL trend':'Lio CONTRO il trend';
  add(st+' | '+v,per,ok,pip); add(st+' | '+v+' | Lio '+x.liForza,per,ok,pip); }
for(const k of Object.keys(T).sort()) console.log(k.padEnd(46),T[k].map(r=>String(r.n).padStart(4)+' '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% '+String(Math.round(r.p)).padStart(6)+' pip').join('  ·  '));
