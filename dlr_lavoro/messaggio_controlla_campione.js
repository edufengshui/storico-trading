// Strada in prova (ospite = trend, casa = chi resiste). Prima le quattro letture (campioni, flusso, vuoti in stagione),
// poi i messaggi: un messaggio non vuoto che CONTROLLA il campione vincente lo abbatte (Edu su USDCHF 09/12/2026, "Hai viene controllato dal 3m").
// uso: node messaggio_controlla_campione.js recenti [min] [da] [a]   |   node ... anni
global.window=global;const lj=require('/home/claude/storico-trading/node_modules/lunar-javascript');global.Solar=lj.Solar;global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js');global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const A=require('/home/claude/trading/daliuren.js'),fs=require('fs'),BR='子丑寅卯辰巳午未申酉戌亥';
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' '),py=c=>P[BR.indexOf(c)];
const E='A T L L T F F T M M T A'.split(' '),el=c=>E[BR.indexOf(c)];const G={L:'F',F:'T',T:'M',M:'A',A:'L'},C={L:'T',T:'A',A:'F',F:'M',M:'L'};
const stag=b=>Math.floor(((BR.indexOf(b)+1)%12)/3); // Hai Zi Chou=0, Yin Mao Chen=1...
function leggi(date,seed){const p=date.split('-').map(Number),hb=BR[(seed-1)%12];const c=A.buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb);if(!c||!c.fourLessons)return null;
 const L=c.fourLessons.map(l=>({b:l.top.branch,v:l.top.isVoid}));const M=Object.values(c.transmission.three);const mb=c.monthBranch;
 const gz='甲乙丙丁戊己庚辛壬癸'.indexOf(c.dayStem),s0=((BR.indexOf(c.dayBranch)-gz)%12+12)%12,V=[BR[(s0+10)%12],BR[(s0+11)%12]];
 // Edu (USDCAD 31/03/2021; ripetuto il 16/12/2026 su NZDUSD 28/10): il generale del mese e' sempre timely e forte, quindi mai vuoto. GENMESE=0 spegne.
 const mg=process.env.GENMESE==='0'?null:((c.monthGeneral&&c.monthGeneral.branch)||c.monthGeneral);
 const vuoto=(b,m)=>b!==mg&&V.includes(b)&&stag(b)!==stag(mb)&&(m||BR[(BR.indexOf(b)+6)%12]!==hb);
 const camp=(x,y)=>{const vx=vuoto(x.b),vy=vuoto(y.b);if(vx&&!vy)return y.b;if(vy&&!vx)return x.b;const a=el(x.b),b=el(y.b);return a===b?x.b:C[a]===b?x.b:C[b]===a?y.b:G[a]===b?y.b:x.b;};
 const cg=camp(L[0],L[1]),ch=camp(L[2],L[3]),a=el(cg),b=el(ch);let r=a===b?'pari':C[a]===b||G[b]===a?'segue':'non';
 // flusso (AUDUSD 14/12/2026): il campione della casa genera un giocatore ospite non vuoto -> il Qi finisce nell'ospite
 if([L[0],L[1]].some(x=>!vuoto(x.b)&&G[b]===el(x.b)))r='segue';
 const w=r==='segue'?cg:r==='non'?ch:null;const att=i=>w&&C[el(M[i])]===el(w)&&!vuoto(M[i],1);
 const any=[0,1,2].filter(att);const gira=x=>x==='segue'?'non':'segue';
 return{gm:mg?py(mg):null,g:c.dayStem+py(c.dayBranch),hb:py(hb),mb:py(mb),L:L.map(x=>py(x.b)+(vuoto(x.b)?'(V)':'')),M:M.map(m=>py(m)+(vuoto(m,1)?'(V)':'')),cg:py(cg),ch:py(ch),r,any,r3:any.includes(2)?gira(r):r,r23:any.some(i=>i>0)?gira(r):r,rq:any.length?gira(r):r};}
module.exports={leggi};
if(require.main===module){
 const conta=(T,n,f)=>{const a=T.filter(t=>t.r!=='pari'&&(!f||f(t)));const q=k=>{const ok=a.filter(t=>t[k]===t.vero).length;return `${k} ${ok}/${a.length} ${(100*ok/a.length).toFixed(0)}%`};console.log(n.padEnd(34),a.length?['r','r3','r23','rq'].map(q).join(' | '):'-');};
 if(process.argv[2]==='anni'){const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
  const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)};const T=[];
  for(const x of D){const t=/UP|LONG/i.test(x.trend||x.ema||'')?'LONG':'SHORT',op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;let z;try{z=leggi(x.date,f3(op))}catch(e){continue}if(!z)continue;T.push({...z,d:x.date,m:Math.abs(x.move),vero:x.real===t?'segue':'non'});}
  for(const [n,f] of [['prima 2024',t=>t.d<'2024'],['dal 2024',t=>t.d>='2024']]){console.log(n,'segue il trend',(100*T.filter(t=>f(t)&&t.vero==='segue').length/T.filter(f).length).toFixed(1)+'%');conta(T,'tutte',f);conta(T,'da 25 pip',t=>f(t)&&t.m>=25);
   for(const i of [0,1,2])conta(T,`messaggio ${i+1} controlla`,t=>f(t)&&t.any.includes(i));conta(T,'nessun messaggio controlla',t=>f(t)&&!t.any.length);}
 }else{const R=JSON.parse(fs.readFileSync('/home/claude/storico-trading/registro_live.json')),h=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));const min=+(process.argv[3]||25),da=process.argv[4]||'2026-11-23',a=process.argv[5]||'2026-12-15',T=[];
  for(const d of Object.keys(R).filter(d=>d>=da&&d<a))for(const x of R[d]){const b=h[x.cross].filter(t=>t.t.slice(0,10)==d&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b[b.length-1].c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<min)continue;const z=leggi(d,x.seed),vero=(mv>0)==(x.trend==='LONG')?'segue':'non';T.push({...z,vero});
   console.log(d,x.cross,z.g,z.mb,z.hb,'|',z.L.slice(0,2).join(' '),'|',z.L.slice(2).join(' '),'| msg',z.M.join(' '),'| camp',z.cg,z.ch,'| letture',z.r,z.r===vero?'OK':z.r==='pari'?'--':'NO','| coi msg',z.any.map(i=>i+1).join('')||'-',z.rq,z.r==='pari'?'--':z.rq===vero?'OK':'NO','| VERO',vero,mv.toFixed(0));}
  conta(T,'tutte');conta(T,'con messaggio che controlla',t=>t.any.length);}
}
