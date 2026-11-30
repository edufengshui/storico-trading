// 30/11/2026 (S83). Edu: "lo ZF che e' l'indicatore del trend si deve rafforzare con l'incremento dei pip 'macinati' sul suo percorso.
// Durante un periodo relativamente calmo azzeriamo il contatore. Ad ogni guadagno o perdita mettiamo i due valori, es. EURUSD +30/-90.
// Facciamo contare i pip come una forza energetica che si aggiunge alla forza stagionale del palazzo dove sta lo ZF."
// CONTATORE (costruzione di Claude dove Edu non ha fissato i numeri): periodo calmo = la chiusura e' a meno di CALMA (1,5) escursioni
// giornaliere mediane dalla chiusura di 10 giorni prima -> azzera. Dopo, ogni giorno somma i pip saliti e i pip scesi (chiusura su chiusura).
// Forza dei pip = (pip col trend - pip contro) in escursioni mediane. Forza stagionale del palazzo dello ZF = tempo() di qmdj.js (0-4).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/contatore_pip.js [calma 1.5]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const PEL={1:'W',2:'E',3:'L',4:'L',6:'M',7:'M',8:'E',9:'F'},GEN={L:'F',F:'E',E:'M',M:'W',W:'L'},CTL={L:'E',E:'W',W:'F',F:'M',M:'L'},BEL={'子':'W','亥':'W','寅':'L','卯':'L','巳':'F','午':'F','申':'M','酉':'M','辰':'E','戌':'E','丑':'E','未':'E'};
const tempo=(pe,me)=>pe===me?4:GEN[me]===pe?3:GEN[pe]===me?2:CTL[pe]===me?1:0;
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const CALMA=+(process.argv[2]||1.5), med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];}, fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const CNT={},O={};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);const g=by[d]=by[d]||{hi:-1e9,lo:1e9};g.hi=Math.max(g.hi,b.o,b.c);g.lo=Math.min(g.lo,b.o,b.c);if(h==='00'){g.o=b.o;O[c+d]=b.o;}else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),C=gg.map(d=>by[d].c),Rg=gg.map(d=>by[d].hi-by[d].lo);let up=0,dn=0,da=null;
 for(let i=61;i<gg.length;i++){const u=med(Rg.slice(i-60,i));CNT[c+gg[i]]={up:up/u,dn:dn/u,gg:da==null?null:i-da};   // stato alla vigilia del giorno i
  const m=C[i]-C[i-1];if(m>0)up+=m;else dn-=m;if(da==null)da=i;
  if(Math.abs(C[i]-C[i-10])<CALMA*u){up=0;dn=0;da=null;}}}
const R={},add=(k,x,v,p)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[x.date<'2024'?0:1];g[0]++;g[1]+=v;g[2]+=p;};
for(const x of D){const n=CNT[x.cross+x.date],o=O[x.cross+x.date];if(!n||o==null)continue;const seed=parseInt(f3(o),10),p=x.date.split('-').map(Number);let c,b;
 try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);b=Q.bilancia(c,x.trend);}catch(e){continue;}if(!c||!b)continue;
 let zf=null;for(let k=1;k<=9;k++)if(k!==5&&c.palaces[k].zhiFu)zf=k;if(!zf)continue;
 const st=tempo(PEL[zf],BEL[c.mese[1]]),col=x.trend==='LONG'?n.up:n.dn,con=x.trend==='LONG'?n.dn:n.up,net=col-con,ok=x.real===x.trend?1:0,mv=(ok?1:-1)*x.move;
 const fp=net<=-2?'0 pip CONTRO il trend (<=-2)':net<2?'1 contatore vicino a zero':net<6?'2 pip col trend 2-6':net<12?'3 pip col trend 6-12':'4 pip col trend oltre 12';
 const fs_=st>=3?'forte (in stagione)':'debole';
 add('A '+fp+' | segue',x,ok,mv);
 add('B ZF in palazzo '+fs_+' | segue',x,ok,mv);
 add('C ZF '+fs_+' + '+fp+' | segue',x,ok,mv);
 const m=x.trend==='LONG'?b.long-b.short:b.short-b.long;
 if(m!==0)add('D bilancia com\'e\' | giusta',x,(m>0?1:0)===ok?1:0,((m>0?1:0)===ok?1:-1)*x.move);
 for(const [nome,v] of [['E voto 1 per segue se pip>=6',net>=6?1:0],['F voto 1 se pip>=6, 2 se >=12',net>=12?2:net>=6?1:0],['G voto 1 per segue se pip>=6 e contro se <=-2',net>=6?1:net<=-2?-1:0],['H voto 1 solo se ZF debole e pip>=6',st<3&&net>=6?1:0]]){const t=m+v;if(t!==0)add(nome+' | bilancia giusta',x,(t>0?1:0)===ok?1:0,((t>0?1:0)===ok?1:-1)*x.move);}
 if(x.liv==='LI'&&x.liDir&&x.liDir!==x.trend){const g=x.liDir===x.real?1:0;add('L Lio CONTRO il trend, '+fp+' | Lio giusto',x,g,(g?1:-1)*x.move);}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6)+' pip';
for(const k of Object.keys(R).sort())console.log(k.padEnd(66),f(R[k][0]),'·',f(R[k][1]));
// stato di oggi dai prezzi dal vivo
