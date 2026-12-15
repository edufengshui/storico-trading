// Elenco delle carte recenti coi due lati (ospite = trend: letture 1 e 2; casa: letture 3 e 4) per la lettura a mano.
global.window=global; const lj=require('/home/claude/storico-trading/node_modules/lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const A=require('/home/claude/trading/daliuren.js'),fs=require('fs'),BR='子丑寅卯辰巳午未申酉戌亥';
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' ');const E='A T L L T F F T M M T A';const el=c=>E.split(' ')[BR.indexOf(c)];
const py=c=>P[BR.indexOf(c)];
const R=require('/home/claude/storico-trading/registro_live.json');const H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));const h=H.crosses||H;
const min=+(process.argv[2]||25),da=process.argv[3]||'2026-11-23';
for(const d of Object.keys(R).filter(d=>d>=da&&d<'2026-12-15'))for(const x of R[d]){
 const b=h[x.cross].filter(t=>t.t.slice(0,10)==d&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b[b.length-1].c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<min)continue;
 const p=d.split('-').map(Number);const hb=BR[(x.seed-1)%12];const c=A.buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb);
 const f=l=>py(l.top.branch)+'['+el(l.top.branch)+']'+(l.top.isVoid?'(V'+(BR[(BR.indexOf(l.top.branch)+6)%12]==hb?' clash ora':'')+')':'');
 const seg=(mv>0)==(x.trend=='LONG');
 console.log(d,x.cross,x.seed,'| trend',x.trend,'mosso',mv.toFixed(0),seg?'SEGUE':'NON SEGUE','| g',py(c.dayStem)||c.dayStem,py(c.dayBranch),'mese',py(c.monthBranch)||JSON.stringify(c.monthBranch),'ora',py(hb),'| OSPITE',f(c.fourLessons[0]),f(c.fourLessons[1]),'| CASA',f(c.fourLessons[2]),f(c.fourLessons[3]),'| msg',Object.values(c.transmission.three).map(py).join('-'));}
