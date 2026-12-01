// 01/12/2026 (S84). Edu: "Ci serve anche la versione in cui oltre ad un certo numero di PIP caricati su ZF, il QMDJ prende il
// sopravvento su Lio proprio per evitare perdite generalizzate come ieri."
// Conto: nei giorni col contatore dei pip a forza >= N, dove la bilancia del qimen (con la voce dei pip) dice il contrario di Lio,
// chi vince. Storico (dump di misura_vivo, prima del 2024 · dal 2024) e vivo (registro_live dal 17/10/2026, contatore del registro).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/qimen_sopra_lio.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', REG=require('/home/claude/storico-trading/qmdj_registro.js');
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];}, fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const CNT={},O={};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);const g=by[d]=by[d]||{hi:-1e9,lo:1e9};g.hi=Math.max(g.hi,b.o,b.c);g.lo=Math.min(g.lo,b.o,b.c);if(h==='00'){g.o=b.o;O[c+d]=b.o;}else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),C=gg.map(d=>by[d].c),Rg=gg.map(d=>by[d].hi-by[d].lo);let up=0,dn=0;
 for(let i=41;i<gg.length;i++){const u=med(Rg.slice(i-40,i));CNT[c+gg[i]]={up:up/u,dn:dn/u};const m=C[i]-C[i-1];if(m>0)up+=m;else dn-=m;if(Math.abs(C[i]-C[i-10])<1.5*u){up=0;dn=0;}}}
const SOGLIE=[2,3,4,6,8], R={};
const add=(k,per,lioOk,mv)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0],[0,0,0]])[per];g[0]++;g[1]+=lioOk;g[2]+=(lioOk?1:-1)*mv;};
const conta=(per,forza,lio,qm,trend,real,mv)=>{ for(const N of SOGLIE){ if(forza<N)continue; const lo=lio===real?1:0;
  if(lio!==trend) add('N>='+N+' a) Lio contro il trend (tutti)',per,lo,mv);
  if(qm&&qm!==lio) add('N>='+N+' b) qimen contro Lio',per,lo,mv);
  if(qm&&qm!==lio&&lio!==trend) add('N>='+N+' c) qimen col trend, Lio contro',per,lo,mv);
  if(qm&&qm===lio) add('N>='+N+' d) qimen d\'accordo con Lio',per,lo,mv);
  if(!qm) add('N>='+N+' e) qimen tace',per,lo,mv); } };
for(const x of D){ if(x.liv!=='LI'||!x.liDir)continue; const n=CNT[x.cross+x.date],o=O[x.cross+x.date]; if(!n||o==null)continue; const seed=parseInt(f3(o),10),p=x.date.split('-').map(Number);
 const net=x.trend==='LONG'?n.up-n.dn:n.dn-n.up; if(net<2)continue; let c,b; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);c.pipZF=Math.round(net*10)/10;b=Q.bilancia(c,x.trend);}catch(e){continue;} if(!b)continue;
 conta(x.date<'2024'?0:1,net,x.liDir,b.dir||null,x.trend,x.real,x.move); }
const r=require('/home/claude/storico-trading/registro_live.json'),DIR='/home/claude/storico-trading',righe=[];
for(const d of Object.keys(r).sort()){ if(d<'2026-10-17')continue; const p=d.split('-').map(Number); for(const t of r[d]){ if(t.livello!=='LI'||t.esito==null||!t.seed||!/^(LONG|SHORT)$/.test(t.signal))continue; const tr=t.trend; if(tr!=='LONG'&&tr!=='SHORT')continue;
 const cp=REG.contatorePip(DIR,t.cross,d,tr); if(!cp||cp.forza<2)continue; let c,b; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((t.seed-1)%12+12)%12]);c.pipZF=cp.forza;c.filaTrend=REG.filaTrend(DIR,t.cross,d,tr);b=Q.bilancia(c,tr);}catch(e){continue;} if(!b)continue;
 const real=t.esito>0?t.signal:(t.signal==='LONG'?'SHORT':'LONG'); conta(2,cp.forza,t.signal,b.dir||null,tr,real,Math.abs(t.esito));
 if(b.dir&&b.dir!==t.signal)righe.push(d+' '+t.cross+' Lio '+t.signal+' ('+(t.forza||t.fiducia||'')+') qimen '+b.dir+' '+b.long+'-'+b.short+' trend '+tr+' forza '+cp.forza+' -> Lio '+t.esito); } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6);
console.log('Lio giusto % (carte) pip di Lio   |  prima del 2024 · dal 2024 · vivo dal 17/10');
for(const k of Object.keys(R).sort())console.log(k.padEnd(44),f(R[k][0]),'·',f(R[k][1]),'·',f(R[k][2]));
console.log(righe.join('\n'));
