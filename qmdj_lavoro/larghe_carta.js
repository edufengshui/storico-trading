global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const F={autoTYgenera:1,sollecitaZF:1,portatoZF:-1}; const R={};
const DR=['drenaZF','drenaZFgiorno','drenaZFgiornoMese','drenaZFauto','attivaNemicoZF','ponteNemicoZF'];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, s=x.trend==='LONG'?1:-1; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=QO.ore(c,null)||[];
  for(let i=1;i<=9;i++){ const o=O[i], h=2*i-1; if(!o||!B[h]||!B[h+1]) continue;
    for(const k in F) if(o[k] && !(F[k]>0&&o.zfVuotoGiorno) && !(F[k]>0&&Q.fanYinTotale(c))){
      let dTot=0,dDopo=0; for(let j=1;j<=9;j++){ const oj=O[j]; if(!oj) continue; if(DR.some(d=>oj[d])){ dTot++; if(j>i) dDopo++; } }
      const t21=Math.round((B[21].c-B[h].o)/pip*s)*F[k], t2=Math.round((B[h+1].c-B[h].o)/pip*s)*F[k];
      global.QMDJ_BIL_ORE=false; const b=Q.bilancia(c,x.trend); global.QMDJ_BIL_ORE=undefined; const fd=F[k]>0?x.trend:(x.trend==='LONG'?'SHORT':'LONG'); const g=k+' carta '+(!b||!b.dir?'muta':b.dir===fd?'d accordo':'contraria'); const r=R[g]||(R[g]={n:0,w:0,p:0,w2:0,p2:0}); r.n++; if(t21>0)r.w++; r.p+=t21; if(t2>0)r.w2++; r.p2+=t2; } } }
for(const g of Object.keys(R).sort()){ const r=R[g]; console.log(g.padEnd(32),'ore',r.n,'| fino 21 vinte',(100*r.w/r.n).toFixed(0)+'%',r.p,'pip | 2 ore vinte',(100*r.w2/r.n).toFixed(0)+'%',r.p2); }
