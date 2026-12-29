// DLR NUOVO (S116, 29/12/2026) — il metodo Da Liu Ren "ospite = trend, casa = chi resiste" dettato da Edu il 15-16/12/2026
// (ospite = stelo del giorno, letture 1 e 2; casa = ramo del giorno, letture 3 e 4; campioni, flusso, Brothers-Wealth, tre messaggi,
// trigoni, generale del mese, combinazione incrociata, ritirata, ora del seme). EDU 29/12/2026: "sostituisci dentro Lio il vecchio DLR
// con il nuovo anche se al momento questo e' ancora incompleto". Questo file e' la copia per il software del codice di ricerca
// storico-trading/dlr_lavoro (messaggio_controlla_campione.js + metodo_s105.js + combinazione_incrociata.js), GENERATA da
// dlr_lavoro/genera_dlr_nuovo.py: le regole si cambiano la' e poi si rigenera. Salta (nessun verso): Fu Yin, Fan Yin, squadre identiche.
// Uso: DLRNuovo.metodoCarta(carta di daliuren.js, ramo dell'ora del seme) -> z, con z.esito = 'segue' | 'non' | 'salta' | 'pari';
//      DLRNuovo.dir(z, trend) -> 'LONG' | 'SHORT' | null;  DLRNuovo.metodo(data, seme) per le misure.
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(root);
  else root.DLRNuovo = factory(root);
}(typeof self !== 'undefined' ? self : this, function (root) {
  var ENV = (typeof process !== 'undefined' && process.env) ? process.env : {};
  var DLRAPI = function () { return (root && root.XKDGDaLiuRen) || (typeof window !== 'undefined' && window.XKDGDaLiuRen) || (typeof global !== 'undefined' && global.XKDGDaLiuRen) || require('./daliuren.js'); };
  var BR = '子丑寅卯辰巳午未申酉戌亥';
  var LETTURE = (function () {
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' '),py=c=>P[BR.indexOf(c)];
const E='A T L L T F F T M M T A'.split(' '),el=c=>E[BR.indexOf(c)];const G={L:'F',F:'T',T:'M',M:'A',A:'L'},C={L:'T',T:'A',A:'F',F:'M',M:'L'};
const stag=b=>Math.floor(((BR.indexOf(b)+1)%12)/3); // Hai Zi Chou=0, Yin Mao Chen=1...
function leggi(date,seed){const p=date.split('-').map(Number),hb=BR[(seed-1)%12];return leggiCarta(DLRAPI().buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb),hb);}
function leggiCarta(c,hb){if(!c||!c.fourLessons)return null;
 const L=c.fourLessons.map(l=>({b:l.top.branch,v:l.top.isVoid}));const M=Object.values(c.transmission.three);const mb=c.monthBranch;
 const gz='甲乙丙丁戊己庚辛壬癸'.indexOf(c.dayStem),s0=((BR.indexOf(c.dayBranch)-gz)%12+12)%12,V=[BR[(s0+10)%12],BR[(s0+11)%12]];
 // Edu (USDCAD 31/03/2021; ripetuto il 16/12/2026 su NZDUSD 28/10): il generale del mese e' sempre timely e forte, quindi mai vuoto. GENMESE=0 spegne.
 const mg=ENV.GENMESE==='0'?null:((c.monthGeneral&&c.monthGeneral.branch)||c.monthGeneral);
 const vuoto=(b,m)=>b!==mg&&V.includes(b)&&stag(b)!==stag(mb)&&(m||BR[(BR.indexOf(b)+6)%12]!==hb);
 const camp=(x,y)=>{const vx=vuoto(x.b),vy=vuoto(y.b);if(vx&&!vy)return y.b;if(vy&&!vx)return x.b;const a=el(x.b),b=el(y.b);return a===b?x.b:C[a]===b?x.b:C[b]===a?y.b:G[a]===b?y.b:x.b;};
 const cg=camp(L[0],L[1]),ch=camp(L[2],L[3]),a=el(cg),b=el(ch);let r=a===b?'pari':C[a]===b||G[b]===a?'segue':'non';
 // flusso (AUDUSD 14/12/2026): il campione della casa genera un giocatore ospite non vuoto -> il Qi finisce nell'ospite
 if([L[0],L[1]].some(x=>!vuoto(x.b)&&G[b]===el(x.b)))r='segue';
 const w=r==='segue'?cg:r==='non'?ch:null;const att=i=>w&&C[el(M[i])]===el(w)&&!vuoto(M[i],1);
 const any=[0,1,2].filter(att);const gira=x=>x==='segue'?'non':'segue';
 return{gm:mg?py(mg):null,g:c.dayStem+py(c.dayBranch),hb:py(hb),mb:py(mb),L:L.map(x=>py(x.b)+(vuoto(x.b)?'(V)':'')),M:M.map(m=>py(m)+(vuoto(m,1)?'(V)':'')),cg:py(cg),ch:py(ch),r,any,r3:any.includes(2)?gira(r):r,r23:any.some(i=>i>0)?gira(r):r,rq:any.length?gira(r):r};}
return { leggi: leggi, leggiCarta: leggiCarta };
  })();
  var incroci = (function () { const n=x=>x.replace('(V)','');
const PY={甲:'Jia',乙:'Yi',丙:'Bing',丁:'Ding',戊:'Wu_',己:'Ji',庚:'Geng',辛:'Xin',壬:'Ren',癸:'Gui'},H5={Jia:'Ji',Yi:'Geng',Bing:'Xin',Ding:'Ren',Wu_:'Gui'};for(const k of Object.keys(H5))H5[H5[k]]=k;
const QI={Zi:['Gui'],Chou:['Ji'],Yin:['Jia'],Mao:['Yi'],Chen:['Wu_'],Si:['Bing'],Wu:['Ding'],Wei:['Ji'],Shen:['Geng'],You:['Xin'],Xu:['Wu_'],Hai:['Ren']},SEDE={Yin:['Jia'],Chen:['Yi'],Si:['Bing','Wu_'],Wei:['Ding','Ji'],Shen:['Geng'],Xu:['Xin'],Hai:['Ren'],Chou:['Gui'],Zi:[],Mao:[],Wu:[],You:[]};
const SEI={Zi:'Chou',Yin:'Hai',Mao:'Xu',Chen:'You',Si:'Shen',Wu:'Wei'};for(const k of Object.keys(SEI))SEI[SEI[k]]=k;
function incroci(z){const L=z.L.map(n),ds=PY[z.g[0]],db=z.g.slice(1),di=[null,L[0],db,L[2]],op=[2,3,0,1],o={qi:[],sede:[],sei:[]};
 for(let i=0;i<4;i++){const t=L[op[i]];for(const [k,T] of [['qi',QI],['sede',SEDE]]){const a=i===0?[ds]:T[di[i]],b=T[t];if(a.some(x=>b.includes(H5[x])))o[k].push(i+1)}if(i>0&&SEI[di[i]]===t)o.sei.push(i+1)}// Edu (EURJPY 15/12/2026): "Chou contenuto dentro Gui combina con You su L3" -> lo stelo del giorno conta anche col ramo della sua sede, e la combinazione fra rami comprende il mezzo
 // trigono col cardinale (Chou-You). 'tutto' = steli delle sedi, combinazione a sei, mezzo trigono col cardinale (estensione alle altre posizioni di Claude).
 const casaDi={Jia:'Yin',Yi:'Chen',Bing:'Si',Ding:'Wei',Wu_:'Si',Ji:'Wei',Geng:'Shen',Xin:'Xu',Ren:'Hai',Gui:'Chou'},TR=[['Hai','Mao','Wei'],['Yin','Wu','Xu'],['Si','You','Chou'],['Shen','Zi','Chen']];
 o.tutto=[];o.come={};for(let i=0;i<4;i++){const t=L[op[i]],b=i===0?casaDi[ds]:di[i],m=b!==t&&TR.some(g=>g.includes(b)&&g.includes(t))/* Edu USDCAD 03/11: "Xu contenuto dentro Xin combina con Yin in L3": anche senza il cardinale */,k=[];if(o.sede.includes(i+1))k.push('steli');if(SEI[b]===t)k.push('sei');if(m)k.push('trigono');if(k.length){o.tutto.push(i+1);o.come[i+1]=k.join('+')+' '+b+'-'+t}}
 // Edu (EURJPY 14/12/2026): "Quando si vede la combinazione nascosta bisogna anche vedere chi ha il controllo. Qui ce l'ha Geng" (Shen sotto la 2a tiene in scacco Yi in Chen sopra la 4a).
 // per ogni combinazione fra steli: chi controlla, 'O' ospite o 'C' casa. Di Pan 1a e 2a e' dell'ospite, 3a e 4a della casa.
 const DOM=['Jia','Geng','Bing','Ren','Wu_'];o.ctrl={};for(const i of o.sede){const a=i===1?[ds]:SEDE[di[i-1]],b=SEDE[L[op[i-1]]];for(const x of a)if(b.includes(H5[x])){const mio=DOM.includes(x);o.ctrl[i]=(i<3)===mio?'O':'C'}}
 return o}
return incroci;
  })();
  var METODO = (function () {
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' '),E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},S={甲:'L',乙:'L',丙:'F',丁:'F',戊:'T',己:'T',庚:'M',辛:'M',壬:'A',癸:'A'};
const n=x=>x.replace('(V)','');
function metodoZ(z){if(!z)return null;const g=z.g.slice(1),sc=(P.indexOf(n(z.L[2]))-P.indexOf(g)+12)%12;z.fan=sc===6;z.fu=sc===0;z.id=z.L[0]===z.L[2]&&z.L[1]===z.L[3];
 // un Brother vuoto non controlla (estensione di Claude)
 const bw=i=>{const b=S[z.g[0]],l=[z.L[i],z.L[i+1]];return l.some(x=>E[n(x)]===b&&!x.includes('(V)'))&&l.some(x=>E[n(x)]===C[b])};z.bo=bw(0);z.bc=bw(2);
 // Edu (EURJPY 14/12, detto il 16/12: "i tre messaggi sanciscono la vittoria di Si, 1o messaggio"): Hai genera Yin e Yin genera Si. Se i messaggi sono una catena 3o->2o->1o che finisce sul
 // campione, il messaggio che lo controllerebbe lo nutre e non lo abbatte. CATENA=0 la spegne.
 // CATENA=3 (come la carta, ACCESA): solo se la squadra avversaria e' in ritirata ("DB torna indietro da Wei a Chen"). NZDUSD 04/11 ha lo stesso ospite e gli stessi messaggi ma la casa non
 // va indietro (Mao, Zi) e vince la casa. CATENA=1: senza guardare la ritirata (Claude, spenta).
 const R5=['Chou','Chen','Wei','Xu'],A5={Zi:'Hai',Mao:'Yin',Wu:'Si',You:'Shen'},ind=(a,b)=>{a=n(a);b=n(b);return A5[a]===b||(R5.includes(a)&&R5.includes(b)&&(R5.indexOf(b)-R5.indexOf(a)+4)%4===3)},indietro=w=>w===z.cg?ind(z.L[2],z.L[3]):ind(z.L[0],z.L[1]);
 const g5={L:'F',F:'T',T:'M',M:'A',A:'L'},m5=z.M.map(x=>E[n(x)]),/* MSGPIENI=1 (ipotesi di Claude su USDCAD 22/10, SPENTA, chiesta a Edu): la catena dei messaggi non vale se uno dei tre e' vuoto */pieni=ENV.MSGPIENI!=='1'||!z.M.some(x=>x.includes('(V)')),cat=w=>ENV.CATENA!=='0'&&pieni&&((ENV.CATENA||'3')!=='3'||indietro(w))&&g5[m5[2]]===m5[1]&&g5[m5[1]]===m5[0]&&(ENV.CATENA==='2'?m5[0]===E[w]||g5[m5[0]]===E[w]:m5[0]===E[w]);
 z.senzaBW=z.fan||z.fu||z.id?'salta':z.r23;// ordine: B-W sceglie chi vince, poi un messaggio 2 o 3 non vuoto che controlla il campione del vincitore lo abbatte (estensione di Claude)
 z.base=z.bo&&!z.bc?'non':z.bc&&!z.bo?'segue':z.r;const w=z.base==='segue'?z.cg:z.base==='non'?z.ch:null;z.abb=!!w&&[1,2].some(i=>!z.M[i].includes('(V)')&&C[E[n(z.M[i])]]===E[w]&&!cat(w));// MSGDOPO=1: i messaggi abbattono anche chi vince per Brother-Wealth (estensione di Claude, SPENTA: misura peggio)
 z.esito=z.fan||z.fu||z.id?'salta':z.abb&&(z.bo===z.bc||ENV.MSGDOPO)?(z.base==='segue'?'non':'segue'):z.base;
 // Edu (NZDUSD 09/11, "DS: da Chen a Chou si va indietro"): l'ospite in ritirata (1a->2a stesso elemento, un passo indietro) non vince.
 // Salvo quando un messaggio ha abbattuto il campione della casa (EURJPY 09/12; condizione di Claude). RITIRATADLR=0 la spegne.
 const TE=['Chou','Chen','Wei','Xu'],AV={Hai:'Zi',Yin:'Mao',Si:'Wu',Shen:'You'},passo=(a,b)=>{a=n(a);b=n(b);if(AV[a]===b)return 1;if(AV[b]===a)return -1;const i=TE.indexOf(a),j=TE.indexOf(b);if(i<0||j<0||i===j)return 0;const d=(j-i+4)%4;return d===1?1:d===3?-1:0};
 z.rit=passo(z.L[0],z.L[1])<0&&passo(z.L[2],z.L[3])>=0;if(z.rit&&z.esito!=='salta'&&!(z.base==='non'&&z.abb)&&ENV.RITIRATADLR!=='0')z.esito='non';
 // Edu (USDCAD 10/11): l'ora del seme che clasha e controlla il campione vincente lo toglie di mezzo (dove il verdetto non viene gia' da un messaggio). ORASEME=0 la spegne
 const cw=z.esito==='segue'?z.cg:z.esito==='non'?z.ch:null;z.ora=!!cw&&!(z.abb&&z.esito!==z.base)&&(z.esito==='segue'?z.L.slice(0,2):z.L.slice(2)).includes(cw)&&(P.indexOf(cw)-P.indexOf(z.hb)+12)%12===6&&C[E[z.hb]]===E[cw];if(z.ora&&ENV.ORASEME!=='0')z.esito=z.esito==='segue'?'non':'segue';
 // Edu (GBPUSD 03/12, detto il 16/12: "il DB bloccato dalla combinazione, il DS invece funziona"): ospite con Brothers-Wealth, ma la casa e' legata
 // (3a e 4a in combinazione a sei) e l'ospite no -> la casa non agisce, vince l'ospite. CASALEGATA=0 la spegne. Il ponte di mese e giorno non e' cablato (dlr_lavoro/ponte_mese_giorno.js).
 const SEI=['Zi Chou','Yin Hai','Mao Xu','Chen You','Si Shen','Wu Wei'].map(x=>x.split(' ')),leg=i=>{const a=n(z.L[i]),b=n(z.L[i+1]);return a!==b&&SEI.some(p=>p.includes(a)&&p.includes(b))};
 if(z.esito!=='salta'&&z.bo&&!z.bc&&leg(2)&&!leg(0)&&ENV.CASALEGATA!=='0')z.esito='segue';
 // Edu (NZDUSD 28/10, detto il 16/12: "il trigono di acqua del DS genera quelli di legno del DB", confermato dai tre messaggi): se tutte e due le squadre
 // sono un trigono (due rami, uno e' il cardinale), uno genera l'altro e i tre messaggi sono il trigono di chi riceve, vince chi riceve, prima di Brothers-Wealth.
 // Edu (USDCHF 26/11, 16/12: "e' uguale, il trigono di acqua del DB controlla quello di fuoco del DS"): vale anche chi controlla, coi messaggi nel suo trigono.
 // TRIGONI=2 (come le carte, ACCESA); TRIGONI=1: ogni trigono contro trigono, anche controllo e senza messaggi (estensione di Claude, spenta); 0 spegne.
 const TR=[['Hai','Mao','Wei','L'],['Yin','Wu','Xu','F'],['Si','You','Chou','M'],['Shen','Zi','Chen','A']],tri=i=>{const a=n(z.L[i]),b=n(z.L[i+1]);return a===b?null:TR.find(t=>t.slice(0,3).includes(a)&&t.slice(0,3).includes(b)&&(t[1]===a||t[1]===b))};
 const to=tri(0),tc=tri(2),ms=TR.find(t=>z.M.every(m=>t.slice(0,3).includes(n(m)))&&new Set(z.M.map(n)).size===3);z.to=to&&to[3];z.tc=tc&&tc[3];z.tm=ms&&ms[3];
 const GG={L:'F',F:'T',T:'M',M:'A',A:'L'};z.tv=to&&tc&&to!==tc?(C[to[3]]===tc[3]||GG[tc[3]]===to[3]?'segue':'non'):null;
 const TG=ENV.TRIGONI||'2';if(z.esito!=='salta'&&z.tv&&TG!=='0'&&(TG==='1'||(ms&&ms===(z.tv==='segue'?to:tc))))z.esito=z.tv;
 // Edu (USDCAD 26/11, 16/12: "La lettura di Claude e' giusta"): il generale del mese non si fa controllare dal compagno, e' lui il campione; il compagno genera un
 // ramo dell'altra squadra che genera il generale, e il Qi torna nella squadra del generale. GENCAMP=2 (come la carta, ACCESA): solo col flusso che torna; 1: anche senza (Claude, spenta); 0 spegne.
 {const g4={L:'F',F:'T',T:'M',M:'A',A:'L'},A4=z.L.map(n),GC=ENV.GENCAMP||'2';z.gc=null;for(const i of [0,2]){const j=A4.slice(i,i+2),alt=A4.slice(2-i,4-i);if(!j.includes(z.gm)||alt.includes(z.gm))continue;const c=j.find(b=>b!==z.gm);if(!c||C[E[c]]!==E[z.gm])continue;
  const fl=alt.some(b=>g4[E[c]]===E[b]&&g4[E[b]]===E[z.gm]);const av=i?z.cg:z.ch,e=E[z.gm],v=E[av];const vince=fl||C[e]===v||g4[v]===e;if((GC==='2'&&fl)||(GC==='1'&&vince))z.gc=i?'non':'segue';}
 if(GC!=='0'&&z.gc&&z.esito!=='salta')z.esito=z.gc;}
 // Edu (EURJPY 15/12, detto il 16/12: "Wei e' generato da Si che e' generato da Mao, quindi i Tre Messaggi risolvono il problema"): quando c'e' una combinazione nascosta fra steli (chi
 // trama e chi controlla) e i messaggi sono una catena 3o->2o->1o, vince la squadra che ha il 1o messaggio fra le sue letture. SANCITO=2 (come le carte 14/12 e 15/12, ACCESA): solo con la
 // combinazione fra steli; 1: ogni catena (estensione di Claude, spenta); 0 spegne.
 {const SN=ENV.SANCITO||'2',b1=n(z.M[0]),o1=z.L.slice(0,2).map(n).includes(b1),c1=z.L.slice(2).map(n).includes(b1);z.san=pieni&&g5[m5[2]]===m5[1]&&g5[m5[1]]===m5[0]&&o1!==c1?(o1?'segue':'non'):null;
  if(z.san&&z.esito!=='salta'&&SN!=='0'){const k=Object.keys(incroci(z).ctrl).length;if(SN==='1'||k)z.esito=z.san;}}
 // Edu (USDJPY 04/12, giorno del dato USA, detto il 16/12: "I tre messaggi hanno un trigono direzionale del metallo antiorario (torna indietro), il trade non poteva seguire"): i tre
 // messaggi sono i tre rami di una direzione (Shen-You-Xu) presi all'indietro (Xu, You, Shen) -> non segue. MSGDIR=1 (come la carta, ACCESA): solo il Metallo; 2: ogni direzione
 // all'indietro (estensione di Claude); 3: come 2 e in piu' in avanti = segue (estensione di Claude); 0 spegne.
 {const MD=ENV.MSGDIR||'1',DR=[['Yin','Mao','Chen','L'],['Si','Wu','Wei','F'],['Shen','You','Xu','M'],['Hai','Zi','Chou','A']],mm=z.M.map(n),dr=DR.find(t=>mm.every(x=>t.slice(0,3).includes(x))&&new Set(mm).size===3);
  z.md=null;if(dr){const i=mm.map(x=>dr.indexOf(x));z.md=(i[0]===2&&i[1]===1&&i[2]===0?'indietro':i[0]===0&&i[1]===1&&i[2]===2?'avanti':'misto')+' '+dr[3];}
  if(z.md&&z.esito!=='salta'&&MD!=='0'){if(z.md==='indietro M'||(MD!=='1'&&z.md.startsWith('indietro')))z.esito='non';else if(MD==='3'&&z.md.startsWith('avanti'))z.esito='segue';}}
 // Edu (USDCAD 22/10, detto il 16/12: "Ha seguito il trend perche' DB e' impegnato in una combinazione fra Yin e Hai"): casa legata (3a e 4a in combinazione a sei), ospite no ->
 // la casa non agisce e il cross segue, ANCHE senza Brothers-Wealth nell'ospite e anche contro catena dei messaggi, sancito e ritirata. CASALEGATA=2 l'accende (in prova, vedi registro).
 z.cl=leg(2)&&!leg(0);if(z.cl&&z.esito!=='salta'&&ENV.CASALEGATA==='2')z.esito='segue';
 return z;}
return metodoZ;
  })();
  function dir(z, trend) { if (!z || (trend !== 'LONG' && trend !== 'SHORT')) return null; return z.esito === 'segue' ? trend : z.esito === 'non' ? (trend === 'LONG' ? 'SHORT' : 'LONG') : null; }
  return { metodoCarta: function (c, hb) { return METODO(LETTURE.leggiCarta(c, hb)); }, metodo: function (d, seed) { return METODO(LETTURE.leggi(d, seed)); }, leggi: LETTURE.leggi, incroci: incroci, dir: dir };
}));
