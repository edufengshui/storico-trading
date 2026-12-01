// S85 (01/12/2026). Edu: "Dobbiamo inserire anche strumento dei trader professionisti. Il piu' semplice sono Supporto e Resistenza...
// si calcolano sul prezzo: se in passato l'indice ha rimbalzato verso l'alto quando ha toccato quel prezzo significa che il pavimento e' forte".
// Prima prova: i livelli vicini al prezzo di apertura di un giorno. Livello = minimo (o massimo) di un giorno che e' il piu' basso (alto) degli N
// giorni prima e dopo (N=5): li' il prezzo ha girato. Si contano i tocchi dentro una fascia di mezza escursione giornaliera mediana.
// Uso: node qmdj_lavoro/supporti.js CROSS AAAA-MM-GG [N 5]
const fs=require('fs'), [cross,data,Ns]=process.argv.slice(2), N=+(Ns||5), D='/home/claude/storico-trading/';
const H=JSON.parse(fs.readFileSync(D+'full1h.json')).crosses[cross]||[], o=JSON.parse(fs.readFileSync(D+'orario_live.json')), O=o[cross]||(o.crosses&&o.crosses[cross])||[];
const by={}; for(const b of H.concat(O)){ const d=b.t.slice(0,10), g=by[d]=by[d]||{hi:-1e9,lo:1e9}; const h=b.h!=null?b.h:Math.max(b.o,b.c), l=b.l!=null?b.l:Math.min(b.o,b.c); g.hi=Math.max(g.hi,h); g.lo=Math.min(g.lo,l); if(b.t.slice(11,13)==='00') g.o=b.o; g.c=b.c; }
const ds=Object.keys(by).sort().filter(d=>d<data&&![0,6].includes(new Date(d+'T12:00:00Z').getUTCDay())), pip=/JPY$/.test(cross)?100:10000;
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];}, u=med(ds.slice(-40).map(d=>by[d].hi-by[d].lo)), px=by[data]&&by[data].o!=null?by[data].o:by[ds[ds.length-1]].c;
const piv=[]; for(let i=N;i<ds.length-N;i++){ let lo=true,hi=true; for(let j=i-N;j<=i+N;j++){ if(j===i) continue; if(by[ds[j]].lo<=by[ds[i]].lo) lo=false; if(by[ds[j]].hi>=by[ds[i]].hi) hi=false; }
  if(lo) piv.push({d:ds[i],p:by[ds[i]].lo,t:'minimo'}); if(hi) piv.push({d:ds[i],p:by[ds[i]].hi,t:'massimo'}); }
console.log(cross,data,'prezzo',px,'escursione mediana',Math.round(u*pip),'pip; dati dal',ds[0],'al',ds[ds.length-1],'; ultimi 10 minimi giornalieri:',ds.slice(-10).map(d=>d.slice(5)+' '+by[d].lo).join(' | '));
const vic=piv.filter(x=>Math.abs(x.p-px)<=3*u).sort((a,b)=>a.p-b.p);
for(const x of vic) console.log(' ',x.t.padEnd(8),x.d,x.p.toFixed(/JPY$/.test(cross)?3:5),(x.p>px?'+':'')+Math.round((x.p-px)*pip),'pip dal prezzo');
// fasce: raggruppa i livelli entro mezza escursione
const all=piv.slice().sort((a,b)=>a.p-b.p), fasce=[]; for(const x of all){ const f=fasce[fasce.length-1]; if(f&&x.p-f.max<=u/2){ f.max=x.p; f.l.push(x); } else fasce.push({min:x.p,max:x.p,l:[x]}); }
console.log('FASCE entro 3 escursioni dal prezzo (almeno 2 tocchi):');
for(const f of fasce) if(f.l.length>=2&&f.max>=px-3*u&&f.min<=px+3*u) console.log('  da',f.min.toFixed(5),'a',f.max.toFixed(5),'| tocchi',f.l.length,'| minimi',f.l.filter(x=>x.t==='minimo').length,'massimi',f.l.filter(x=>x.t==='massimo').length,'|',f.l.map(x=>x.d).join(' '),'|',(f.min>px?'sopra il prezzo di ':f.max<px?'sotto il prezzo di ':'IL PREZZO E\' DENTRO, ')+(f.min>px?Math.round((f.min-px)*pip):f.max<px?Math.round((px-f.max)*pip):'')+' pip');
