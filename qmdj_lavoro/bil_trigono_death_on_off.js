// S96 (03/12/2026). Bilancia con le due voci di Edu su USDJPY 27/11/2024 (porta Death + combinazione nel TY; trigono nel palazzo dello ZF) accese e spente; lato TY del trigono a parte.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const MOD={spente:{QMDJ_BIL_DEATH_COMBO:false,QMDJ_BIL_TRIGONO:false},'solo Edu (ZF)':{QMDJ_BIL_TRIGONO_TY:false},'con lato TY':{}};
const R={}, V={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; if(Math.abs(B[21].c-B[0].o)/pip<10) continue; const per=x.date<'2024'?'prima':'dopo', real=B[21].c>B[0].o?'LONG':'SHORT';
  for(const k in MOD){ for(const f of ['QMDJ_BIL_DEATH_COMBO','QMDJ_BIL_TRIGONO','QMDJ_BIL_TRIGONO_TY']) global[f]=MOD[k][f]; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
    const b=Q.bilancia(c,x.trend); if(k==='con lato TY') for(const v of b.voci) if(['Death e combinazione TY','trigono nello ZF','trigono nel TY'].includes(v.k)){ const z=(V[v.k])||(V[v.k]={n:0,ok:0}); z.n++; if(v.dir===real) z.ok++; }
    const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,ok:0,pip:0}); if(!b||!b.dir) continue; r.n++; if(b.dir===x.real) r.ok++;
    r.pip+=Math.round((B[21].c-(B[1]||B[0]).o)/pip*(b.dir==='LONG'?1:-1)); } }
for(const k in MOD) console.log(k.padEnd(16),['prima','dopo'].map(p=>{const r=R[k+'|'+p];return p+' 2024: '+r.n+' verdetti, giusti '+(100*r.ok/r.n).toFixed(1)+'%, pip '+r.pip;}).join(' · '));
for(const k in V) console.log(k+': '+V[k].n+' giornate, col mercato '+(100*V[k].ok/V[k].n).toFixed(1)+'%');
