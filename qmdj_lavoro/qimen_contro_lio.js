// 01/12/2026 (S83). Edu: "Ma non abbiamo gia' integrato il qimen nel Lio?" -> oggi il qimen decide solo il lotto e trada dove Lio e' fermo.
// Conto: i trade di Lio secondo il verso del qimen (accordo / contro / muto), per forza di Lio. Quanto rende NON far partire il trade
// quando il qimen e' contro? Qimen = Q.unito come nel registro, con le voci di S83 (contatore dei pip e fila) calcolate sui prezzi.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/qimen_contro_lio.js   (base /tmp/dump.json)
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'),T=require('/home/claude/storico-trading/trend.js'),fs=require('fs'),BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses,D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real&&x.liv==='LI'&&x.liDir);
const fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay()),med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const ST={},O={};
for(const c in H){const by={};for(const b of H[c]){const d=b.t.slice(0,10),h=b.t.slice(11,13);const g=by[d]=by[d]||{hi:-1e9,lo:1e9};g.hi=Math.max(g.hi,b.o,b.c);g.lo=Math.min(g.lo,b.o,b.c);if(h==='00'){g.o=b.o;O[c+d]=b.o;}else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>!fest(d)&&by[d].o!=null&&by[d].c!=null),C=gg.map(d=>by[d].c),Rg=gg.map(d=>by[d].hi-by[d].lo),tr=[],ok=[];let up=0,dn=0;
 for(let i=0;i<gg.length;i++){ if(i<41){tr.push(0);ok.push(0);continue;} const u=med(Rg.slice(i-40,i)),et=T.emaTrend(C.slice(Math.max(0,i-80),i)),t=et.direction==='up'?1:et.direction==='down'?-1:0;
  let n=0,same=true;for(let j=i-5;j<i;j++){if(tr[j]!==t)same=false;n+=ok[j];}
  ST[c+gg[i]]={net:(up-dn)/u,fila:same&&t?n:0}; tr.push(t);ok.push(t&&(by[gg[i]].c-by[gg[i]].o)*t>0?1:0);
  const m=C[i]-C[i-1];if(m>0)up+=m;else dn-=m;if(Math.abs(C[i]-C[i-10])<1.5*u){up=0;dn=0;}}
 // nota: il contatore del giorno i usa le chiusure fino a i-1 (lo stato e' salvato prima di sommare il giorno i)
}
const R={},add=(k,x,v,p)=>{const g=(R[k]=R[k]||[[0,0,0],[0,0,0]])[x.date<'2024'?0:1];g[0]++;g[1]+=v;g[2]+=p;};
for(const x of D){const o=O[x.cross+x.date],s=ST[x.cross+x.date];if(o==null||!s)continue;const seed=parseInt(f3(o),10),p=x.date.split('-').map(Number);
 for(const modo of ['A qimen di prima (senza contatore)','B qimen di oggi (col contatore dei pip)']){let u;
  try{const ch=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);if(modo[0]==='B'){ch.filaTrend=s.fila;ch.pipZF=Math.round((x.trend==='LONG'?s.net:-s.net)*10)/10;}u=Q.unito(ch,x.trend)||{};}catch(e){continue;}
  const v=!u.dir?'muto':u.dir===x.liDir?'ACCORDO':'CONTRO',g=x.liDir===x.real?1:0,pp=(g?1:-1)*x.move;
  add(modo+' | Lio tutti | qimen '+v,x,g,pp); add(modo+' | Lio '+x.liForza+' | qimen '+v,x,g,pp);
  add(modo+' | Lio '+(x.liDir===x.trend?'col trend':'contro il trend')+' | qimen '+v,x,g,pp);}}
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+') '+String(Math.round(g[2])).padStart(6)+' pip';
for(const k of Object.keys(R).sort())console.log(k.padEnd(74),f(R[k][0]),'·',f(R[k][1]));
// dal vivo
const q=JSON.parse(fs.readFileSync('/home/claude/storico-trading/qmdj_live.json')),sl=JSON.parse(fs.readFileSync('/home/claude/storico-trading/storico_live.json')),V={};
for(const d of Object.keys(q).sort())for(const t of q[d].trades||[]){const e=(sl[d]||[]).find(r=>r.cross===t.cross&&r.livello==='LI');const pip=t.ea&&typeof t.ea.pip==='number'?t.ea.pip:(e&&typeof e.esito==='number'?e.esito:null);if(pip==null)continue;
 const g=V[t.verso]=V[t.verso]||[0,0,0,d];g[0]++;if(pip>0)g[1]++;g[2]+=pip;}
console.log('DAL VIVO (registro del qimen, col verdetto scritto prima dell\'entrata):');for(const k in V)console.log('  qimen',k.padEnd(8),V[k][0],'trade,',V[k][1],'vinti,',Math.round(V[k][2]),'pip, dal',V[k][3]);
