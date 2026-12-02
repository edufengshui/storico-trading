// S90 (02/12/2026). Edu: "l'ora svolge un ruolo cruciale non solo per spiegare i movimenti importanti del giorno, ma anche per capire la carta
// stessa e la sua predizione". Prova: le forme delle ore dettate da Edu diventano voci per segue / non segue nel verdetto del mattino.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/ore_bilancia.js   (base /tmp/dump.json; giornate sopra i 10 pip)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
// forme dettate da Edu: +1 segue, -1 non segue
const F={ attivaPonteZF:1, attivaCmdTYvuoto:1, attivaCmdTYdebole:1, attivaCmdTYdeboleColpito:1, sollecitaZF:1, richiamaCmd:1, stimolaZF:1, colpiscePonteTY:1, autoTYgenera:1,
          eliminaCmd:-1, cmdLegatoAttivaTY:-1, attivaCmdGeneraTY:-1, attivaPonteTY:-1, generaIntero:-1, drenaZFgiornoMese:-1, portatoZF:-1 };
const S={}, add=(k,per,ok)=>{const r=(S[k+'|'+per])||(S[k+'|'+per]={n:0,ok:0}); r.n++; if(ok) r.ok++;}, perF={};
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; if(Math.abs(B[21].c-B[0].o)/pip<10) continue;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const per=x.date<'2024'?'prima':'dopo', segue=x.real===x.trend, O=QO.ore(c,null)||[];
  let v=0; const visti={}; for(let i=1;i<=9;i++){ const o=O[i]; if(!o) continue; for(const k in F) if(o[k] && !visti[k]){ visti[k]=1; v+=F[k]; const r=(perF[k+'|'+per])||(perF[k+'|'+per]={n:0,ok:0}); r.n++; if((F[k]>0)===segue) r.ok++; } }
  const b=Q.bilancia(c,x.trend); const bs=b&&b.dir&&b.long!==b.short?(b.dir===x.trend):null;
  if(v) add('voto delle ore da solo',per,(v>0)===segue);
  if(bs!==null) add('bilancia di oggi',per,(b.dir===x.real));
  // bilancia + voto delle ore (peso 1, segno del voto)
  const pro=(b?(x.trend==='LONG'?b.long:b.short):0)+(v>0?1:0), con=(b?(x.trend==='LONG'?b.short:b.long):0)+(v<0?1:0);
  if(pro!==con) add('bilancia + voto delle ore',per,(pro>con)===segue); }
const riga=(k,T)=>console.log(k.padEnd(28),['prima','dopo'].map(p=>{const r=T[k+'|'+p]||{n:0,ok:0};return p+' 2024: '+r.n+', giuste '+(r.n?(100*r.ok/r.n).toFixed(1):'-')+'%'}).join(' · '));
for(const k of ['bilancia di oggi','bilancia + voto delle ore','voto delle ore da solo']) riga(k,S);
console.log('\nogni forma da sola (giornata con il verso della forma):'); for(const k in F) riga(k+(F[k]>0?' (segue)':' (non segue)'),Object.fromEntries(Object.entries(perF).filter(([q])=>q.startsWith(k+'|')).map(([q,r])=>[q.replace(k,k+(F[k]>0?' (segue)':' (non segue)')),r])));
