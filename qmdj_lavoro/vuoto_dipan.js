// S87 (01/12/2026). Edu: "non esiste vuoto a meta' nel qimen... si vede lo stelo nel dipan". Misura della voce della bilancia
// "ZF toccato dai vuoti del giorno" prima (QMDJ_BIL_VUOTO_DIPAN=false) e dopo. Uso: NODE_PATH=node_modules node qmdj_lavoro/vuoto_dipan.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
const path=require('path'), fs=require('fs'), DIR=path.join(__dirname,'..'); global.XKDGSolarTime=require(DIR+'/solar-time.js'); global.XKDGJieQiGMT=require(DIR+'/jieqi-gmt.js');
const Q=require(DIR+'/qmdj.js'), BR='子丑寅卯辰巳午未申酉戌亥', H=JSON.parse(fs.readFileSync(DIR+'/full1h.json')).crosses;
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const O={};for(const c in H)for(const b of H[c])if(b.t.slice(11,13)==='00')O[c+b.t.slice(0,10)]=b.o;
const G={};const add=(k,x,ok,pip)=>{const g=(G[k]=G[k]||[[0,0,0],[0,0,0]])[x.date<'2024-01-01'?0:1];g[0]++;g[1]+=ok?1:0;g[2]+=pip;};
const ver=b=>b.long>b.short?'LONG':b.short>b.long?'SHORT':null, has=(b,re)=>b.voci.some(v=>re.test((v.k||'')+' '+(v.t||'')));
for(const x of require('/tmp/dump.json').filter(x=>x.trend&&x.real)){const o=O[x.cross+x.date];if(o==null)continue;const seed=parseInt(f3(o),10),p=x.date.split('-').map(Number);
  let c;try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);}catch(e){continue;}if(!c)continue;
  window.QMDJ_BIL_VUOTO_DIPAN=false;const b0=Q.bilancia(c,x.trend);window.QMDJ_BIL_VUOTO_DIPAN=true;const b1=Q.bilancia(c,x.trend);if(!b0||!b1)continue;
  const segue=x.real===x.trend, pp=d=>d?(d===x.real?x.move:-x.move):0, v0=b0.verdetto||ver(b0), v1=b1.verdetto||ver(b1);
  if(v0)add('bilancia PRIMA, tutte le carte',x,v0===x.real,pp(v0)); if(v1)add('bilancia DOPO, tutte le carte',x,v1===x.real,pp(v1));
  if(has(b0,/toccato dai vuoti del giorno/)){ const pieno=has(b1,/polarita/);
    add(pieno?'ZF con un ramo vuoto, di pan della STESSA polarita\' (vuoto): il mercato segue':'ZF con un ramo vuoto, di pan di polarita\' DIVERSA (non vuoto): il mercato segue',x,segue,segue?x.move:-x.move);
    if(v0)add((pieno?'  li\' (vuoto) bilancia prima':'  li\' (non vuoto) bilancia prima'),x,v0===x.real,pp(v0)); if(v1)add((pieno?'  li\' (vuoto) bilancia dopo':'  li\' (non vuoto) bilancia dopo'),x,v1===x.real,pp(v1)); }
  if(has(b0,/tutto vuoto coi vuoti del giorno/))add('ZF TUTTO vuoto (due rami vuoti o palazzo a un ramo): il mercato segue',x,segue,segue?x.move:-x.move); }
for(const k of Object.keys(G))console.log(k.padEnd(84),G[k].map(g=>g[0]?(100*g[1]/g[0]).toFixed(1)+'% ('+g[0]+') '+(g[2]>0?'+':'')+g[2]:'-').join(' · '));
