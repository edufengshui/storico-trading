// S90 (02/12/2026). Edu su GBPUSD 01/10/2026: "nell'ora Gui Hai si deve considerare effettivo lo ZF successivo che sta con Wu".
// Conto: nelle carte con pilastro Gui Hai, la bilancia del qimen con la regola (QMDJ_GUIHAI) accesa e spenta, e l'ora che autoclasha lo ZF.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/guihai.js   (base /tmp/dump.json)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const R={on:{},off:{}};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, mv=Math.abs(B[21].c-B[0].o)/pip; if(mv<10) continue;
  for(const k of ['on','off']){ global.QMDJ_GUIHAI = k==='on'?undefined:false;
    let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c||c.pilastro!=='癸亥') continue;
    const b=Q.bilancia(c,x.trend); const per=x.date<'2024'?'prima':'dopo'; const r=(R[k][per])||(R[k][per]={n:0,ok:0,par:0});
    if(!b||!b.dir||b.long===b.short){ r.par++; continue; } r.n++; if(b.dir===x.real) r.ok++; } }
for(const k of ['off','on']) console.log(k==='on'?'regola accesa':'regola spenta', ['prima','dopo'].map(p=>{const r=R[k][p]||{n:0,ok:0,par:0}; return p+' 2024: '+r.n+' carte, giuste '+(r.n?(100*r.ok/r.n).toFixed(1):'-')+'%, in parita\' '+r.par;}).join(' · '));
