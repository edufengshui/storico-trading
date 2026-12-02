// S90 (02/12/2026). Edu: "Bisognerebbe aprire una posizione in quelle ore". Prova: un trade aperto all'inizio di ogni ora segnata da una forma
// dettata da Edu, nel verso della forma (segue = col trend, non segue = contro), chiuso a fine ora (2 ore) oppure alle 21 GMT.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/ore_trade.js   (base /tmp/dump.json; pip lordi, senza spread)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const F={ attivaPonteZF:1, portaCombinaZF:1, portaCombinaZFctl:1, attivaCmdTYvuoto:1, attivaCmdTYdebole:1, sollecitaZF:1, richiamaCmd:1, stimolaZF:1, colpiscePonteTY:1, autoTYgenera:1,
          eliminaCmd:-1, oraNelTY:-1, attivaNemicoZF:-1, ponteNemicoZF:1, colpisceZFopposto:-1, colpisceZFoppostoCtl:-1, clashaZFView:-1, clashaZFcompatta:-1, cmdLegatoAttivaTY:-1, attivaCmdGeneraTY:-1, attivaPonteTY:-1, generaIntero:-1, drenaZFgiornoMese:-1, portatoZF:-1, rafforzaZF:1, drenaZFauto:-1 };
const FYT=c=>Q.fanYinTotale(c); const R={}, add=(k,per,a,b)=>{const r=(R[k+'|'+per])||(R[k+'|'+per]={n:0,w:0,p2:0,p21:0}); r.n++; if(a>0) r.w++; r.p2+=a; r.p21+=b;};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, s=x.trend==='LONG'?1:-1, per=x.date<'2024'?'prima':'dopo';
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=QO.ore(c,null)||[]; for(let i=1;i<=9;i++){ const o=O[i], h=2*i-1; if(!o||!B[h]||!B[h+1]||(process.env.BLOCCO&&o.bloccataStagione)||(process.env.BLOCCOM&&o.bloccataMese)) continue; let v=0; const ks=[]; for(const k in F) if(o[k] && !(process.env.ZFV && F[k]>0 && o.zfVuotoGiorno) && !(process.env.FYT && F[k]>0 && FYT(c))){ v+=F[k]; ks.push(k); }
    if(!ks.length) continue; const m2=(B[h+1].c-B[h].o)/pip*s, m21=(B[21].c-B[h].o)/pip*s;
    for(const k of ks) add(k,per,m2*F[k],m21*F[k]); if(v) add('TUTTE (verso della somma)',per,m2*Math.sign(v),m21*Math.sign(v)); } }
const riga=k=>console.log(k.padEnd(27),['prima','dopo'].map(p=>{const r=R[k+'|'+p]||{n:0,w:0,p2:0,p21:0};return r.n+' trade, vinti '+(r.n?(100*r.w/r.n).toFixed(0):'-')+'%, 2 ore '+(r.n?(r.p2/r.n).toFixed(1):'-')+' pip/trade, fino alle 21 '+(r.n?(r.p21/r.n).toFixed(1):'-');}).join(' · '));
riga('TUTTE (verso della somma)'); for(const k in F) riga(k);
