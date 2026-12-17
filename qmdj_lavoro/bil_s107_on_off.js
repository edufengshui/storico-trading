// S107 (17/12/2026). I fattori di Edu su GBPUSD 16/12/2026 (QMDJ_BIL_S107, QMDJ_ORE_ATTIVA_ZF_STELLA) accesi e spenti, uno per uno e insieme.
// Bilancia della carta (senza canale e pip), giornate sopra i 10 pip, 01-21 GMT. prima 2024 | dal 2024 | dal 17/10/2026 (orario_live).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend).map(x=>({date:x.date,cross:x.cross,trend:x.trend}));
const seen=new Set(D.map(x=>x.cross+'|'+x.date)); const QL=JSON.parse(fs.readFileSync(__dirname+'/../qmdj_live.json'));
for(const d in QL) for(const k of ['trades','fermi']) for(const t of (QL[d][k]||[])) if(t.trend&&!seen.has(t.cross+'|'+d)){ seen.add(t.cross+'|'+d); D.push({date:d,cross:t.cross,trend:t.trend,vivo:true}); }
const VAR={ 'tutto spento':{S:false,O:false}, 'solo esce dal vuoto':{off:{viewZF:1,viewKan:1,tyDebole:1},O:false}, 'solo View nello ZF':{off:{vuoto:1,viewKan:1,tyDebole:1},O:false},
  'solo View in Kan':{off:{vuoto:1,viewZF:1,tyDebole:1},O:false}, 'solo TY troppo debole':{off:{vuoto:1,viewZF:1,viewKan:1},O:false}, 'solo ora nella stella':{S:false}, 'TUTTO ACCESO':{} };
const R={}, CAMBIA={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; const fin=B&&(B[21]||B[20]); if(!B||!B[0]||!fin) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, mv=(fin.c-(B[1]||B[0]).o)/pip; if(Math.abs(mv)<10) continue; const per=x.vivo?'vivo':(x.date<'2024'?'prima':'dopo'), real=mv>0?'LONG':'SHORT'; let base=null;
  for(const k in VAR){ const v=VAR[k]; global.QMDJ_BIL_S107=v.S; global.QMDJ_BIL_S107_OFF=v.off; global.QMDJ_ORE_ATTIVA_ZF_STELLA=v.O; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
    const b=Q.bilancia(c,x.trend); if(!b) continue; const dir=b.dir||null; if(k==='tutto spento') base=dir;
    const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,ok:0,pip:0,camb:0,cok:0}); if(dir){ r.n++; if(dir===real) r.ok++; r.pip+=Math.round(mv*(dir==='LONG'?1:-1)); }
    if(k!=='tutto spento'&&dir!==base){ r.camb++; if(dir&&dir===real) r.cok++; else if(!dir&&base&&base!==real) r.cok++; if(k==='TUTTO ACCESO'&&per==='vivo') console.log('  vivo cambia:',x.date,x.cross,'trend',x.trend,'prima',base,'ora',dir,'reale',real,Math.round(mv)); } } }
for(const k in VAR) console.log(k.padEnd(24),['prima','dopo','vivo'].map(p=>{const r=R[k+'|'+p]||{n:0,ok:0,pip:0,camb:0,cok:0};return p+': '+(r.n?(100*r.ok/r.n).toFixed(1):'-')+'% su '+r.n+', pip '+r.pip+(k==='tutto spento'?'':' [cambia '+r.camb+', in meglio '+r.cok+']');}).join(' · '));
