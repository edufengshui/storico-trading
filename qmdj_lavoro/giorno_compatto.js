// 30/11/2026 (Edu, EURUSD 30/11/2026, fu yin, bilancia LONG 1 a 0 sbagliata): "Il giorno e' Wu Shen, compatto su Kun che genera lo ZF".
// Giorno COMPATTO = stelo del giorno (nel cielo; per i giorni Jia lo stelo che lo nasconde) e ramo del giorno nello stesso palazzo.
// Conto: quando il giorno e' compatto, il mercato segue il trend? Per rapporto del palazzo del giorno con ZF e TY.
// Base /tmp/dump.json (misura_vivo). Uso: NODE_PATH=node_modules node qmdj_lavoro/giorno_compatto.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const PBr={'子':1,'丑':8,'寅':8,'卯':3,'辰':4,'巳':4,'午':9,'未':2,'申':2,'酉':7,'戌':6,'亥':6}, EL={1:4,2:2,3:0,4:0,6:3,7:3,8:2,9:1}, gen=(a,b)=>(EL[a]+1)%5===EL[b], ctl=(a,b)=>(EL[a]+2)%5===EL[b];
const HOME={Grass:1,Rice:2,Aggressor:3,Assistant:4,Heart:6,Pillar:7,Official:8,Hero:9}, LIU={'子':'戊','戌':'己','申':'庚','午':'辛','辰':'壬','寅':'癸'};
const vis=gz=>gz[0]!=='甲'?gz[0]:LIU[BR[((BR.indexOf(gz[1])-ST.indexOf(gz[0]))%12+12)%12]];
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const O={}; for(const c in H) for(const b of H[c]) if(b.t.slice(11,13)==='00') O[c+b.t.slice(0,10)]=b.o;
const R={}, add=(k,per,ok)=>{const g=(R[k]||(R[k]=[[0,0],[0,0]]))[per]; g[0]++; g[1]+=ok;};
for(const x of D){ const o=O[x.cross+x.date]; if(o==null) continue; const seed=parseInt(f3(o),10), p=x.date.split('-').map(Number); let c; try{c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]);}catch(e){continue;} if(!c) continue;
  let zf=null,ty=null; for(let q=1;q<=9;q++) if(q!==5&&c.palaces[q].zhiFu) zf=q; if(!zf) continue; for(let q=1;q<=9;q++) if(q!==5&&HOME[c.palaces[q].star]===zf) ty=q;
  const per=x.date<'2024'?0:1, ok=x.real===x.trend?1:0, ds=vis(c.giorno), pb=PBr[c.giorno[1]], P=c.palaces[pb];
  add('0 tutte le carte',per,ok);
  const cielo=[P.tiH,P.ti2H].includes(ds), terra=[P.diH,P.di2H].includes(ds); if(!cielo&&!terra) continue;
  for(const [lab,si] of [['cielo',cielo],['solo terra',terra&&!cielo]]){ if(!si) continue;
    add('1 giorno compatto ('+lab+')',per,ok);
    const rz=pb===zf?'e\' il palazzo dello ZF':gen(pb,zf)?'genera lo ZF':ctl(pb,zf)?'controlla lo ZF':gen(zf,pb)?'generato dallo ZF':ctl(zf,pb)?'controllato dallo ZF':'pari allo ZF';
    add('2 ('+lab+') '+rz,per,ok);
    if(ty&&ty!==zf){ const rt=pb===ty?'e\' il palazzo del TY':gen(pb,ty)?'genera il TY':ctl(pb,ty)?'controlla il TY':gen(ty,pb)?'generato dal TY':ctl(ty,pb)?'controllato dal TY':'pari al TY'; add('3 ('+lab+') '+rt,per,ok); }
    if(gen(pb,zf)) add('4 ('+lab+') genera lo ZF e '+(ty===zf?'ZF e TY insieme':ty&&gen(pb,ty)?'genera anche il TY':'non genera il TY'),per,ok); } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+')';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(62),f(R[k][0]),'·',f(R[k][1]));
