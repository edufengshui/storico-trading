// 01/12/2026 (S84). Edu: "Ieri tutte le perdite erano contro dollaro. Sembra quindi evidente che quando c'e' di mezzo una valuta forte e
// tutti i trade aperti la riguardano la forza del trend si somma." Conto: forza del DOLLARO = contatore dalla nascita (contatore_nascita.js)
// dei 6 cross col dollaro, girato nel verso del dollaro (EURUSD che scende = dollaro che sale). n = quanti cross hanno il dollaro carico
// (forza >= SOGLIA) in un verso meno quanti nell'altro; somma = somma delle forze. Poi i trade di Lio sui cross col dollaro:
// CONTRO il dollaro forte o CON il dollaro forte. Uso: node qmdj_lavoro/valuta_forte.js [soglia 6] [data da stampare]
const fs=require('fs'),DIR='/home/claude/storico-trading',CN=require('./contatore_nascita.js'),SG=+(process.argv[2]||6);
const O=JSON.parse(fs.readFileSync(DIR+'/orario_live.json')),H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses,D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.liv==='LI'&&x.liDir);
const S={};for(const c in H){const m={};for(const b of (H[c]||[]).concat(O[c]||[]))m[b.t]=b;S[c]=CN.serie(Object.keys(m).sort().map(k=>m[k]),4).out;}
const USD=['EURUSD','GBPUSD','AUDUSD','NZDUSD','USDJPY','USDCAD','USDCHF'].filter(c=>S[c]);
const su=(c,d)=>{const x=S[c]&&S[c][d];if(!x)return null;const f=(x.up-x.dn)/x.u;return c.startsWith('USD')?f:-f;};   // forza verso il dollaro
const dollaro=d=>{let n=0,som=0,k=0;const det=[];for(const c of USD){const f=su(c,d);if(f==null)continue;k++;som+=f;if(f>=SG)n++;else if(f<=-SG)n--;det.push(c+' '+f.toFixed(1));}return k>=5?{n,som,det}:null;};
const R={},add=(k,p,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0],[0,0,0]])[p];g[0]++;g[1]+=ok;g[2]+=(ok?1:-1)*mv;};
const fascia=n=>n>=5?'5-6 cross':n>=4?'4 cross':n>=3?'3 cross':n>=1?'1-2 cross':'0';
const conta=(p,c,d,dir,trend,ok,mv)=>{if(!USD.includes(c))return;const u=dollaro(d);if(!u)return;const versoUsd=(c.startsWith('USD'))===(dir==='LONG')?1:-1,seg=Math.sign(u.n),a=Math.abs(u.n);
 if(!seg){add('0 dollaro senza verso (n=0) | Lio giusto',p,ok,mv);return;}
 add((versoUsd===seg?'2 Lio COL dollaro forte su ':'1 Lio CONTRO il dollaro forte su ')+fascia(a)+' | Lio giusto',p,ok,mv);
 if(versoUsd!==seg&&a>=4)add('3 CONTRO il dollaro forte su 4+ cross, '+(dir!==trend?'e contro il trend EMA':'ma col trend EMA')+' | Lio giusto',p,ok,mv);};
for(const x of D)conta(x.date<'2024'?0:1,x.cross,x.date,x.liDir,x.trend,x.liDir===x.real?1:0,x.move);
const r=require(DIR+'/registro_live.json'),righe=[];
for(const d of Object.keys(r).sort()){if(d<'2026-10-17')continue;for(const t of r[d]){if(t.livello!=='LI'||t.esito==null||!/^(LONG|SHORT)$/.test(t.signal))continue;conta(2,t.cross,d,t.signal,t.trend,t.esito>0?1:0,Math.abs(t.esito));
 const u=dollaro(d);if(u&&Math.abs(u.n)>=4&&USD.includes(t.cross)){const v=(t.cross.startsWith('USD'))===(t.signal==='LONG')?1:-1;righe.push(d+' dollaro n='+u.n+' '+t.cross+' Lio '+t.signal+(v===Math.sign(u.n)?' COL':' CONTRO')+' dollaro -> '+t.esito);}}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6);
console.log('soglia',SG,'| prima del 2024 · dal 2024 · vivo dal 17/10');
for(const k of Object.keys(R).sort())console.log(k.padEnd(74),f(R[k][0]),'·',f(R[k][1]),'·',f(R[k][2]));console.log(righe.join('\n'));
const dd=process.argv[3]||'2026-11-30',u=dollaro(dd);console.log(dd,'dollaro: n',u.n,'somma',u.som.toFixed(1),'|',u.det.join(', '));
