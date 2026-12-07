// S100 (07/12/2026). Edu, col grafico giornaliero di USDJPY e il canale disegnato: "qui si vede chiaramente la linea di supporto del
// trend"; "e' un'area di rimbalzo e vale anche per la linea di resistenza in alto". LINEE DI TENDENZA IN DIAGONALE (mai provate: il 01/12
// si erano provati solo i livelli orizzontali). Le misure sono scelte di Claude:
// - giorni lun-ven dalle barre orarie (full1h.json + orario_live.json), massimo/minimo/apertura/chiusura del giorno;
// - giornata = mediana (massimo - minimo) degli ultimi 40 giorni; punto di svolta = minimo (massimo) piu' basso (alto) di K giorni prima e dopo;
// - linea = retta per gli ultimi due punti di svolta dello stesso tipo, usabile da quando il secondo e' confermato (K giorni dopo);
//   SUP = per due minimi crescenti (supporto del trend che sale); RES = per due massimi calanti (resistenza del trend che scende);
//   TETTO = per due massimi crescenti (bordo alto del canale che sale); FONDO = per due minimi calanti (bordo basso del canale che scende);
// - AREA = la linea piu' o meno FASCIA giornate (0,25). Tocco = primo giorno in cui il prezzo entra nell'area venendo da fuori
//   (il giorno prima stava oltre l'area). Linea rotta = chiusura oltre la linea di ROTTO (0,5) giornate: non si usa piu'.
// - dopo il tocco: la chiusura a 1, 3, 5 giorni rispetto alla chiusura del giorno del tocco, in giornate, positiva = RIMBALZO;
//   gara: +1 giornata di rimbalzo dalla linea prima di -1 giornata oltre la linea (chiusure), entro 10 giorni.
// - confronto: la stessa linea SPOSTATA di 1 giornata verso il prezzo (linea finta, stessa pendenza) e tutti i giorni con la linea viva.
const fs=require('fs'), D=__dirname+'/..';
const K=+(process.env.K||3), FASCIA=+(process.env.FASCIA||0.25), ROTTO=+(process.env.ROTTO||0.5), TAGLIO=process.env.TAGLIO||'2024-01-01';
const H=JSON.parse(fs.readFileSync(D+'/full1h.json')).crosses, O=(j=>j.crosses||j)(JSON.parse(fs.readFileSync(D+'/orario_live.json')));
function giorni(c){ const by={}, visti={};
  for(const b of (O[c]||[]).concat(H[c]||[])){ if(visti[b.t]) continue; visti[b.t]=1; const d=b.t.slice(0,10), g=by[d]||(by[d]={d,hi:-1e9,lo:1e9,o:null,c:null,t0:'z',t1:''});
    g.hi=Math.max(g.hi,b.h!=null?b.h:Math.max(b.o,b.c)); g.lo=Math.min(g.lo,b.l!=null?b.l:Math.min(b.o,b.c));
    if(b.t<g.t0){g.t0=b.t;g.o=b.o;} if(b.t>g.t1){g.t1=b.t;g.c=b.c;} }
  return Object.values(by).filter(g=>{const w=new Date(g.d+'T12:00:00Z').getUTCDay();return w>=1&&w<=5;}).sort((a,b)=>a.d<b.d?-1:1); }
const T={}; const add=(k,per,o)=>{const r=T[k]||(T[k]=[{},{}]); const x=r[per]; x.n=(x.n||0)+1; for(const f of ['d1','d3','d5']){ if(o[f]==null) continue; x[f+'n']=(x[f+'n']||0)+1; if(o[f]>0) x[f+'p']=(x[f+'p']||0)+1; x[f+'s']=(x[f+'s']||0)+o[f]; }
  if(o.gara!=null){ x.gn=(x.gn||0)+1; if(o.gara>0) x.gp=(x.gp||0)+1; } };
const LISTA=[];
for(const c in H){ const G=giorni(c), n=G.length; const gio=[]; for(let i=0;i<n;i++){ const a=G.slice(Math.max(0,i-40),i).map(g=>g.hi-g.lo).sort((x,y)=>x-y); gio[i]=a.length>=20?a[a.length>>1]:null; }
  const pl=[], ph=[]; for(let i=K;i<n-K;i++){ let lo=true, hi=true; for(let j=i-K;j<=i+K;j++){ if(j===i) continue; if(G[j].lo<=G[i].lo) lo=false; if(G[j].hi>=G[i].hi) hi=false; } if(lo) pl.push(i); if(hi) ph.push(i); }
  // esito dopo il tocco al giorno t; s = +1 il rimbalzo e' verso l'alto (supporto), -1 verso il basso (resistenza); L(i) = valore della linea
  const esito=(t,s,L)=>{ const g=gio[t], o={}; for(const k of [1,3,5]) if(G[t+k]) o['d'+k]=s*(G[t+k].c-G[t].c)/g;
    for(let j=t;j<Math.min(n,t+11);j++){ const x=s*(G[j].c-L(j))/g; if(x>=1){o.gara=1;break;} if(x<=-1){o.gara=-1;break;} } return o; };
  const prova=(P,tipo,s,cresc)=>{ for(let q=1;q<P.length;q++){ const a=P[q-1], b=P[q], va=s>0?G[a].lo:G[a].hi, vb=s>0?G[b].lo:G[b].hi; if(cresc!==(vb>va)) continue;
      const m=(vb-va)/(b-a), fine=q+1<P.length?P[q+1]+K:n-1;   // la linea vale finche' non c'e' un nuovo punto di svolta confermato
      for(const [nome,sp] of [['vera',0],['finta',1]]){ let dentroIeri=true, fatto=false;
        for(let i=b+K+1;i<=fine&&i<n;i++){ const g=gio[i]; if(!g) continue; const L=j=>vb+m*(j-b)+s*sp*gio[i], l=L(i), per=G[i].d<TAGLIO?0:1;
          if(s*(G[i-1].c-L(i-1))<-ROTTO*g) break;   // rotta
          const est=s>0?G[i].lo:G[i].hi, dist=s*(est-l)/g;   // quanto l'estremo del giorno sta dalla parte "buona" della linea
          const dentro=dist<=FASCIA;
          if(nome==='vera'&&!fatto) add('BASE '+tipo+' (tutti i giorni con la linea viva)',per,esito(i,s,L));
          if(dentro&&!dentroIeri&&!fatto){ fatto=true; const o=esito(i,s,L); add(tipo+' '+nome,per,o); add((s>0===cresc?'COL TREND ':'BORDO DEL CANALE ')+nome,per,o); add('TUTTE '+nome,per,o);
            if(nome==='vera') LISTA.push([c,G[i].d,tipo,'linea '+l.toFixed(c.includes('JPY')?2:4),'d5 '+(o.d5==null?'-':o.d5.toFixed(2))].join(' ')); }
          dentroIeri=dentro; } } } };
  prova(pl,'SUP (due minimi crescenti)',1,true); prova(ph,'RES (due massimi calanti)',-1,false);
  prova(ph,'TETTO (due massimi crescenti)',-1,true); prova(pl,'FONDO (due minimi calanti)',1,false);
}
const pc=(a,b)=>b?(100*a/b).toFixed(0)+'%':'-', md=(a,b)=>b?(a/b).toFixed(2):'-';
console.log('K='+K+' FASCIA='+FASCIA+' ROTTO='+ROTTO+'   colonne: n | rimbalzo a 1g, 3g, 5g (% e media in giornate) | gara +1/-1   ||  prima del '+TAGLIO+' · dopo');
for(const k of Object.keys(T).sort()){ const f=x=>!x.n?'-':String(x.n).padStart(5)+' | '+pc(x.d1p,x.d1n)+' '+pc(x.d3p,x.d3n)+' '+pc(x.d5p,x.d5n)+' ('+md(x.d5s,x.d5n)+') | gara '+pc(x.gp,x.gn)+' ('+(x.gn||0)+')';
  console.log(k.padEnd(52),f(T[k][0]),' · ',f(T[k][1])); }
if(process.env.LISTA) LISTA.filter(l=>l.includes(process.env.LISTA)).forEach(l=>console.log(l));
