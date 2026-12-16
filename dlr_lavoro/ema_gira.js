// S107 (16/12/2026), da NZDUSD 16/10: giorni in cui la EMA 12 sta girando = trend non definito? Misura con la PENDENZA della EMA in punta
// (come worker_index.js: emaSeries, verso = pendenza), in pip, e con l'eta' del verso (emaRun). Per fascia: quante giornate (sopra 10 pip),
// quanto spesso il mercato segue il trend, e come vanno metodo DLR in prova, Lio e qimen (bilancia con pip e canale). Vivo | prima 2024 | dal 2024.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require(__dirname+'/../qmdj.js'), QR=require(__dirname+'/../qmdj_registro.js'), BR='子丑寅卯辰巳午未申酉戌亥';
const {metodo}=require('./metodo_s105.js'),fs=require('fs'),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),D=JSON.parse(fs.readFileSync('/tmp/dump.json')),R=require('../registro_live.json');
const TAGLIO=+(process.env.TAGLIO||21), QIMEN=process.env.QIMEN!=='0', E={}, o={};
for(const c in H){const G={},pf=c.includes('JPY')?100:1e4;for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;if(+b.t.slice(11,13)<=TAGLIO)(G[b.t.slice(0,10)]??=[]).push(b)}
 const cl=[],ds=[];for(const d of Object.keys(G).sort()){const w=new Date(d+'T00:00Z').getUTCDay();if(w===0||w===6||G[d].length<18)continue;
  // stato della EMA con le chiusure fino al giorno prima di d
  if(cl.length>=13){let e=0;for(let j=0;j<12;j++)e+=cl[j];e/=12;const s=[e];for(let i=12;i<cl.length;i++){e=cl[i]*2/13+e*11/13;s.push(e)}
   const n=s.length,p=(s[n-1]-s[n-2])*pf;let run=1;for(let q=n-2;q>=1;q--){if(((s[q]-s[q-1])>0)===(p>0))run++;else break}
   E[c+'|'+d]={v:p>0?'LONG':'SHORT',p:Math.abs(p),run}}
  cl.push(G[d].at(-1).c);ds.push(d)}}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A=[];let tot=[0,0],okk=[0,0];
const qim=(c,d,seed,trend)=>{if(!QIMEN)return null;try{const p=QR.contatorePip('/tmp/storia',c,d,trend),dd=d.split('-').map(Number),k=Q.oraria(Date.UTC(dd[0],dd[1]-1,dd[2]),BR[((seed-1)%12+12)%12]);if(!k)return null;
  if(p){k.pipZF=p.forza;k.pipTesto=p.testo;k.pipCanale=p.canale?p.canale.stato:null;k.pipCanaleTesto=null}const b=Q.bilancia(k,trend);return b&&b.dir?b.dir:null}catch(e){return null}};
const met=(a,i,d,c,seed,t,real,lio)=>{const e=E[c+'|'+d];if(!e)return;tot[i]++;if(e.v!==t)return;okk[i]++;const z=metodo(d,seed),opp=t==='LONG'?'SHORT':'LONG';
 a.push({d,c,e,segue:real===t,dlr:z&&/^(segue|non)$/.test(z.esito)?(z.esito==='segue'?t:opp):null,lio:/^(LONG|SHORT)$/.test(lio)?lio:null,q:qim(c,d,seed,t),real})};
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)>=10)met(V,0,d,x.cross,x.seed,x.trend,mv>0?'LONG':'SHORT',x.signal)}}
for(const x of D){const p=o[x.cross+'|'+x.date];if(p&&x.real&&x.trend&&Math.abs(x.move)>=10)met(A,1,x.date,x.cross,f3(p),x.trend,x.real,x.liDir)}
console.log('verso della EMA ricalcolato uguale al registro: vivo',okk[0],'su',tot[0],'| archivio',okk[1],'su',tot[1]);
console.log('NZDUSD 16/10',JSON.stringify(E['NZDUSD|2026-10-16']),'| EURUSD 16/10',JSON.stringify(E['EURUSD|2026-10-16']));
const pc=(a,f)=>{const k=a.filter(f).length;return (a.length?(100*k/a.length).toFixed(0):'-')+'% su '+String(a.length).padEnd(4)};
const riga=(nm,f)=>{console.log(nm.padEnd(30)+[V,A.filter(t=>t.d<'2024'),A.filter(t=>t.d>='2024')].map(T=>{const a=T.filter(f);return 'segue '+pc(a,t=>t.segue)+' DLR '+pc(a.filter(t=>t.dlr),t=>t.dlr===t.real)+' Lio '+pc(a.filter(t=>t.lio),t=>t.lio===t.real)+' qimen '+pc(a.filter(t=>t.q),t=>t.q===t.real)}).join(' | '))};
console.log('colonne: vivo | prima 2024 | dal 2024');riga('TUTTE',t=>true);
for(const [a,b] of [[0,.25],[.25,.5],[.5,1],[1,2],[2,4],[4,8],[8,1e9]])riga('pendenza '+a+'-'+(b>1e8?'oltre':b)+' pip',t=>t.e.p>=a&&t.e.p<b);
for(const s of [.25,.5,1,1.5,2,3])riga('pendenza sotto '+s,t=>t.e.p<s);
for(const n of [1,2,3])riga('eta\' del verso '+n,t=>t.e.run===n);riga('eta\' 4-9',t=>t.e.run>3&&t.e.run<10);riga('eta\' 10+',t=>t.e.run>=10);
for(const s of [.5,1,2])for(const n of [1,2,3])riga('eta\' fino a '+n+' e pend. sotto '+s,t=>t.e.run<=n&&t.e.p<s);
for(const s of [.5,1,2])riga('eta\' 4+ e pend. sotto '+s,t=>t.e.run>=4&&t.e.p<s);
