// 30/11/2026 (S83). Griglia di partenza del trend su giorni DAVVERO consecutivi (lun-ven con barre 00 e 21), tutti i giorni di tutti i
// cross di full1h.json, non solo le carte della base: dopo N giorni su 5 col trend (trend rimasto uguale), oggi il mercato segue?
// (I conti di griglia_partenza.py usavano le ultime 5 CARTE della base, che non sono giorni di fila.) Uso: node qmdj_lavoro/griglia_giorni_veri.js
const T=require('/home/claude/storico-trading/trend.js'),H=require('/home/claude/storico-trading/full1h.json').crosses,fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
const R={},add=(k,d,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[d<'2024'?0:1];g[0]++;g[1]+=ok;g[2]+=mv;};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);if(h==='00')(by[d]=by[d]||{}).o=b.o;else if(h==='21')(by[d]=by[d]||{}).c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),pip=/JPY/.test(c)?100:10000,tr=[],ok=[];
 for(let i=0;i<gg.length;i++){if(i<20){tr.push(null);ok.push(0);continue;}const et=T.emaTrend(gg.slice(Math.max(0,i-80),i).map(d=>by[d].c)),t=et.direction==='up'?1:et.direction==='down'?-1:0;tr.push(t);ok.push(t&&((by[gg[i]].c-by[gg[i]].o)*t>0)?1:0);}
 for(let i=30;i<gg.length;i++){if(!tr[i])continue;const mv=(by[gg[i]].c-by[gg[i]].o)*pip*tr[i];let same=true,n=0;for(let j=i-5;j<i;j++){if(tr[j]!==tr[i])same=false;n+=ok[j];}
  add('0 tutti i giorni',gg[i],ok[i],mv);if(same)add('giorni col trend: '+n+' su 5',gg[i],ok[i],mv);}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6)+' pip';
for(const k of Object.keys(R).sort())console.log(k.padEnd(30),f(R[k][0]),'·',f(R[k][1]));
