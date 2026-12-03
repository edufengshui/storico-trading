// S94: la voce "ora del seme" forma per forma (compatta/autoclash in ZF e TY), sopra 10 pip, e le carte dove sbaglia di piu' dal 2025-06.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const PEL={1:'W',8:'E',3:'L',4:'L',9:'F',2:'E',7:'M',6:'M'}, GEN={W:'L',L:'F',F:'E',E:'M',M:'W'}, HOME={1:'Grass',2:'Rice',3:'Aggressor',4:'Assistant',6:'Heart',7:'Pillar',8:'Official',9:'Hero'};
const R={}, L=[];
for(const x of D){const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
 const pip=x.cross.includes('JPY')?0.01:0.0001, mv=(B[21].c-B[0].o)/pip; if(Math.abs(mv)<10) continue; const p=x.date.split('-').map(Number);
 let c; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);}catch(e){continue} if(!c) continue;
 let o; try{o=QO.ore(c,null)[BR.indexOf(c.pilastro[1])];}catch(e){continue} if(!o) continue;
 let zf=null,ty=null; for(let z=1;z<=9;z++) if(z!==5&&c.palaces[z].zhiFu) zf=z; for(let z=1;z<=9;z++) if(z!==5&&zf&&c.palaces[z].star===HOME[zf]) ty=z; if(!zf||!ty) continue;
 const rel=zf===ty?'stesso':GEN[PEL[zf]]===PEL[ty]?'ZFgenTY':GEN[PEL[ty]]===PEL[zf]?'TYgenZF':PEL[zf]===PEL[ty]?'stessoEl':'controllo';
 const seg=(x.trend==='LONG')===(mv>0), per=x.date<'2024'?0:1, a=Math.abs(Math.round(mv));
 for(const [k,v] of [['completoZF',1],['completoTY',-1],['autoZF',-1],['autoTY',1]]) if(o[k]){ const lato=k==='autoZF'?(o.autoZFlato||''):k==='autoTY'?(o.autoTYlato||''):'';
   for(const key of [k, k+' '+lato, k+' | '+rel, k+(o.zfVuotoGiorno?' | ZF vuoto giorno':' | ZF pieno'), k+(o.zfUntimely?' | ZF untimely':' | ZF non untimely')]){ const r=(R[key]=R[key]||[{n:0,ok:0,p:0},{n:0,ok:0,p:0}])[per]; const ok=(v>0)===seg; r.n++; if(ok) r.ok++; r.p+=ok?a:-a; }
   if(x.date>='2025-06'&&((v>0)!==seg)) L.push({a,t:x.date+' '+x.cross+' seme '+seed+' '+c.pilastro+' '+k+' '+lato+' '+rel+' trend '+x.trend+' '+a+(seg?' con':' contro')}); } }
const f=r=>String(r.n).padStart(4)+' '+(r.n?(100*r.ok/r.n).toFixed(0):'-')+'% '+String(r.p).padStart(6);
for(const k of Object.keys(R).sort()) console.log(k.padEnd(34),f(R[k][0]),' · ',f(R[k][1]));
L.sort((a,b)=>b.a-a.a).slice(0,14).forEach(l=>console.log(l.t));
