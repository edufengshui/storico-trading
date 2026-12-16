// S107 (Edu 16/12/2026: "Puoi verificare in un trade passato l'influenza dello spirito in un'ora di forte movimento a favore o contro il trend?"; su USDCHF 16/12: "Xin Wei sta con Empty
// Sky che di solito induce d'illusione"). Per ogni carta (data + seme) e ogni ora cinese fra le 01 e le 21 GMT: il generale che sta sul ramo dell'ora (Tien Pan = ramo dell'ora) e il
// movimento dell'ora rispetto al trend EMA. Ore forti = da SOGLIA pip (default 20). vivo | prima 2024 | dal 2024.
global.window=global;const lj=require('lunar-javascript');global.Solar=lj.Solar;global.Lunar=lj.Lunar;global.XKDGSolarTime=require('/home/claude/trading/solar-time.js');global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const A=require('/home/claude/trading/daliuren.js'),fs=require('fs'),D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json');
const BR='子丑寅卯辰巳午未申酉戌亥',SG=+(process.env.SOGLIA||20),ix={},o={};for(const c in H){ix[c]={};for(const b of H[c]){ix[c][b.t.slice(0,13)]=b;const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o}}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A1=[],A2=[];
function add(a,d,c,seed,t){const p=d.split('-').map(Number);let ch;try{ch=A.buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,BR[((seed-1)%12+12)%12])}catch(e){return}if(!ch||!ch.generals)return;
 const g={};ch.generals.palaces.forEach(x=>g[x.heaven]={n:x.general.en,v:x.isVoid,r:x.relation.en});const pf=c.includes('JPY')?100:1e4;
 for(let b=1;b<=10;b++){const h0=2*b-1,x=ix[c][d+' '+String(h0).padStart(2,'0')],y=ix[c][d+' '+String(h0+1).padStart(2,'0')];if(!x||!y)continue;const mv=(y.c-x.o)*pf*(t==='LONG'?1:-1);a.push({d,c,h0,gen:g[BR[b]].n,v:g[BR[b]].v,rel:g[BR[b]].r,mv})}}
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d])add(V,d,x.cross,x.seed,x.trend)}
for(const x of D){const p=o[x.cross+'|'+x.date];if(p&&x.trend)add(x.date<'2024'?A1:A2,x.date,x.cross,f3(p),x.trend)}
const col=T=>{const s=T.filter(t=>Math.abs(t.mv)>=SG);return (T.length?(100*s.length/T.length).toFixed(0):'-').padStart(3)+'% forti ('+String(s.length).padStart(4)+'), col trend '+(s.length?(100*s.filter(t=>t.mv>0).length/s.length).toFixed(0):'-').padStart(3)+'%'};
const riga=(nm,f)=>console.log(nm.padEnd(22),[V,A1,A2].map(T=>col(T.filter(f))).join(' | '));
console.log('ore forti = da '+SG+' pip in due ore; colonne: vivo | prima 2024 | dal 2024');riga('TUTTE LE ORE',t=>true);
for(const n of ['Nobleman','Flying Snake','Red Bird','Six Harmonies','Polaris','Green Dragon','Empty Sky','White Tiger','Supreme Norm','Black Warrior','Moon','Heaven Queen'])riga(n,t=>t.gen===n);
riga('ramo dell\'ora vuoto',t=>t.v);for(const r of ['Brothers','Wealth','Children','Ghost','Parents'])riga('ora '+r,t=>t.rel===r);
if(process.env.ELENCO)console.log(V.filter(t=>t.gen===process.env.ELENCO&&Math.abs(t.mv)>=SG).map(t=>t.d+' '+t.c+' ore '+t.h0+'-'+(t.h0+2)+' GMT '+Math.round(t.mv)).join('\n'));
