const fs=require('fs'), O=JSON.parse(fs.readFileSync('/tmp/cav_vuoto.json')), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js');
const vu=gz=>{const s=ST.indexOf(gz[0]),b=BR.indexOf(gz[1]);const v=((b-s)%12+12+10)%12;return [BR[v],BR[(v+1)%12]];};
const HM={'申':'寅','子':'寅','辰':'寅','寅':'申','午':'申','戌':'申','巳':'亥','酉':'亥','丑':'亥','亥':'巳','卯':'巳','未':'巳'};
const R={ramo:{n:0,ok:0,L:[]},palazzo:{n:0,ok:0,L:[]}};
for(const o of O){ const p=o.date.split('-').map(Number); const c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((o.seed-1)%12+12)%12]);
  const cav=HM[c.giorno[1]], v=[...vu(c.giorno),...vu(c.pilastro)], k=v.includes(cav)?'ramo':'palazzo'; R[k].n++; if(o.ok) R[k].ok++; R[k].L.push(o.cross+' '+o.date+' '+o.mv+' '+(o.ok?'giusto':'sbagl')+' bil '+o.L+'-'+o.S+' g '+c.giorno+' h '+c.pilastro); }
for(const k in R) console.log(k, R[k].n, (100*R[k].ok/R[k].n).toFixed(1)+'%');
