// 30/11/2026: lo stelo dell'ora TRASPORTATO dal ramo dell'ora (Edu, USDJPY 30/07/2026, Xin Wei: "Xin trasportato dal ramo Wei su Kun clasha Wu
// e l'intero palazzo cede ancor di piu' a favore del TY"). Clash fra steli = Sei Emblemi (confermato da Edu il 30/11): Wu-Xin, Ji-Ren, Geng-Gui.
// Misura PARTENDO DAI MOVIMENTI: l'ora grande (>= 40 pip e >= 2,2 volte la terza) e' di forma "portatoZF" (campo di qmdj_ore.js) piu' del caso?
// E il verso: rispetto al trend e rispetto al VERDETTO DELLA BILANCIA (la forma si aggiunge a cio' che la carta dice gia').
// Caso = frequenza della forma su tutte le carte nella stessa ora d'orologio dell'ora grande.
// Base: /tmp/dump.json (ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi>; copiare dumpc in dump).
// Uso: NODE_PATH=/home/claude/storico-trading/node_modules node qmdj_lavoro/ora_trasportata.js [elenco]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses;
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const PB={1:'子',8:'丑寅',3:'卯',4:'辰巳',9:'午',2:'未申',7:'酉',6:'戌亥'};
const EL={1:4,2:2,3:0,4:0,6:3,7:3,8:2,9:1}, gen=(a,b)=>(EL[a]+1)%5===EL[b], ctl=(a,b)=>(EL[a]+2)%5===EL[b], HOME={Grass:1,Rice:2,Aggressor:3,Assistant:4,Heart:6,Pillar:7,Official:8,Hero:9};
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const FORME=[['A stelo portato sullo ZF (ramo nel palazzo dello ZF, stelo clasha lo stelo dello ZF)',o=>!!o.portatoZF],['B solo il ramo dell\'ora nel palazzo dello ZF',(o,pc)=>PB[pc].includes(o.ramo)]];
const freq=FORME.map(()=>[[...Array(9)].map(()=>[0,0]),[...Array(9)].map(()=>[0,0])]), G=[], elenco=process.argv[2]==='elenco';
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const pip=x.cross.includes('JPY')?0.01:0.0001, seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  let pc=null,pty=null; for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].deity==='Commander') pc=q; if(!pc) continue; for(let q=1;q<=9;q++) if(q!==5&&HOME[c.palaces[q].star]===pc) pty=q; if(!pty||pty===pc) continue;
  const rel=gen(pty,pc)?'TY genera ZF':gen(pc,pty)?'ZF genera TY':ctl(pc,pty)?'ZF controlla TY':ctl(pty,pc)?'TY controlla ZF':'paralleli';
  const s=x.trend==='LONG'?1:-1, per=x.date<'2024'?0:1, ore=[];
  const OQ=QO.ore(c,null); for(let i=1;i<=9;i++){ const h=2*i-1; if(!B[h]||!B[h+1]){ ore.length=0; break; } ore.push({i:i-1,o:OQ[i],m:(B[h+1].c-B[h].o)/pip*s}); }
  if(ore.length<9) continue;
  FORME.forEach(([,fn],k)=>ore.forEach(e=>{ const g=freq[k][per][e.i]; g[0]++; if(fn(e.o,pc)) g[1]++; }));
  const srt=ore.slice().sort((a,b)=>Math.abs(b.m)-Math.abs(a.m)), top=srt[0]; if(Math.abs(top.m)<40||Math.abs(top.m)<2.2*Math.abs(srt[2].m)) continue;
  let b=null; try{ b=Q.bilancia(c,x.trend); }catch(e){}
  G.push({x,per,rel,top,pc,segue:b?b.segue:null,bil:b?b.long+'-'+b.short:''}); }
const pc1=(a,b)=>b?(100*a/b).toFixed(1)+'%':'-';
console.log('Ore grandi (ZF e TY in palazzi diversi):',G.filter(g=>!g.per).length,'·',G.filter(g=>g.per).length);
const riga=(lab,L)=>{ const out=[]; for(const per of [0,1]){ const M=L.filter(g=>g.per===per), n=M.length, con=M.filter(g=>g.top.m>0).length;
    const V=M.filter(g=>g.segue===true||g.segue===false), ok=V.filter(g=>(g.top.m>0)===g.segue).length;
    const NS=M.filter(g=>g.segue===false), nsOk=NS.filter(g=>g.top.m<0).length, SG=M.filter(g=>g.segue===true), sgOk=SG.filter(g=>g.top.m>0).length;
    out.push(n+' ore: col trend '+pc1(con,n)+'; col verdetto della bilancia '+ok+' su '+V.length+' ('+pc1(ok,V.length)+'); bilancia non segue -> contro '+nsOk+' su '+NS.length+'; bilancia segue -> con '+sgOk+' su '+SG.length); }
  console.log('  '+lab+'\n     prima del 2024: '+out[0]+'\n     dal 2024:       '+out[1]); };
riga('TUTTE le ore grandi (termine di paragone)',G);
FORME.forEach(([nome,fn],k)=>{ console.log('\n'+nome);
  for(const per of [0,1]){ const M=G.filter(g=>g.per===per), hit=M.filter(g=>fn(g.top.o,g.pc)).length; let caso=0; for(const g of M){ const f=freq[k][per][g.top.i]; caso+=f[1]/f[0]; }
    console.log('  '+(per?'dal 2024':'prima del 2024')+': l\'ora grande e\' di questa forma '+hit+' su '+M.length+' ('+pc1(hit,M.length)+'; caso '+pc1(caso,M.length)+')'); }
  const L=G.filter(g=>fn(g.top.o,g.pc)); riga('verso',L);
  for(const r of ['TY genera ZF','ZF genera TY','ZF controlla TY','TY controlla ZF','paralleli']) riga(r,L.filter(g=>g.rel===r));
  if(elenco&&k===0) for(const g of L) console.log('   ',g.x.date,g.x.cross.padEnd(6),g.top.o.pilastro,String(Math.round(Math.abs(g.top.m))).padStart(4),g.top.m>0?'con   ':'contro','trend',g.x.trend.padEnd(5),'bilancia',g.segue===true?'segue    ':g.segue===false?'non segue':'tace     ',g.bil,'|',g.rel); });
