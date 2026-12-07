// S102 (07/12/2026, Edu: lista "Currency Strength Meter..." e "Si" a provarla): FORZA DELLE VALUTE classica sui sei anni.
// DEFINIZIONI DI CLAUDE: chiusure delle 21 GMT; per ogni valuta il cammino in N giorni contro il dollaro (dai sette cross col dollaro),
// forza = cammino della valuta meno la media delle otto (USD = 0). Classifica da 1 (piu' forte) a 8. Nota fino alla chiusura del giorno prima.
// Il cross "ha la spinta" se, nel verso del trend EMA, compra una delle TOP forti e vende una delle TOP deboli; "contro" il rovescio.
// Prima unire full1h.json e orario_live.json in /tmp/storia (vedi canale_conto.js). Uso: node forza_valute.js [N giorni=5] [TOP=2]
const fs=require('fs'); const N=+(process.argv[2]||5), TOP=+(process.argv[3]||2);
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const CL={}; for(const c in M){ CL[c]={}; for(const b of M[c]) if(b.t.slice(11,13)==='21') CL[c][b.t.slice(0,10)]=b.c; }
const days=Object.keys(CL.EURUSD).sort(), ix={}; days.forEach((d,i)=>ix[d]=i);
const USD={EUR:['EURUSD',1],GBP:['GBPUSD',1],JPY:['USDJPY',-1],CHF:['USDCHF',-1],AUD:['AUDUSD',1],CAD:['USDCAD',-1],NZD:['NZDUSD',1]};
function classifica(data){ let i=days.findIndex(d=>d>=data); if(i<0) i=days.length; const a=days[i-1], b=days[i-1-N]; if(!a||!b) return null;
  const r={USD:0}; for(const v in USD){ const [c,s]=USD[v], x=CL[c][a], y=CL[c][b]; if(!x||!y) return null; r[v]=s*Math.log(x/y); }
  const o=Object.keys(r).sort((p,q)=>r[q]-r[p]), k={}; o.forEach((v,j)=>k[v]=j+1); return k; }
const T={}, add=(k,per,ok,pip)=>{const r=(T[k]||(T[k]=[{n:0,ok:0,p:0},{n:0,ok:0,p:0}]))[per]; r.n++; if(ok) r.ok++; r.p+=pip;};
for(const x of D){ const k=classifica(x.date); if(!k) continue; const s=x.trend==='LONG', compra=s?x.cross.slice(0,3):x.cross.slice(3), vende=s?x.cross.slice(3):x.cross.slice(0,3);
  const forte=v=>k[v]<=TOP, debole=v=>k[v]>8-TOP;
  const st=forte(compra)&&debole(vende)?'1 SPINTA PIENA (compra forte, vende debole)':debole(compra)&&forte(vende)?'4 CONTRO (compra debole, vende forte)':k[compra]<k[vende]?'2 a favore, non estremo':'3 a sfavore, non estremo';
  const per=x.date<'2024'?0:1, segue=x.real===x.trend, mv=Math.abs(x.move);
  add('MERCATO segue il trend | '+st,per,segue,segue?mv:-mv);
  if(x.liDir==='LONG'||x.liDir==='SHORT'){ const ok=x.real===x.liDir, lato=x.liDir===x.trend?'COL trend':'CONTRO il trend';
    add('LIO '+lato+' | '+st,per,ok,ok?mv:-mv); if(x.liForza==='forte') add('LIO FORTE '+lato+' | '+st,per,ok,ok?mv:-mv); } }
console.log('N='+N+' giorni, TOP='+TOP+'   colonne: casi | giusti | pip   || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()) console.log(k.padEnd(78),T[k].map(r=>String(r.n).padStart(4)+' '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% '+String(Math.round(r.p)).padStart(6)).join('  ·  '));
