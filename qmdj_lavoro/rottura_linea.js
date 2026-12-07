// S102 (07/12/2026, Edu: "il prezzo deve accumulare energia per avere la forza per sfondare un supporto o una resistenza nella trend line"):
// quando il prezzo e' SULLA LINEA DEL TREND, la forza delle valute dice se la rompe o rimbalza?
// DEFINIZIONI DI CLAUDE. Sulla linea = contatorePip da' il "tocco" (linea toccata negli ultimi 3 giorni) oppure il canale con prezzo entro
// il 15% dalla linea. Un episodio per volta (niente altro episodio dello stesso cross nei 5 giorni di mercato prima).
// Nei 10 giorni dopo: ROTTA = chiusura delle 21 oltre la linea (prolungata) di mezza giornata; RIMBALZO = chiusura a una giornata e mezza
// dalla linea nel verso del trend. Conta il primo dei due. Giornata = escursione mediana di 40 giorni (dalle chiusure orarie).
// Forza delle valute come forza_valute.js (N giorni). Uso: node rottura_linea.js [N=5]
const fs=require('fs'),QR=require(__dirname+'/../qmdj_registro.js'); const N=+(process.argv[2]||5);
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend);
const CL={},RG={}; for(const c in M){ CL[c]={}; const g={}; for(const b of M[c]){ const d=b.t.slice(0,10),h=+b.t.slice(11,13); if(h>21) continue; const r=g[d]||(g[d]=[1e9,-1e9]); r[0]=Math.min(r[0],b.o,b.c); r[1]=Math.max(r[1],b.o,b.c); if(h===21) CL[c][d]=b.c; } RG[c]=g; }
const days=Object.keys(CL.EURUSD).filter(d=>![0,6].includes(new Date(d+'T12:00:00Z').getUTCDay())).sort();
const USD={EUR:['EURUSD',1],GBP:['GBPUSD',1],JPY:['USDJPY',-1],CHF:['USDCHF',-1],AUD:['AUDUSD',1],CAD:['USDCAD',-1],NZD:['NZDUSD',1]};
function classifica(i){ const a=days[i-1], b=days[i-1-N]; if(!a||!b) return null; const r={USD:0};
  for(const v in USD){ const [c,s]=USD[v], x=CL[c][a], y=CL[c][b]; if(!x||!y) return null; r[v]=s*Math.log(x/y); }
  const o=Object.keys(r).sort((p,q)=>r[q]-r[p]), k={}; o.forEach((v,j)=>k[v]=j+1); return k; }
const T={}, add=(k,per,es)=>{const r=(T[k]||(T[k]=[{n:0,rot:0,rim:0},{n:0,rot:0,rim:0}]))[per]; r.n++; if(es==='rotta') r.rot++; if(es==='rimbalzo') r.rim++;};
const ultimo={}; D.sort((a,b)=>a.date<b.date?-1:1);
for(const x of D){ const i=days.indexOf(x.date); if(i<45||i+10>=days.length) continue; const p=QR.contatorePip('/tmp/storia',x.cross,x.date,x.trend); if(!p||p.verso!==x.trend) continue;
  let L=null, tipo=null; if(p.tocco){ L=p.tocco; tipo='tocco'; } else if(p.canale&&p.canale.pos<=0.15){ L=p.canale; tipo='canale'; } if(!L||!L.giorni) continue;
  if(ultimo[x.cross]!=null&&i-ultimo[x.cross]<=5){ ultimo[x.cross]=i; continue; } ultimo[x.cross]=i;
  const s=x.trend==='LONG'?1:-1, m=(L.linea-L.linea0)/L.giorni, rg=[]; for(let j=i-40;j<i;j++){ const r=RG[x.cross][days[j]]; if(r) rg.push(r[1]-r[0]); } rg.sort((a,b)=>a-b); const u=rg[rg.length>>1];
  let es='niente'; for(let j=0;j<10;j++){ const c=CL[x.cross][days[i+j]]; if(c==null) continue; const dist=s*(c-(L.linea+m*j)); if(dist<=-0.5*u){ es='rotta'; break; } if(dist>=1.5*u){ es='rimbalzo'; break; } }
  const k=classifica(i); if(!k) continue; const compra=s>0?x.cross.slice(0,3):x.cross.slice(3), vende=s>0?x.cross.slice(3):x.cross.slice(0,3), per=x.date<'2024'?0:1;
  const gap=k[vende]-k[compra];   // positivo = la valuta comprata dal trend e' piu' forte
  add('TUTTI gli episodi sulla linea',per,es); add('  per tipo: '+tipo,per,es);
  add(gap>=3?'1 forza col trend, netta (3+ posti)':gap>0?'2 forza col trend, poco':gap>-3?'3 forza contro il trend, poco':'4 forza contro il trend, netta (3+ posti)',per,es);
  add('valuta comprata dal trend: '+(k[compra]<=2?'fra le 2 piu\' forti':k[compra]>=7?'fra le 2 piu\' deboli':'in mezzo'),per,es);
  add('valuta venduta dal trend: '+(k[vende]<=2?'fra le 2 piu\' forti':k[vende]>=7?'fra le 2 piu\' deboli':'in mezzo'),per,es); }
console.log('N='+N+'   colonne: episodi | rotta | rimbalzo  || prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()) console.log(k.padEnd(52),T[k].map(r=>String(r.n).padStart(4)+'  rotta '+(r.n?(100*r.rot/r.n).toFixed(0):'-').padStart(3)+'%  rimbalzo '+(r.n?(100*r.rim/r.n).toFixed(0):'-').padStart(3)+'%').join('  ·  '));
