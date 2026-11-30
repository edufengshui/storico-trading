// 30/11/2026 (S83). Edu, guardando EURUSD giornaliero: "vedo una cascata verso il basso... un trend ribassista che non si ferma, che non
// trova una linea di supporto da dove rimbalzare". CASCATA vista alla vigilia, senza sapere il dopo: la chiusura di ieri e' il nuovo
// minimo (trend SHORT) o massimo (trend LONG) degli ultimi N giorni = nessun supporto sotto. Oggi il mercato segue? E Lio contro il trend?
// Uso: node qmdj_lavoro/cascata.js   (base /tmp/dump.json per Lio)
const T=require('/home/claude/storico-trading/trend.js'),H=require('/home/claude/storico-trading/full1h.json').crosses,fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
const D=JSON.parse(require('fs').readFileSync('/tmp/dump.json')),LI={};for(const x of D)if(x.liv==='LI'&&x.liDir)LI[x.cross+x.date]=x;
const R={},add=(k,d,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[d<'2024'?0:1];g[0]++;g[1]+=ok;g[2]+=mv;};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);if(h==='00')(by[d]=by[d]||{}).o=b.o;else if(h==='21')(by[d]=by[d]||{}).c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),pip=/JPY/.test(c)?100:10000,C=gg.map(d=>by[d].c);
 for(let i=70;i<gg.length;i++){const et=T.emaTrend(C.slice(i-80<0?0:i-80,i)),t=et.direction==='up'?1:et.direction==='down'?-1:0;if(!t)continue;
  const mv=(by[gg[i]].c-by[gg[i]].o)*pip*t,ok=mv>0?1:0,y=C[i-1];
  const estr=N=>{const w=C.slice(i-N,i);return t>0?y>=Math.max(...w):y<=Math.min(...w);};
  // quanti degli ultimi 10 giorni hanno chiuso nel verso del trend (candele rosse per lo short)
  let rosse=0;for(let j=i-10;j<i;j++)if((by[gg[j]].c-by[gg[j]].o)*t>0)rosse++;
  const k=estr(60)?'3 chiusura di ieri = estremo di 60 giorni':estr(20)?'2 estremo di 20 giorni':estr(10)?'1 estremo di 10 giorni':'0 nessun estremo';
  add('A '+k+' | il mercato segue',gg[i],ok,mv);
  add('B candele col trend negli ultimi 10 giorni: '+(rosse>=8?'8-10':rosse>=6?'6-7':rosse>=4?'4-5':'0-3')+' | il mercato segue',gg[i],ok,mv);
  if(estr(20)&&rosse>=7)add('C CASCATA (estremo di 20 giorni E 7+ candele su 10 col trend) | il mercato segue',gg[i],ok,mv);
  const x=LI[c+gg[i]];if(x){const contro=x.liDir!==x.trend,g=x.liDir===x.real?1:0,p=(g?1:-1)*x.move;
   add('L Lio '+(contro?'CONTRO il':'COL')+' trend, '+(estr(20)?'ieri estremo di 20 giorni':'nessun estremo di 20')+' | Lio giusto',gg[i],g,p);
   if(estr(20)&&rosse>=7)add('M Lio '+(contro?'CONTRO il':'COL')+' trend in CASCATA | Lio giusto',gg[i],g,p);
   if(estr(60))add('N Lio '+(contro?'CONTRO il':'COL')+' trend, ieri estremo di 60 giorni | Lio giusto',gg[i],g,p);
   if(contro)add('O Lio CONTRO il trend, '+x.liForza+', '+(estr(20)?'estremo di 20':'nessun estremo')+' | Lio giusto',gg[i],g,p);}}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6)+' pip';
for(const k of Object.keys(R).sort())console.log(k.padEnd(84),f(R[k][0]),'·',f(R[k][1]));
