// 01/12/2026 (S84). Edu: "perche' non prendiamo la giornata di ieri come prototipo di studio. EURUSD dal 20 agosto a ieri come era
// il bilancio dei pip?" -> +644/-1438. Il contatore di S83 (azzerato a ogni pausa: 28 volte in tre mesi) leggeva +73/-228.
// CONTATORE DALLA NASCITA (Edu: "Assolutamente si"): si conta dal giorno in cui il tratto e' nato (estremo dello zig-zag sulle chiusure
// delle 21, giro = ritorno di GIRO (4) escursioni giornaliere mediane dall'estremo, come nascita_trend.js) e si azzera SOLO quando il
// tratto gira. forza = (pip nel verso del trend EMA - pip contro) in escursioni mediane (40 giorni). Tutto alla vigilia (giorni < data).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/contatore_nascita.js [data, default 2026-11-30]
const fs=require('fs'), DIR='/home/claude/storico-trading';
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];}, fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
function giorni(B){const by={};for(const b of B){const d=b.t.slice(0,10),h=b.t.slice(11,13),g=by[d]=by[d]||{hi:-1e9,lo:1e9};g.hi=Math.max(g.hi,b.o,b.c);g.lo=Math.min(g.lo,b.o,b.c);if(h==='00')g.o=b.o;else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null);return {gg,C:gg.map(d=>by[d].c),Rg:gg.map(d=>by[d].hi-by[d].lo)};}
// stato alla vigilia di ogni giorno: {dir, nato, up, dn, u}
function serie(B,GIRO){const {gg,C,Rg}=giorni(B),out={};let dir=0,ext=40;
 for(let i=41;i<=gg.length;i++){const u=med(Rg.slice(i-41,i-1));const j=i-1;   // j = ultimo giorno noto
  if(dir===0){if(Math.abs(C[j]-C[40])>GIRO*u){dir=C[j]>C[40]?1:-1;ext=j;}}
  else if((C[j]-C[ext])*dir>0)ext=j; else if((C[ext]-C[j])*dir>GIRO*u){dir=-dir;const e=ext;ext=j;var nato=e;}
  if(dir!==0&&nato===undefined)nato=40;
  if(dir){let up=0,dn=0;for(let k=nato+1;k<=j;k++){const m=C[k]-C[k-1];if(m>0)up+=m;else dn-=m;}
   const d=i<gg.length?gg[i]:'dopo';out[d]={dir,nato:gg[nato],up,dn,u,lun:Math.abs(C[j]-C[nato])/u,gg:j-nato};}}
 return {out,ultimo:gg[gg.length-1]};}
function contatore(B,cross,data,tr,GIRO){const s=serie(B.filter(b=>b.t.slice(0,10)<data),GIRO||4),x=s.out['dopo'];if(!x)return null;const pip=/JPY$/.test(cross)?100:10000;
 const net=(tr==='LONG'?x.up-x.dn:x.dn-x.up)/x.u;return {su:Math.round(x.up*pip),giu:Math.round(x.dn*pip),dal:x.nato,verso:x.dir>0?'LONG':'SHORT',forza:Math.round(net*10)/10,fino:s.ultimo};}
module.exports={serie,contatore,giorni};
if(require.main===module){const data=process.argv[2]||'2026-11-30';
 const O=JSON.parse(fs.readFileSync(DIR+'/orario_live.json')),H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses,R=require(DIR+'/registro_live.json'),QR=require(DIR+'/qmdj_registro.js');
 const tutte=c=>{const m={};for(const b of (H[c]||[]).concat(O[c]||[]))m[b.t]=b;return Object.keys(m).sort().map(k=>m[k]);};
 for(const t of R[data]||[]){if(t.livello!=='LI')continue;const n=contatore(tutte(t.cross),t.cross,data,t.trend),v=QR.contatorePip(DIR,t.cross,data,t.trend);
  console.log(t.cross,'trend',t.trend,'Lio',t.signal,t.forza||'','esito',t.esito,'| VECCHIO',v&&v.testo,'forza',v&&v.forza,'| NUOVO +'+n.su+'/-'+n.giu,'dal',n.dal,'tratto',n.verso,'forza',n.forza,'(prezzi fino al '+n.fino+')');}}
