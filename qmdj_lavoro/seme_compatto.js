// S94 (Edu 03/12/2026): "il seme che calcoliamo coincide con un'ora di quel giorno. Potrebbe avere un peso [...] in EURJPY 14/10/2026 il seme
// e' Bing Shen e in Kun c'e' proprio Bing con Shen. Questo spiegherebbe perche' segue il trend anche quando lo ZF genera il TY".
// Pilastro della carta (l'ora del seme) compatto: stelo nel cielo o nella terra di un palazzo, ramo fra i rami di quel palazzo.
// Conta, sopra 10 pip: compatto nello ZF / nel TY / in tutti e due / in nessuno, e con lo ZF che genera il TY.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const PB={1:'子',8:'丑寅',3:'卯',4:'辰巳',9:'午',2:'未申',7:'酉',6:'戌亥'}, PEL={1:'W',8:'E',3:'L',4:'L',9:'F',2:'E',7:'M',6:'M'}, GEN={W:'L',L:'F',F:'E',E:'M',M:'W'};
const HOME={1:'Grass',2:'Rice',3:'Aggressor',4:'Assistant',6:'Heart',7:'Pillar',8:'Official',9:'Hero'};
const comp=(c,p)=>{const d=c.palaces[p],st=c.pilastro[0],br=c.pilastro[1];return [d.tiH,d.ti2H,d.diH,d.di2H].includes(st)&&(PB[p]||'').includes(br);};
const R={}, add=(k,seg,pip,per)=>{const r=(R[k]=R[k]||{prima:{n:0,s:0,p:0},dopo:{n:0,s:0,p:0}})[per]; r.n++; if(seg) r.s++; r.p+=seg?pip:-pip;}, ESEMPI={};
for(const x of D){const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
 const pip=x.cross.includes('JPY')?0.01:0.0001, mv=(B[21].c-B[0].o)/pip; if(Math.abs(mv)<10) continue; const p=x.date.split('-').map(Number);
 let c; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);}catch(e){continue} if(!c) continue;
 let zf=null,ty=null; for(let z=1;z<=9;z++) if(z!==5&&c.palaces[z].zhiFu) zf=z; if(!zf) continue; for(let z=1;z<=9;z++) if(z!==5&&c.palaces[z].star===HOME[zf]) ty=z; if(!ty||ty===zf) continue;
 const seg=(x.trend==='LONG')===(mv>0), per=x.date<'2024'?'prima':'dopo', a=Math.abs(Math.round(mv));
 const cz=comp(c,zf), ct=comp(c,ty), k=cz&&ct?'tutti e due':cz?'nello ZF':ct?'nel TY':'in nessuno';
 const rel=GEN[PEL[zf]]===PEL[ty]?'ZF genera TY':GEN[PEL[ty]]===PEL[zf]?'TY genera ZF':PEL[zf]===PEL[ty]?'stesso elemento':'controllo';
 add('compatto '+k,seg,a,per); add('compatto '+k+' | '+rel,seg,a,per);
 if(cz&&rel==='ZF genera TY'){(ESEMPI[seg?'segue':'non']=ESEMPI[seg?'segue':'non']||[]).push(x.date+' '+x.cross+' '+c.pilastro+' '+a);} }
const f=r=>r.n+' carte, segue '+(r.n?(100*r.s/r.n).toFixed(1):'-')+'%, pip '+r.p;
for(const k of Object.keys(R).sort()) console.log(k.padEnd(44),'prima 2024:',f(R[k].prima),' · dal 2024:',f(R[k].dopo));
for(const k in ESEMPI) console.log(k,ESEMPI[k].slice(-8).join(' ; '));
