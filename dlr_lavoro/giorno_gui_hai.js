// Edu 16/12/2026 (NZDUSD 16/10): "il giorno Gui Hai e' l'ultimo dei 60 quindi non mi aspetto che in questo giorno vi siano rimbalzi significativi contro un trend strutturato. Verifica se e' vero"
// Tutti i cross, apertura 00 -> chiusura della candela delle 21 GMT. Trend = chiusura del giorno prima sopra o sotto la sua EMA 12 (calcolata qui). Strutturato (definizione di Claude): stesso verso da 10+ giorni.
const fs=require('fs'),L=require('../node_modules/lunar-javascript'),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const gz=d=>{const [y,m,g]=d.split('-').map(Number);return L.Solar.fromYmd(y,m,g).getLunar().getDayInGanZhi()},T=[];
for(const c in H){const p=c.includes('JPY')?100:1e4,G={};for(const b of H[c]){const d=b.t.slice(0,10),h=+b.t.slice(11,13);if(h<=21)(G[d]??=[]).push(b)}
 let ema=null,verso=null,da=0;for(const d of Object.keys(G).sort()){const wd=new Date(d+'T00:00Z').getUTCDay(),b=G[d];if(wd===0||wd===6||b.length<18)continue;const o=b[0].o,cl=b.at(-1).c;
  if(ema!==null&&verso){const s=verso==='LONG'?1:-1;let pe=0;for(const x of b)pe=Math.min(pe,(x.c-o)*p*s);T.push({c,d,g:gz(d),v:verso,da,mv:(cl-o)*p*s,pe})}
  ema=ema===null?cl:ema+(cl-ema)*2/13;const n=cl>ema?'LONG':'SHORT';if(n===verso)da++;else{verso=n;da=1}}}
const f=(a,k)=>(100*a.filter(k).length/(a.length||1)).toFixed(0)+'%',riga=(n,a)=>console.log(n.padEnd(34),'giornate',String(a.length).padStart(5),'date',String(new Set(a.map(t=>t.d)).size).padStart(4),'| segue',f(a.filter(t=>Math.abs(t.mv)>=10),t=>t.mv>0),'| contro 25+',f(a,t=>t.mv<=-25),'contro 50+',f(a,t=>t.mv<=-50),'| col trend 25+',f(a,t=>t.mv>=25),'| pip medi',(a.reduce((s,t)=>s+t.mv,0)/(a.length||1)).toFixed(1));
const S=t=>t.da>=10;
for(const [n,q] of [['tutte',()=>true],['prima 2024',t=>t.d<'2024'],['dal 2024',t=>t.d>='2024']]){riga(n+' · Gui Hai',T.filter(t=>q(t)&&t.g==='癸亥'));riga(n+' · altri giorni',T.filter(t=>q(t)&&t.g!=='癸亥'));riga(n+' · strutturato, Gui Hai',T.filter(t=>q(t)&&S(t)&&t.g==='癸亥'));riga(n+' · strutturato, altri',T.filter(t=>q(t)&&S(t)&&t.g!=='癸亥'))}
for(const k of [5,15,20]){riga('verso da '+k+'+ giorni, Gui Hai',T.filter(t=>t.da>=k&&t.g==='癸亥'));riga('verso da '+k+'+ giorni, altri',T.filter(t=>t.da>=k&&t.g!=='癸亥'))}
// posto di Gui Hai fra i 60 giorni, trend strutturato
const R=[...new Set(T.map(t=>t.g))].map(g=>{const a=T.filter(t=>S(t)&&t.g===g);return{g,n:a.length,q:a.filter(t=>t.mv<=-25).length/a.length,m:a.reduce((s,t)=>s+t.mv,0)/a.length}});
R.sort((a,b)=>a.q-b.q);console.log('posto per meno rimbalzi da 25+ contro il trend:',R.findIndex(r=>r.g==='癸亥')+1,'su',R.length,'| per pip medi col trend:',[...R].sort((a,b)=>b.m-a.m).findIndex(r=>r.g==='癸亥')+1);
console.log('per data, strutturato:');const D={};for(const t of T.filter(t=>S(t)&&t.g==='癸亥'))(D[t.d]??=[]).push(t);for(const d of Object.keys(D).sort())console.log(d,'rimbalzi 25+',D[d].filter(t=>t.mv<=-25).length,'su',D[d].length,D[d].map(t=>t.c+' '+t.mv.toFixed(0)).join(', '));
console.log('15/12 e 16/10/2026, tutti:',T.filter(t=>['2026-12-15','2026-10-16'].includes(t.d)).map(t=>t.d.slice(5)+' '+t.c+' '+t.v+' da '+t.da+'g '+t.mv.toFixed(0)).join(' | '));
