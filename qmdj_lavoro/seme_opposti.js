// S96: ora del seme con ZF e TY in palazzi opposti (l'autoclash dell'uno cade nel palazzo dell'altro): quanto ha ragione la voce.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const OP={1:9,9:1,2:8,8:2,3:7,7:3,4:6,6:4}, HOME={1:'Grass',2:'Rice',3:'Aggressor',4:'Assistant',6:'Heart',7:'Pillar',8:'Official',9:'Hero'}; const R={}; const L=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001, mv=Math.round((B[21].c-B[0].o)/pip); if(Math.abs(mv)<10) continue; const real=mv>0?'LONG':'SHORT';
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  let zf=null,ty=null; for(let k=1;k<=9;k++) if(k!==5&&c.palaces[k].zhiFu) zf=k; for(let k=1;k<=9;k++) if(k!==5&&c.palaces[k].star===HOME[zf]) ty=k;
  const b=Q.bilancia(c,x.trend), v=b.voci.find(v=>v.k==='ora del seme'&&v.dir); if(!v||!/autoclash/.test(v.t)) continue;
  const k=(OP[zf]===ty?'opposti':'non opposti')+' | voce '+(v.dir===x.trend?'segue':'non segue'); const r=R[k]||(R[k]={n:0,ok:0}); r.n++; if(v.dir===real) r.ok++;
  if(OP[zf]===ty&&Math.abs(mv)>=80) L.push(x.cross+' '+x.date+' '+mv+' trend '+x.trend+' '+(v.dir===real?'giusta':'SBAGLIATA')+' | '+v.t); }
for(const k of Object.keys(R).sort()) console.log(k, R[k].n, (100*R[k].ok/R[k].n).toFixed(1)+'%'); L.forEach(l=>console.log(l));
