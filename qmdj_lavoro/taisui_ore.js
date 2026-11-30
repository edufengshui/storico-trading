// S81 (30/11/2026, Edu: "trovare i fondamentali che possono alterare il mercato dentro la carta qimen. Il miglior candidato dovrebbe
// essere il Tai Sui"). Misura PARTENDO DAI MOVIMENTI: nei giorni con un'ora che domina, quell'ora tocca il Tai Sui (stelo dell'anno)
// piu' spesso del caso? Prima: ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi>
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', STs='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses;
const D=JSON.parse(fs.readFileSync(process.argv[2]||'/tmp/dumpc.json')).filter(x=>x.trend&&x.real);
const PB={1:'子',8:'丑寅',3:'卯',4:'辰巳',9:'午',2:'未申',7:'酉',6:'戌亥'}, LIU={'子':'戊','戌':'己','申':'庚','午':'辛','辰':'壬','寅':'癸'}, OPP={1:9,9:1,2:8,8:2,3:7,7:3,4:6,6:4};
const vis=gz=>gz[0]!=='甲'?gz[0]:LIU[BR[((BR.indexOf(gz[1])-STs.indexOf(gz[0]))%12+12)%12]], cl=(a,b)=>Math.abs(BR.indexOf(a)-BR.indexOf(b))===6;
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const R={}, ES=[]; const add=(k,per,hit,base,con)=>{ const g=(R[k]||(R[k]=[[0,0,0,0,0],[0,0,0,0,0]]))[per]; g[0]++; g[1]+=hit; g[2]+=base; if(hit){g[3]++; g[4]+=con;} };
const SOGLIE=[[40,2.2,'ora >= 40 pip e >= 2,2 volte la terza'],[0,0,'l\'ora piu\' forte di ogni giorno']];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const pip=x.cross.includes('JPY')?0.01:0.0001, seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const ts=vis(c.anno), rb=c.anno[1]; let pt=null; for(let q=1;q<=9;q++) if(q!==5&&[c.palaces[q].tiH,c.palaces[q].ti2H].includes(ts)) pt=q; if(!pt) continue;
  const s=x.trend==='LONG'?1:-1, per=x.date<'2024'?0:1, ore=[];
  const inP=(q,st)=>{const P=c.palaces[q];return [P.tiH,P.ti2H,P.diH,P.di2H].includes(st);};
  const OQ=QO.ore(c,null); for(let i=1;i<=9;i++){ const h=2*i-1; if(!B[h]||!B[h+1]){ ore.length=0; break; } const gz=(OQ[i]||{}).pilastro; if(!gz){ore.length=0;break;} const st=vis(gz), b=gz[1];
    ore.push({gz, m:(B[h+1].c-B[h].o)/pip*s,
      A: st===ts, B: inP(pt,st), C: b===rb, Dd: cl(b,rb), E: gz===c.anno, F: (inP(pt,st)&&PB[pt].split('').some(y=>cl(y,b)))||(PB[pt].includes(b)&&inP(OPP[pt],st)),
      G: inP(OPP[pt],st), Hh: PB[pt].includes(b), I: PB[OPP[pt]].includes(b) }); }
  if(ore.length<9) continue; const srt=ore.slice().sort((a,b)=>Math.abs(b.m)-Math.abs(a.m)), top=srt[0];
  for(const [pp,rr,nome] of SOGLIE){ if(Math.abs(top.m)<pp||Math.abs(top.m)<rr*Math.abs(srt[2].m)) continue;
    for(const [lab,fn] of [['A stelo dell\'ora = Tai Sui',o=>o.A],['B stelo dell\'ora nel palazzo del Tai Sui',o=>o.B],['C ramo dell\'ora = ramo dell\'anno',o=>o.C],['D ramo dell\'ora clasha il ramo dell\'anno',o=>o.Dd],['E ora = pilastro dell\'anno',o=>o.E],['F autoclash sul palazzo del Tai Sui',o=>o.F],['G stelo dell\'ora di fronte al Tai Sui',o=>o.G],['H ramo dell\'ora nel palazzo del Tai Sui',o=>o.Hh],['I ramo dell\'ora nel palazzo di fronte al Tai Sui',o=>o.I],['Z una qualunque fra A, C, D, F',o=>o.A||o.C||o.Dd||o.F]]){
      add(nome+' | '+lab,per,fn(top)?1:0,ore.filter(fn).length/9,top.m>0?1:0);
      if(pp===40&&x.date>='2026-08'&&fn(top)&&/^[ACDEF]/.test(lab)) ES.push(x.date+' '+x.cross+' '+top.gz+' '+Math.round(Math.abs(top.m))+(top.m>0?' con':' contro')+' | '+lab); } } }
const f=g=>g[0]?String(g[0]).padStart(5)+' giorni: '+(100*g[1]/g[0]).toFixed(1).padStart(5)+'% (caso '+(100*g[2]/g[0]).toFixed(1)+'%)'+(g[3]?', col trend '+(100*g[4]/g[3]).toFixed(0)+'%':''):'0';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(88),f(R[k][0]),'|',f(R[k][1]));
console.log(ES.join('\n'));
