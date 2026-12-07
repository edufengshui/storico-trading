// S100 (07/12/2026): il canale del tratto (qmdj_registro.canaleTratto) sui sei anni. Per ogni cross-giorno col tratto d'accordo col trend
// EMA: il mercato segue il trend (00-21)? e a 3 e 5 giorni? per stato del canale (tetto / mezzo / supporto) e per forza dei pip macinati.
// Prima: unire full1h.json e orario_live.json in /tmp/storia/orario_live.json (contatorePip legge solo quel file).
const fs=require('fs'), QR=require(__dirname+'/../qmdj_registro.js'); const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')); const cl={}; for(const c in M) for(const b of M[c]) if(b.t.slice(11,13)==='21') (cl[c]||(cl[c]={}))[b.t.slice(0,10)]=b.c;
const T={}; const add=(k,per,v)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0,n5:0,ok5:0},{n:0,ok:0,p:0,n5:0,ok5:0}]))[per]; r.n++; if(v.ok) r.ok++; r.p+=v.pip; if(v.ok5!=null){r.n5++; if(v.ok5) r.ok5++;}};
const SOLO=process.env.SOLO; let k=0;
for(const x of D){ if(SOLO&&x.cross!==SOLO) continue; const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend); if(!p||!p.verso) continue;
  const per=x.date<'2024'?0:1, s=x.trend==='LONG'?1:-1, ds=Object.keys(cl[x.cross]).sort(), i=ds.indexOf(x.date); let ok5=null;
  if(i>0&&ds[i+4]) ok5=s*(cl[x.cross][ds[i+4]]-cl[x.cross][ds[i-1]])>0;
  const v={ok:x.real===x.trend, pip:Math.abs(x.move)*(x.real===x.trend?1:-1), ok5};
  const st=p.verso!==x.trend?'tratto contro il trend EMA':!p.canale?'nessun canale':p.canale.stato; add('TUTTE: '+st,per,v);
  if(p.verso===x.trend&&p.canale){ add((p.forza>=6?'forza 6+: ':'forza sotto 6: ')+st,per,v); } }
console.log('colonne: carte | segue il trend nella giornata | pip seguendo il trend | col trend a 5 giorni    || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()) console.log(k.padEnd(40),T[k].map(r=>String(r.n).padStart(5)+' | '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% | '+String(Math.round(r.p)).padStart(6)+' | '+(r.n5?(100*r.ok5/r.n5).toFixed(0):'-')+'%').join('  ·  '));
