// 30/11/2026 (S83). Edu: "Gli incrementi possono essere pochi ogni singola volta ma si sommano se il trend e' insistente. Anche i trader
// professionisti lo sanno che se lo Short o il Long e' forte si fermera' solo dove incontra un forte supporto o una forte resistenza."
// Contatore dei pip (come contatore_pip.js) + distanza dal SUPPORTO/RESISTENZA forte davanti al prezzo, nel verso del trend:
// livello = minimo (trend SHORT) o massimo (LONG) delle chiusure fra N e 20 giorni fa (N = 120 e 250). Distanza in escursioni mediane:
// "aria libera" = il prezzo ha gia' passato il livello (nessun supporto davanti); "vicino" = entro 3 escursioni; "lontano" = oltre.
// Tutti i giorni di tutti i cross. Uso: node qmdj_lavoro/supporto.js
const T=require('/home/claude/storico-trading/trend.js'),H=require('/home/claude/storico-trading/full1h.json').crosses,fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay()),med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const R={},add=(k,d,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[d<'2024'?0:1];g[0]++;g[1]+=ok;g[2]+=mv;};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);const g=by[d]=by[d]||{hi:-1e9,lo:1e9};g.hi=Math.max(g.hi,b.o,b.c);g.lo=Math.min(g.lo,b.o,b.c);if(h==='00')g.o=b.o;else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),C=gg.map(d=>by[d].c),Rg=gg.map(d=>by[d].hi-by[d].lo),pip=/JPY/.test(c)?100:10000;let up=0,dn=0;
 for(let i=61;i<gg.length;i++){const u=med(Rg.slice(i-60,i));
  if(i>=260){const et=T.emaTrend(C.slice(i-80,i)),t=et.direction==='up'?1:et.direction==='down'?-1:0;
   if(t){const net=(t>0?up-dn:dn-up)/u,mv=(by[gg[i]].c-by[gg[i]].o)*pip*t,ok=mv>0?1:0,y=C[i-1];
    const fp=net<2?'0 contatore fermo':net<6?'1 pip col trend 2-6':'2 pip col trend oltre 6';
    for(const N of [120,250]){const w=C.slice(i-N,i-20),liv=t>0?Math.max(...w):Math.min(...w),dist=(liv-y)*t/u;   // >0 = livello ancora davanti
     const fd=dist<=0?'ARIA LIBERA (livello gia\' passato)':dist<3?'livello VICINO (entro 3)':'livello lontano';
     add(N+'g | '+fd+' | segue',gg[i],ok,mv); add(N+'g | '+fp+' + '+fd+' | segue',gg[i],ok,mv);}}}
  const m=C[i]-C[i-1];if(m>0)up+=m;else dn-=m;if(Math.abs(C[i]-C[i-10])<1.5*u){up=0;dn=0;}}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6)+' pip';
for(const k of Object.keys(R).sort())console.log(k.padEnd(74),f(R[k][0]),'·',f(R[k][1]));
