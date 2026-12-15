global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.liDir);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
let shown=0; const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const O=(Q.oreCarta(c,x.trend)||[]).filter(o=>o.ora_gmt>=1&&o.ora_gmt<=19);
  if(shown<2&&O.length){console.error(JSON.stringify(O[0]).slice(0,300));shown++}
  const L=x.liDir==='LONG'?1:-1, px=h=>h>=21?B[20].c:(B[h]?B[h].o:null);
  const mv=(a,b,s)=>{const pa=px(a),pb=px(b);return pa==null||pb==null?0:s*(pb-pa)/pip};
  const base=mv(1,21,L);
  // dir per ora (blocchi di 2 ore)
  const sig={}; for(const o of O){ sig[o.ora_gmt]=o.dir==='LONG'?1:-1; }
  // B: esci prima dell'ora contraria, cavalca il verso dell'ora per 2h (4h se due di fila), poi rientra col verso di Lio
  // C: come B ma rientra solo a un'ora segnata nel verso di Lio; altrimenti fuori
  // D: come B senza cavalcare (solo fuori durante le ore contrarie)
  let rB=0,rC=0,rD=0, pos=L, posC=L, h=1, cambi=0;
  const hrs=Object.keys(sig).map(Number).sort((a,b)=>a-b);
  // costruisco segmenti orari
  const dirAt=hh=>{for(const s of hrs){if(hh>=s&&hh<s+2)return sig[s]}return 0};
  let inC=true;
  for(let hh=1;hh<21;hh++){ const d=dirAt(hh), m=mv(hh,hh+1,1);
    // B
    if(d===-L){rB+=m*(-L); rD+=0; cambi++} else {rB+=m*L; rD+=m*L}
    // C
    if(d===-L){rC+=m*(-L); inC=false} else if(d===L){rC+=m*L; inC=true} else if(inC){rC+=m*L}
  }
  R.push({d:x.date,base,rB,rC,rD,tocc:hrs.some(s=>sig[s]===-L)});
}
const riga=(n,k,f)=>{const o=[n.padEnd(46)];for(const per of [d=>d<'2024',d=>d>='2024']){const a=R.filter(t=>per(t.d)&&f(t));o.push(a.length+' trade, vinti '+(100*a.filter(t=>t[k]>0).length/a.length).toFixed(1)+'%, totale '+Math.round(a.reduce((s,t)=>s+t[k],0)))}console.log(o.join(' · '))};
const all=()=>true, tc=t=>t.tocc;
riga('Lio fino alle 21 (tutti)','base',all);
riga('Lio fino alle 21 (solo giorni con ora contraria)','base',tc);
riga('B esci, cavalca, rientra','rB',tc);
riga('C esci, cavalca, rientra solo a ora col verso','rC',tc);
riga('D esci durante l\'ora e rientra, senza cavalcare','rD',tc);
