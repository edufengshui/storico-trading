// S96 (03/12/2026). Le tre voci di Edu su EURJPY 12/02/2025 (seme compatto nel TY di fronte allo ZF; Zhi Shi genera TY; ora nel palazzo della data che drena lo ZF): tutte spente, tutte accese, e ognuna spenta da sola.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const F=['QMDJ_BIL_SEME_OPPOSTO','QMDJ_BIL_ZS_GENERA','QMDJ_ORE_DRENA_DATA'];
const MOD={'tutte spente':{QMDJ_BIL_SEME_OPPOSTO:false,QMDJ_BIL_ZS_GENERA:false,QMDJ_ORE_DRENA_DATA:false},'tutte accese':{},'senza seme opposto':{QMDJ_BIL_SEME_OPPOSTO:false},'senza ZS genera TY':{QMDJ_BIL_ZS_GENERA:false},'senza ora drena data':{QMDJ_ORE_DRENA_DATA:false}};
const R={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; if(Math.abs(B[21].c-B[0].o)/pip<10) continue; const per=x.date<'2024'?'prima':'dopo';
  for(const k in MOD){ for(const f of F) global[f]=MOD[k][f]; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
    const b=Q.bilancia(c,x.trend); const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,ok:0,pip:0}); if(!b||!b.dir) continue; r.n++; if(b.dir===x.real) r.ok++;
    r.pip+=Math.round((B[21].c-(B[1]||B[0]).o)/pip*(b.dir==='LONG'?1:-1)); } }
for(const k in MOD) console.log(k.padEnd(22),['prima','dopo'].map(p=>{const r=R[k+'|'+p];return p+' 2024: '+r.n+' verdetti, giusti '+(100*r.ok/r.n).toFixed(1)+'%, pip '+r.pip;}).join(' · '));
