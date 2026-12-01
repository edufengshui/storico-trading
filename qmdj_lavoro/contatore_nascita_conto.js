// 01/12/2026 (S84). Conto del contatore DALLA NASCITA (contatore_nascita.js) sui sei anni e sul vivo dal 17/10/2026:
// il mercato segue il trend? Lio contro il trend ha ragione? Per fasce di forza. Uso: node qmdj_lavoro/contatore_nascita_conto.js [giro 4]
const fs=require('fs'),DIR='/home/claude/storico-trading',CN=require('./contatore_nascita.js'),GIRO=+(process.argv[2]||4);
const O=JSON.parse(fs.readFileSync(DIR+'/orario_live.json')),H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses,D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const S={};for(const c in H){const m={};for(const b of (H[c]||[]).concat(O[c]||[]))m[b.t]=b;S[c]=CN.serie(Object.keys(m).sort().map(k=>m[k]),GIRO).out;}
const fa=f=>f<=-6?'0 forza <= -6 (pip contro il trend EMA)':f<=-2?'1 forza da -6 a -2':f<2?'2 vicino a zero':f<6?'3 forza 2-6':f<12?'4 forza 6-12':'5 forza oltre 12';
const R={},add=(k,p,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0],[0,0,0]])[p];g[0]++;g[1]+=ok;g[2]+=(ok?1:-1)*mv;};
const fz=(c,d,tr)=>{const x=S[c]&&S[c][d];if(!x)return null;return (tr==='LONG'?x.up-x.dn:x.dn-x.up)/x.u;};
for(const x of D){const f=fz(x.cross,x.date,x.trend);if(f==null)continue;const p=x.date<'2024'?0:1;add('A il mercato segue | '+fa(f),p,x.real===x.trend?1:0,x.move);
 if(x.liv==='LI'&&x.liDir){add((x.liDir!==x.trend?'B Lio CONTRO il trend, Lio giusto | ':'C Lio COL trend, Lio giusto | ')+fa(f),p,x.liDir===x.real?1:0,x.move);}}
const r=require(DIR+'/registro_live.json');
for(const d of Object.keys(r).sort()){if(d<'2026-10-17')continue;for(const t of r[d]){if(t.livello!=='LI'||t.esito==null||!/^(LONG|SHORT)$/.test(t.signal)||!/^(LONG|SHORT)$/.test(t.trend))continue;const f=fz(t.cross,d,t.trend);if(f==null)continue;
 const ok=t.esito>0?1:0,segue=(t.signal===t.trend)===(t.esito>0)?1:0;add('A il mercato segue | '+fa(f),2,segue,Math.abs(t.esito));
 add((t.signal!==t.trend?'B Lio CONTRO il trend, Lio giusto | ':'C Lio COL trend, Lio giusto | ')+fa(f),2,ok,Math.abs(t.esito));}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6);
console.log('giro',GIRO,'| prima del 2024 · dal 2024 · vivo dal 17/10 (solo trade di Lio)');
for(const k of Object.keys(R).sort())console.log(k.padEnd(72),f(R[k][0]),'·',f(R[k][1]),'·',f(R[k][2]));
