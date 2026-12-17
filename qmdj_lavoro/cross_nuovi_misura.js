// S109 (17/12/2026, Edu: "Scarica lo storico" poi "Ok"). I SEI CROSS NUOVI IN OSSERVAZIONE (GBPJPY, AUDJPY, CADJPY, EURAUD, GBPAUD, EURCAD) a confronto coi nove:
// stessa regola del software per tutti (seme = prime cifre dell'apertura delle 00 GMT; trend = XKDGTrend.emaTrend sulle chiusure delle 21 GMT lun-ven;
// trend definito = EMA 12 mossa di almeno 2 pip; giornate sopra i 10 pip; esito 01 -> 21 GMT). Qimen = bilancia della carta (Q.bilancia, senza canale e pip).
// DLR nuovo = dlr_lavoro/metodo_s105.js (salta Fu Yin, Fan Yin, squadre identiche). prima 2024 | dal 2024.
// Uso: unzip storico_cross_nuovi.zip in /tmp/nuovi; storico unito dei nove in /tmp/storia/orario_live.json.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
require('/home/claude/trading/trend.js'); const T=global.XKDGTrend;
const Q=require('/home/claude/trading/qmdj.js'), {metodo}=require('../dlr_lavoro/metodo_s105.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const N=JSON.parse(fs.readFileSync('/tmp/nuovi/storico_cross_nuovi.json')).crosses, V=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay()), OUT=[];
function cross(c,bars,gruppo){ const G={}; for(const b of bars)(G[b.t.slice(0,10)]??={})[+b.t.slice(11,13)]=b;
  const giorni=Object.keys(G).sort().filter(d=>!fest(d)&&G[d][0]&&G[d][21]), pf=c.includes('JPY')?100:1e4, cl=[];
  for(const d of giorni){ const B=G[d];
    if(cl.length>=30){ const et=T.emaTrend(cl), trend=et.direction==='up'?'LONG':'SHORT';
      let e=0; for(let j=0;j<12;j++)e+=cl[j]; e/=12; let prev=e; for(let i=12;i<cl.length;i++){prev=e; e=cl[i]*2/13+e*11/13;} const ema=Math.abs(e-prev)*pf;
      const mv=(B[21].c-(B[1]||B[0]).o)*pf, seed=parseInt(f3(B[0].o),10), p=d.split('-').map(Number);
      if(seed&&Math.abs(mv)>=10){ const real=mv>0?'LONG':'SHORT', r={c,gruppo,d,trend,real,mv,def:ema>=2,per:d<'2024'?0:1};
        try{ const k=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); const b=k&&Q.bilancia(k,trend); r.q=b&&b.dir||null; }catch(x){ r.q=null; }
        try{ const z=metodo(d,seed); r.dlr=z&&/^(segue|non)$/.test(z.esito)?(z.esito==='segue'?trend:(trend==='LONG'?'SHORT':'LONG')):null; }catch(x){ r.dlr=null; }
        OUT.push(r); } }
    cl.push(B[21].c); } }
for(const c in V) cross(c,V[c],'nove'); for(const c in N) cross(c,N[c],'nuovi');
const A=OUT.filter(r=>r.def), pc=(a,f)=>{const s=a.filter(r=>f(r)); if(!s.length) return '   -        '; const ok=s.filter(r=>f(r)===r.real).length, pip=s.reduce((t,r)=>t+Math.abs(r.mv)*(f(r)===r.real?1:-1),0); return ((100*ok/s.length).toFixed(1)+'% su '+s.length+' '+(pip>=0?'+':'')+Math.round(pip)).padEnd(24);};
const riga=(n,a)=>console.log(n.padEnd(8),[0,1].map(p=>{const s=a.filter(r=>r.per===p);return 'trend '+pc(s,r=>r.trend)+'qimen '+pc(s,r=>r.q)+'DLR '+pc(s,r=>r.dlr)+'qimen=DLR '+pc(s,r=>r.q&&r.q===r.dlr?r.q:null);}).join(' | '));
console.log('giornate sopra 10 pip col trend definito; per colonna: prima 2024 | dal 2024');
for(const g of ['nove','nuovi']){ riga(g.toUpperCase(),A.filter(r=>r.gruppo===g)); for(const c of [...new Set(A.filter(r=>r.gruppo===g).map(r=>r.c))]) riga(c,A.filter(r=>r.c===c)); }
const med=a=>{const s=a.map(r=>Math.abs(r.mv)).sort((x,y)=>x-y);return Math.round(s[s.length>>1]);};
console.log('movimento mediano 01-21 GMT (pip):',[...new Set(OUT.map(r=>r.c))].map(c=>c+' '+med(OUT.filter(r=>r.c===c))).join(', '));
if(process.env.DUMP) fs.writeFileSync(process.env.DUMP,JSON.stringify(OUT));
