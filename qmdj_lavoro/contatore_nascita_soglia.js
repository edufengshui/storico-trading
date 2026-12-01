// 01/12/2026 (S84). Edu: "dobbiamo trovare un numero oltre il quale il Qimen (che usa questo parametro) prende il controllo e
// sopravanza Lio". Conto per soglia: forza del contatore dalla nascita >= N e Lio CONTRO il trend EMA -> quante volte ha ragione Lio
// (sei anni e vivo dal 17/10/2026) e quanti pip porta Lio. Uso: node qmdj_lavoro/contatore_nascita_soglia.js
const fs=require('fs'),DIR='/home/claude/storico-trading',CN=require('./contatore_nascita.js');
const O=JSON.parse(fs.readFileSync(DIR+'/orario_live.json')),H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses,D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const S={};for(const c in H){const m={};for(const b of (H[c]||[]).concat(O[c]||[]))m[b.t]=b;S[c]=CN.serie(Object.keys(m).sort().map(k=>m[k]),4).out;}
const fz=(c,d,tr)=>{const x=S[c]&&S[c][d];if(!x)return null;return (tr==='LONG'?x.up-x.dn:x.dn-x.up)/x.u;};
const R={},add=(k,p,ok,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0],[0,0,0]])[p];g[0]++;g[1]+=ok;g[2]+=(ok?1:-1)*mv;};
const NN=[6,8,10,12,14,16,18,20,25];
for(const x of D){if(x.liv!=='LI'||!x.liDir||x.liDir===x.trend)continue;const f=fz(x.cross,x.date,x.trend);if(f==null)continue;for(const N of NN)if(f>=N)add(String(N).padStart(2),x.date<'2024'?0:1,x.liDir===x.real?1:0,x.move);}
const r=require(DIR+'/registro_live.json'),righe=[];
for(const d of Object.keys(r).sort()){if(d<'2026-10-17')continue;for(const t of r[d]){if(t.livello!=='LI'||t.esito==null||!/^(LONG|SHORT)$/.test(t.signal)||!/^(LONG|SHORT)$/.test(t.trend)||t.signal===t.trend)continue;const f=fz(t.cross,d,t.trend);if(f==null)continue;
 for(const N of NN)if(f>=N)add(String(N).padStart(2),2,t.esito>0?1:0,Math.abs(t.esito)); if(f>=10)righe.push(d+' '+t.cross+' forza '+f.toFixed(1)+' Lio '+t.signal+' '+(t.forza||'')+' esito '+t.esito);}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6);
console.log('forza >= N, Lio contro il trend: Lio giusto | prima del 2024 · dal 2024 · vivo');
for(const k of Object.keys(R).sort())console.log(k,f(R[k][0]),'·',f(R[k][1]),'·',f(R[k][2]));console.log(righe.join('\n'));
