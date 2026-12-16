// Metodo DLR in prova, stato al 15/12/2026. Ospite = trend, casa = chi resiste.
// Salta: squadre identiche, Fu Yin (Edu 15/12: "Salta"), Fan Yin (Edu 15/12: "Le carte total clash le saltiamo"). Poi Brother-Wealth nella stessa squadra (Edu), campioni e flusso, messaggi 2-3 che controllano il campione.
const {leggi}=require('./messaggio_controlla_campione.js'),fs=require('fs');
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' '),E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},S={甲:'L',乙:'L',丙:'F',丁:'F',戊:'T',己:'T',庚:'M',辛:'M',壬:'A',癸:'A'};
const n=x=>x.replace('(V)','');
function metodo(d,seed){const z=leggi(d,seed);if(!z)return null;const g=z.g.slice(1),sc=(P.indexOf(n(z.L[2]))-P.indexOf(g)+12)%12;z.fan=sc===6;z.fu=sc===0;z.id=z.L[0]===z.L[2]&&z.L[1]===z.L[3];
 // un Brother vuoto non controlla (estensione di Claude)
 const bw=i=>{const b=S[z.g[0]],l=[z.L[i],z.L[i+1]];return l.some(x=>E[n(x)]===b&&!x.includes('(V)'))&&l.some(x=>E[n(x)]===C[b])};z.bo=bw(0);z.bc=bw(2);
 // Edu (EURJPY 14/12, detto il 16/12: "i tre messaggi sanciscono la vittoria di Si, 1o messaggio"): Hai genera Yin e Yin genera Si. Se i messaggi sono una catena 3o->2o->1o che finisce sul
 // campione, il messaggio che lo controllerebbe lo nutre e non lo abbatte. CATENA=0 la spegne.
 // CATENA=3 (come la carta, ACCESA): solo se la squadra avversaria e' in ritirata ("DB torna indietro da Wei a Chen"). NZDUSD 04/11 ha lo stesso ospite e gli stessi messaggi ma la casa non
 // va indietro (Mao, Zi) e vince la casa. CATENA=1: senza guardare la ritirata (Claude, spenta).
 const R5=['Chou','Chen','Wei','Xu'],A5={Zi:'Hai',Mao:'Yin',Wu:'Si',You:'Shen'},ind=(a,b)=>{a=n(a);b=n(b);return A5[a]===b||(R5.includes(a)&&R5.includes(b)&&(R5.indexOf(b)-R5.indexOf(a)+4)%4===3)},indietro=w=>w===z.cg?ind(z.L[2],z.L[3]):ind(z.L[0],z.L[1]);
 const g5={L:'F',F:'T',T:'M',M:'A',A:'L'},m5=z.M.map(x=>E[n(x)]),/* MSGPIENI=1 (ipotesi di Claude su USDCAD 22/10, SPENTA, chiesta a Edu): la catena dei messaggi non vale se uno dei tre e' vuoto */pieni=process.env.MSGPIENI!=='1'||!z.M.some(x=>x.includes('(V)')),cat=w=>process.env.CATENA!=='0'&&pieni&&((process.env.CATENA||'3')!=='3'||indietro(w))&&g5[m5[2]]===m5[1]&&g5[m5[1]]===m5[0]&&(process.env.CATENA==='2'?m5[0]===E[w]||g5[m5[0]]===E[w]:m5[0]===E[w]);
 z.senzaBW=z.fan||z.fu||z.id?'salta':z.r23;// ordine: B-W sceglie chi vince, poi un messaggio 2 o 3 non vuoto che controlla il campione del vincitore lo abbatte (estensione di Claude)
 z.base=z.bo&&!z.bc?'non':z.bc&&!z.bo?'segue':z.r;const w=z.base==='segue'?z.cg:z.base==='non'?z.ch:null;z.abb=!!w&&[1,2].some(i=>!z.M[i].includes('(V)')&&C[E[n(z.M[i])]]===E[w]&&!cat(w));// MSGDOPO=1: i messaggi abbattono anche chi vince per Brother-Wealth (estensione di Claude, SPENTA: misura peggio)
 z.esito=z.fan||z.fu||z.id?'salta':z.abb&&(z.bo===z.bc||process.env.MSGDOPO)?(z.base==='segue'?'non':'segue'):z.base;
 // Edu (NZDUSD 09/11, "DS: da Chen a Chou si va indietro"): l'ospite in ritirata (1a->2a stesso elemento, un passo indietro) non vince.
 // Salvo quando un messaggio ha abbattuto il campione della casa (EURJPY 09/12; condizione di Claude). RITIRATADLR=0 la spegne.
 const TE=['Chou','Chen','Wei','Xu'],AV={Hai:'Zi',Yin:'Mao',Si:'Wu',Shen:'You'},passo=(a,b)=>{a=n(a);b=n(b);if(AV[a]===b)return 1;if(AV[b]===a)return -1;const i=TE.indexOf(a),j=TE.indexOf(b);if(i<0||j<0||i===j)return 0;const d=(j-i+4)%4;return d===1?1:d===3?-1:0};
 z.rit=passo(z.L[0],z.L[1])<0&&passo(z.L[2],z.L[3])>=0;if(z.rit&&z.esito!=='salta'&&!(z.base==='non'&&z.abb)&&process.env.RITIRATADLR!=='0')z.esito='non';
 // Edu (USDCAD 10/11): l'ora del seme che clasha e controlla il campione vincente lo toglie di mezzo (dove il verdetto non viene gia' da un messaggio). ORASEME=0 la spegne
 const cw=z.esito==='segue'?z.cg:z.esito==='non'?z.ch:null;z.ora=!!cw&&!(z.abb&&z.esito!==z.base)&&(z.esito==='segue'?z.L.slice(0,2):z.L.slice(2)).includes(cw)&&(P.indexOf(cw)-P.indexOf(z.hb)+12)%12===6&&C[E[z.hb]]===E[cw];if(z.ora&&process.env.ORASEME!=='0')z.esito=z.esito==='segue'?'non':'segue';
 // Edu (GBPUSD 03/12, detto il 16/12: "il DB bloccato dalla combinazione, il DS invece funziona"): ospite con Brothers-Wealth, ma la casa e' legata
 // (3a e 4a in combinazione a sei) e l'ospite no -> la casa non agisce, vince l'ospite. CASALEGATA=0 la spegne. Il ponte di mese e giorno non e' cablato (dlr_lavoro/ponte_mese_giorno.js).
 const SEI=['Zi Chou','Yin Hai','Mao Xu','Chen You','Si Shen','Wu Wei'].map(x=>x.split(' ')),leg=i=>{const a=n(z.L[i]),b=n(z.L[i+1]);return a!==b&&SEI.some(p=>p.includes(a)&&p.includes(b))};
 if(z.esito!=='salta'&&z.bo&&!z.bc&&leg(2)&&!leg(0)&&process.env.CASALEGATA!=='0')z.esito='segue';
 // Edu (NZDUSD 28/10, detto il 16/12: "il trigono di acqua del DS genera quelli di legno del DB", confermato dai tre messaggi): se tutte e due le squadre
 // sono un trigono (due rami, uno e' il cardinale), uno genera l'altro e i tre messaggi sono il trigono di chi riceve, vince chi riceve, prima di Brothers-Wealth.
 // Edu (USDCHF 26/11, 16/12: "e' uguale, il trigono di acqua del DB controlla quello di fuoco del DS"): vale anche chi controlla, coi messaggi nel suo trigono.
 // TRIGONI=2 (come le carte, ACCESA); TRIGONI=1: ogni trigono contro trigono, anche controllo e senza messaggi (estensione di Claude, spenta); 0 spegne.
 const TR=[['Hai','Mao','Wei','L'],['Yin','Wu','Xu','F'],['Si','You','Chou','M'],['Shen','Zi','Chen','A']],tri=i=>{const a=n(z.L[i]),b=n(z.L[i+1]);return a===b?null:TR.find(t=>t.slice(0,3).includes(a)&&t.slice(0,3).includes(b)&&(t[1]===a||t[1]===b))};
 const to=tri(0),tc=tri(2),ms=TR.find(t=>z.M.every(m=>t.slice(0,3).includes(n(m)))&&new Set(z.M.map(n)).size===3);z.to=to&&to[3];z.tc=tc&&tc[3];z.tm=ms&&ms[3];
 const GG={L:'F',F:'T',T:'M',M:'A',A:'L'};z.tv=to&&tc&&to!==tc?(C[to[3]]===tc[3]||GG[tc[3]]===to[3]?'segue':'non'):null;
 const TG=process.env.TRIGONI||'2';if(z.esito!=='salta'&&z.tv&&TG!=='0'&&(TG==='1'||(ms&&ms===(z.tv==='segue'?to:tc))))z.esito=z.tv;
 // Edu (USDCAD 26/11, 16/12: "La lettura di Claude e' giusta"): il generale del mese non si fa controllare dal compagno, e' lui il campione; il compagno genera un
 // ramo dell'altra squadra che genera il generale, e il Qi torna nella squadra del generale. GENCAMP=2 (come la carta, ACCESA): solo col flusso che torna; 1: anche senza (Claude, spenta); 0 spegne.
 {const g4={L:'F',F:'T',T:'M',M:'A',A:'L'},A4=z.L.map(n),GC=process.env.GENCAMP||'2';z.gc=null;for(const i of [0,2]){const j=A4.slice(i,i+2),alt=A4.slice(2-i,4-i);if(!j.includes(z.gm)||alt.includes(z.gm))continue;const c=j.find(b=>b!==z.gm);if(!c||C[E[c]]!==E[z.gm])continue;
  const fl=alt.some(b=>g4[E[c]]===E[b]&&g4[E[b]]===E[z.gm]);const av=i?z.cg:z.ch,e=E[z.gm],v=E[av];const vince=fl||C[e]===v||g4[v]===e;if((GC==='2'&&fl)||(GC==='1'&&vince))z.gc=i?'non':'segue';}
 if(GC!=='0'&&z.gc&&z.esito!=='salta')z.esito=z.gc;}
 // Edu (EURJPY 15/12, detto il 16/12: "Wei e' generato da Si che e' generato da Mao, quindi i Tre Messaggi risolvono il problema"): quando c'e' una combinazione nascosta fra steli (chi
 // trama e chi controlla) e i messaggi sono una catena 3o->2o->1o, vince la squadra che ha il 1o messaggio fra le sue letture. SANCITO=2 (come le carte 14/12 e 15/12, ACCESA): solo con la
 // combinazione fra steli; 1: ogni catena (estensione di Claude, spenta); 0 spegne.
 {const SN=process.env.SANCITO||'2',b1=n(z.M[0]),o1=z.L.slice(0,2).map(n).includes(b1),c1=z.L.slice(2).map(n).includes(b1);z.san=pieni&&g5[m5[2]]===m5[1]&&g5[m5[1]]===m5[0]&&o1!==c1?(o1?'segue':'non'):null;
  if(z.san&&z.esito!=='salta'&&SN!=='0'){const k=Object.keys(require('./combinazione_incrociata.js').incroci(z).ctrl).length;if(SN==='1'||k)z.esito=z.san;}}
 // Edu (USDJPY 04/12, giorno del dato USA, detto il 16/12: "I tre messaggi hanno un trigono direzionale del metallo antiorario (torna indietro), il trade non poteva seguire"): i tre
 // messaggi sono i tre rami di una direzione (Shen-You-Xu) presi all'indietro (Xu, You, Shen) -> non segue. MSGDIR=1 (come la carta, ACCESA): solo il Metallo; 2: ogni direzione
 // all'indietro (estensione di Claude); 3: come 2 e in piu' in avanti = segue (estensione di Claude); 0 spegne.
 {const MD=process.env.MSGDIR||'1',DR=[['Yin','Mao','Chen','L'],['Si','Wu','Wei','F'],['Shen','You','Xu','M'],['Hai','Zi','Chou','A']],mm=z.M.map(n),dr=DR.find(t=>mm.every(x=>t.slice(0,3).includes(x))&&new Set(mm).size===3);
  z.md=null;if(dr){const i=mm.map(x=>dr.indexOf(x));z.md=(i[0]===2&&i[1]===1&&i[2]===0?'indietro':i[0]===0&&i[1]===1&&i[2]===2?'avanti':'misto')+' '+dr[3];}
  if(z.md&&z.esito!=='salta'&&MD!=='0'){if(z.md==='indietro M'||(MD!=='1'&&z.md.startsWith('indietro')))z.esito='non';else if(MD==='3'&&z.md.startsWith('avanti'))z.esito='segue';}}
 // Edu (USDCAD 22/10, detto il 16/12: "Ha seguito il trend perche' DB e' impegnato in una combinazione fra Yin e Hai"): casa legata (3a e 4a in combinazione a sei), ospite no ->
 // la casa non agisce e il cross segue, ANCHE senza Brothers-Wealth nell'ospite e anche contro catena dei messaggi, sancito e ritirata. CASALEGATA=2 l'accende (in prova, vedi registro).
 z.cl=leg(2)&&!leg(0);if(z.cl&&z.esito!=='salta'&&process.env.CASALEGATA==='2')z.esito='segue';
 return z;}
module.exports={metodo};
if(require.main===module){const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
 const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},ok=x=>/^(LONG|SHORT)$/.test(x)?x:null,V=[],A=[];
 for(const d in R){if(d>='2026-12-15')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const z=metodo(d,x.seed);V.push({...z,d,cr:x.cross,sd:x.seed,t:x.trend,m:Math.abs(mv),lio:ok(x.signal),r:mv>0?'LONG':'SHORT',vero:(mv>0)===(x.trend==='LONG')?'segue':'non'});}}
 for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(z)A.push({...z,d:x.date,t:x.trend,m:Math.abs(x.move),lio:ok(x.liDir),r:x.real,vero:x.real===x.trend?'segue':'non'});}
 const dir=t=>t.esito==='segue'?t.t:t.t==='LONG'?'SHORT':'LONG',parla=t=>t.esito==='segue'||t.esito==='non',pc=(a,f)=>a.length?(100*a.filter(f).length/a.length).toFixed(0)+'% su '+a.length:'-';
 for(const [nm,T] of [['VIVO',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(parla);console.log(nm.padEnd(11),'metodo',pc(a,t=>t.esito===t.vero),'| senza B-W',pc(T.filter(t=>/segue|non/.test(t.senzaBW)),t=>t.senzaBW===t.vero),'| solo Fan Yin, vecchio metodo',pc(T.filter(t=>t.fan&&t.r23!=='pari'),t=>t.r23===t.vero),'| Lio confermato',pc(a.filter(t=>t.lio===dir(t)),t=>t.lio===t.r),'| Lio contraddetto',pc(a.filter(t=>t.lio&&t.lio!==dir(t)),t=>t.lio===t.r),'| Lio Fan Yin',pc(T.filter(t=>t.lio&&t.fan),t=>t.lio===t.r));}
 console.log('NON TORNANO, dal vivo, da 25 pip');for(const t of V.filter(t=>parla(t)&&t.esito!==t.vero&&t.m>=25))console.log(t.d,t.cr,t.sd,t.t,t.g,t.mb,t.hb,'|',t.L.slice(0,2).join(' '),'|',t.L.slice(2).join(' '),'| msg',t.M.join(' '),'| camp',t.cg,t.ch,'| dice',t.esito,t.bo?'BW ospite':t.bc?'BW casa':'',t.any.filter(i=>i).length?'msg'+t.any.map(i=>i+1):'',t.fu?'FU YIN':'','| vero',t.vero,t.m.toFixed(0));}
