// S98 (Edu 04/12/2026): "vedere altre carte in cui c'e' l'uscita dei dati americani per vedere che impatto ha l'ora".
// Giorni del dato USA sul lavoro (primo venerdi' del mese), ora cinese che contiene l'uscita (12:30 GMT con l'ora legale USA, 13:30 senza).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const PEL={1:'W',2:'E',3:'L',4:'L',6:'M',7:'M',8:'E',9:'F'}, GEN={W:'L',L:'F',F:'E',E:'M',M:'W'}, CTL={W:'F',F:'M',M:'L',L:'E',E:'W'};
const BEL={'子':'W','丑':'E','寅':'L','卯':'L','辰':'E','巳':'F','午':'F','未':'E','申':'M','酉':'M','戌':'E','亥':'W'};
const PBm={'子':1,'丑':8,'寅':8,'卯':3,'辰':4,'巳':4,'午':9,'未':2,'申':2,'酉':7,'戌':6,'亥':6}, HOME={1:'Grass',2:'Rice',3:'Aggressor',4:'Assistant',6:'Heart',7:'Pillar',8:'Official',9:'Hero'};
const tempo=(pe,me)=>pe===me?4:GEN[me]===pe?3:GEN[pe]===me?2:CTL[pe]===me?1:0;
const dst=d=>{const y=+d.slice(0,4); const s=new Date(Date.UTC(y,2,1)); s.setUTCDate(1+((7-s.getUTCDay())%7)+7); const e=new Date(Date.UTC(y,10,1)); e.setUTCDate(1+((7-e.getUTCDay())%7)); const t=new Date(d+'T12:00:00Z'); return t>=s&&t<e;};
const SOLO=process.env.SOLO||'nfp', MIN=+(process.env.MIN||10);
const R={}, add=(k,ok,p)=>{const r=R[k]||(R[k]={n:0,ok:0,pip:0}); r.n++; if(ok) r.ok++; r.pip+=p;}, righe=[];
for(const x of D){ if(!x.cross.includes('USD')) continue; const dt=new Date(x.date+'T12:00:00Z');
  if(SOLO==='nfp' && !(dt.getUTCDay()===5 && dt.getUTCDate()<=7)) continue;
  const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
  for(const ramo of (process.env.ORE==='tutte'?'丑寅卯辰巳午未申酉'.split(''):[dst(x.date)?'午':'未'])){ const hs=QO.oreGMT(ramo); if(hs.some(h=>!B[h])) continue;
  const pip=x.cross.includes('JPY')?0.01:0.0001; const sg=x.trend==='LONG'?1:-1, mv=Math.round((B[hs[hs.length-1]].c-B[hs[0]].o)/pip)*sg;
  if(Math.abs(mv)<MIN) continue; const p=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const O=QO.ore(c,null), o=O[BR.indexOf(ramo)]; if(!o) continue;
  let zf=null,ty=null; for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].zhiFu) zf=q; if(zf) for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].star===HOME[zf]) ty=q;
  const pw=q=>{const t=tempo(PEL[q],BEL[c.mese[1]]); return PBm[c.mese[1]]===q?Math.max(t,3):t;};
  add('tutte le ore del dato', mv>0, mv);
  const vs=(k,s)=>{ if(s===null) return; add(k, s===(mv>0), s?mv:-mv); };
  const oc=(Q.oreCarta(c,x.trend)||[]).find(h=>h.pilastro===o.pilastro); vs('ora segnata dal software (ingressi EA)', oc?oc.segue:null);
  if(o.autoZF&&zf){ const pz=pw(zf), pt=ty&&ty!==zf?pw(ty):null; const s=(pt!==null&&pz!==pt)?pz>pt:pz>=3; vs('autoclash dello ZF ('+o.autoZFlato+')',s); vs('autoclash dello ZF (tutti)',s); }
  if(o.completoZF) vs('compatta nello ZF',true); if(o.autoTYcomb) vs('autoclash contro il TY, stelo combinato di fronte',true); if(o.completoTY&&o.autoTYcomb) vs('compatta nel TY CON autoclash combinato',true); if(o.completoTY&&!o.autoTYcomb) vs('compatta nel TY SENZA autoclash combinato',false); if(o.completoTY){ const zt=CTL[PEL[zf]]===PEL[ty], tt=pw(ty)>=3; vs('compatta nel TY',false); vs('compatta nel TY | ZF controlla TY '+(zt?'si':'no')+' | TY '+(tt?'timely':'untimely'),false); const d=c.palaces[ty], cie=[d.tiH,d.ti2H].indexOf(o.pilastro[0])>=0; vs('compatta nel TY | stelo nel '+(cie?'CIELO':'terra')+' del TY',false);}
  righe.push(x.date+' '+x.cross+' trend '+x.trend+' ora '+o.pilastro+' '+(mv>0?'con':'contro')+' '+Math.abs(mv)+' | '+Object.keys(o).filter(k=>o[k]===true).join(','));
}}
for(const k in R){const r=R[k]; console.log(k.padEnd(42), r.n+' ore, giuste '+(100*r.ok/r.n).toFixed(0)+'%, pip '+r.pip);}
if(process.env.RIGHE) console.log(righe.join('\n'));
