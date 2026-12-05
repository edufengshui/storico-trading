// S98 (Edu 04/12/2026): "uscire dal trade almeno 1 ora prima dei dati e rientrare subito SE si prevede una forte inversione, altrimenti rimane".
// Ora del dato = ora cinese che contiene le 8:30 di New York (Wu 11-13 GMT con l'ora legale USA, Wei 13-15 senza), TUTTI i giorni.
// Uscita 1 ora e mezza prima del dato (apertura della barra 11 o 12 GMT), posizione contraria fino alle 21 GMT.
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
const TR=process.env.TRADE||'lio', USD=process.env.USD!=='0';
const R={}, add=(k,per,p)=>{const r=R[k+'|'+per]||(R[k+'|'+per]={n:0,ok:0,pip:0}); r.n++; if(p>0) r.ok++; r.pip+=p;};
for(const x of D){ if(process.env.NFP){const g=new Date(x.date+"T12:00:00Z"); if(g.getUTCDay()!==5||g.getUTCDate()>7) continue;} if(USD&&!x.cross.includes('USD')) continue; const dir=TR==='lio'?x.liDir:x.trend; if(dir!=='LONG'&&dir!=='SHORT') continue;
  const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
  const ramo=dst(x.date)?'午':'未', hb=ramo==='午'?11:12; if(!B[hb]) continue;
  const pip=x.cross.includes('JPY')?0.01:0.0001, opp=dir==='LONG'?'SHORT':'LONG', tOpp=x.trend==='LONG'?'SHORT':'LONG';
  const resto=Math.round((B[21].c-B[hb].o)/pip)*(dir==='LONG'?1:-1);   // quanto fa il trade del giorno dall'uscita alle 21
  const p=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const o=QO.ore(c,null)[BR.indexOf(ramo)]; if(!o) continue; const per=x.date<'2024'?'prima':'dopo';
  let zf=null,ty=null; for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].zhiFu) zf=q; if(zf) for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].star===HOME[zf]) ty=q;
  const pw=q=>{const t=tempo(PEL[q],BEL[c.mese[1]]); return PBm[c.mese[1]]===q?Math.max(t,3):t;};
  const S={};
  const oc=(Q.oreCarta(c,x.trend)||[]).find(h=>h.pilastro===o.pilastro); if(oc) S['A ora segnata dal software']=oc.dir;
  global.QMDJ_ORE_INGRESSO_DRENAAUTO=true; global.QMDJ_ORE_INGRESSO_AUTOTYCOMB=true; const oc2=(Q.oreCarta(c,x.trend)||[]).find(h=>h.pilastro===o.pilastro); global.QMDJ_ORE_INGRESSO_DRENAAUTO=undefined; global.QMDJ_ORE_INGRESSO_AUTOTYCOMB=undefined;
  if(oc2) S['B ora segnata, con le due forme tenute fuori']=oc2.dir;
  if(o.autoZF&&o.autoZFlato==='ramo'&&zf){ const pz=pw(zf), pt=ty&&ty!==zf?pw(ty):null; const s=(pt!==null&&pz!==pt)?pz>pt:pz>=3; S['C autoclash dello ZF (forma di Ding Wei)']=s?x.trend:tOpp; }
  if(o.autoTYcomb) S['D autoclash contro il TY combinato']=x.trend;
  const dd=Object.values(S); if(dd.length){ const l=dd.filter(v=>v==='LONG').length, s=dd.length-l; if(l!==s) S['E tutte insieme (maggioranza)']=l>s?'LONG':'SHORT'; }
  add('sempre nel trade (tutti i giorni)',per,resto);
  for(const k in S){ if(S[k]===opp) add(k+' -> RIBALTA',per,-resto-2); else add(k+' -> resta',per,resto); }
}
for(const k of [...new Set(Object.keys(R).map(k=>k.split('|')[0]))].sort()) console.log(k.padEnd(60),['prima','dopo'].map(p=>{const r=R[k+'|'+p]; return r?p+': '+r.n+' giorni, '+(100*r.ok/r.n).toFixed(0)+'%, pip '+r.pip:p+': -';}).join(' · '));
