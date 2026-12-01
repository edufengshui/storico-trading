// 01/12/2026 (S84). Giornata del 30/11: Lio LONG contro il trend SHORT su tutti e 5 i cross insieme, 4 persi. Conto: nei giorni in cui Lio
// va contro il trend EMA su molti cross insieme, come vanno quei trade? Anche col contatore dalla nascita carico (forza >= 6) su quei cross.
// Uso: node qmdj_lavoro/lio_contro_insieme.js
const fs=require('fs'),DIR='/home/claude/storico-trading',CN=require('./contatore_nascita.js');
const O=JSON.parse(fs.readFileSync(DIR+'/orario_live.json')),H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses,D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.liv==='LI'&&x.liDir);
const S={};for(const c in H){const m={};for(const b of (H[c]||[]).concat(O[c]||[]))m[b.t]=b;S[c]=CN.serie(Object.keys(m).sort().map(k=>m[k]),4).out;}
const fz=(c,d,tr)=>{const x=S[c]&&S[c][d];if(!x)return null;return (tr==='LONG'?x.up-x.dn:x.dn-x.up)/x.u;};
const G={};for(const x of D)(G[x.date]=G[x.date]||[]).push({c:x.cross,contro:x.liDir!==x.trend,ok:x.liDir===x.real?1:0,mv:x.move,f:fz(x.cross,x.date,x.trend),p:x.date<'2024'?0:1});
const r=require(DIR+'/registro_live.json');
for(const d of Object.keys(r).sort()){if(d<'2026-10-17')continue;for(const t of r[d]){if(t.livello!=='LI'||t.esito==null||!/^(LONG|SHORT)$/.test(t.signal)||!/^(LONG|SHORT)$/.test(t.trend))continue;(G['v'+d]=G['v'+d]||[]).push({c:t.cross,contro:t.signal!==t.trend,ok:t.esito>0?1:0,mv:Math.abs(t.esito),f:fz(t.cross,d,t.trend),p:2});}}
const R={},add=(k,t)=>{const g=(R[k]=R[k]||[[0,0,0,0],[0,0,0,0],[0,0,0,0]])[t.p];g[0]++;g[1]+=t.ok;g[2]+=(t.ok?1:-1)*t.mv;},gio=(k,p)=>{(R[k]=R[k]||[[0,0,0,0],[0,0,0,0],[0,0,0,0]])[p][3]++;};
const righe=[];
for(const d in G){const T=G[d],K=T.length,C=T.filter(t=>t.contro),M=C.length,car=C.filter(t=>t.f!=null&&t.f>=6).length,p=T[0].p;
 const a='A contro il trend su '+(M>=5?'5 o piu':M)+' cross';for(const t of C)add(a,t);gio(a,p);
 if(M>=4){const b='B contro su 4+ cross, '+(M===K?'TUTTI i trade del giorno':'ma non tutti');for(const t of C)add(b,t);gio(b,p);}
 const c='C contro col contatore carico (>=6) su '+(car>=4?'4 o piu':car)+' cross';for(const t of C.filter(t=>t.f>=6))add(c,t);if(car)gio(c,p);
 if(p===2&&M>=4)righe.push(d.slice(1)+' contro '+M+' su '+K+' (carichi '+car+'): '+C.map(t=>t.c+' '+(t.ok?'+':'-')+t.mv).join(', '));}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+' trade, '+String(g[3]).padStart(3)+' gg) '+String(Math.round(g[2])).padStart(6);
console.log('Lio giusto sui trade CONTRO il trend | prima del 2024 · dal 2024 · vivo dal 17/10');
for(const k of Object.keys(R).sort())console.log(k.padEnd(52),f(R[k][0]),'·',f(R[k][1]),'·',f(R[k][2]));console.log(righe.join('\n'));
