// S110 (18/12/2026). Edu: "il commander nel di pan rappresenterebbe il trend strutturato (il di pan rappresenta anche il passato), mentre il
// Commander nel Tien Pan rappresenta il suo presente e la sua azione. Si puo' ragionare sulla forza di palazzi dove lo ZFdp si trova"; "Puoi
// anche fare una statistica a riguardo, vediamo cosa esce". E su USDJPY 17/12 ora Ren Wu: "Ren clasha Ji che e' sempre lo stesso Commander ma nel di pan".
// A) il mercato segue il trend (01-21 GMT, sopra 10 pip, trend definito) secondo la forza nel mese del palazzo dello ZFdp e dello ZF nel cielo.
// B) l'ora il cui stelo (per le ore Jia lo stelo sotto cui si nasconde) sta nel cielo sopra lo ZFdp e lo clasha: cosa fa il cross in quelle due ore.
// Forza nel mese (traduzione MIA, stretta): elemento del palazzo contro elemento del ramo del mese: uguale +2, generato dal mese +1, lo genera 0, lo controlla -1, ne e' controllato -2.
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const PEL={1:'W',2:'E',3:'L',4:'L',6:'M',7:'M',8:'E',9:'F'}, PBR={1:'子',8:'丑寅',3:'卯',4:'辰巳',9:'午',2:'未申',7:'酉',6:'戌亥'}, PN={1:'Kan',2:'Kun',3:'Zhen',4:'Xun',6:'Qian',7:'Dui',8:'Gen',9:'Li'};
const BEL={'子':'W','亥':'W','寅':'L','卯':'L','巳':'F','午':'F','申':'M','酉':'M','辰':'E','戌':'E','丑':'E','未':'E'};
const GEN={L:'F',F:'E',E:'M',M:'W',W:'L'}, CTL={L:'E',E:'W',W:'F',F:'M',M:'L'};
const forza=(p,mb)=>{const a=PEL[p],m=BEL[mb]; return a===m?2:GEN[m]===a?1:GEN[a]===m?0:CTL[a]===m?-1:-2;};
const SH={Jia:'甲',Yi:'乙',Bing:'丙',Ding:'丁',Wu:'戊',Ji:'己',Geng:'庚',Xin:'辛',Ren:'壬',Gui:'癸'};
const CLASH={'戊':'辛','辛':'戊','己':'壬','壬':'己','庚':'癸','癸':'庚'}, NASC={'子':'戊','戌':'己','申':'庚','午':'辛','辰':'壬','寅':'癸'};
const vuotiDi=gz=>{const s=(()=>{for(let i=0;i<60;i++) if(ST[i%10]===gz[0]&&BR[i%12]===gz[1]) return i;})(); const d=Math.floor(s/10)*10; return BR[(d+10)%12]+BR[(d+11)%12];};
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend);
const A=[], Bh=[], TUTTE=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!(B[20]||B[21])) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  let zf=0,cmd=null; for(const k in c.palaces){ const q=c.palaces[k]; if(q.zhiFu){ zf=+k; cmd=SH[q.cmdStem]; } } if(!zf||!cmd) continue;
  let dp=0; for(const k in c.palaces){ if(+k===5) continue; const q=c.palaces[k]; if(q.diH===cmd||q.di2H===cmd) dp=+k; } if(!dp) continue;
  const mb=c.mese[1], vu=vuotiDi(c.giorno); const vuoto=q=>[...PBR[q]].every(b=>vu.includes(b));
  const fin=(B[20]||B[21]).c, mv=Math.round((fin-B[1].o)/pip*sg); const per=x.date<'2024'?'prima':'dopo';
  const top=c.palaces[dp].tiH, top2=c.palaces[dp].ti2H;
  if(Math.abs(mv)>=10) A.push({per,segue:mv>0,mv,fdp:forza(dp,mb),fzf:forza(zf,mb),stesso:dp===zf,vdp:vuoto(dp),dp,zf,clashSopra:CLASH[cmd]===top||CLASH[cmd]===top2});
  // ore 01-21 GMT: ramo i (1=Chou 01-03 ... 10=Xu 19-21)
  const ds=ST.indexOf(c.giorno[0]); const z0=(ds%5)*2;
  for(let i=1;i<=10;i++){ const h=2*i-1, b0=B[h], b1=B[h+1]; if(!b0||!b1) continue; let hs=ST[(z0+i)%10]; const hb=BR[i]; if(hs==='甲') hs=NASC[hb];
    const m=Math.round((b1.c-b0.o)/pip*sg); const r={per,m,fdp:forza(dp,mb),fzf:forza(zf,mb),x,h,hs,hb};
    TUTTE.push(r); if((hs===top||hs===top2)&&CLASH[cmd]===hs&&dp!==zf) Bh.push(r); }
}
const pc=(a,b)=>b?String(Math.round(100*a/b)).padStart(3)+'%':'  - ';
const sa=l=>pc(l.filter(r=>r.segue).length,l.length)+' su '+String(l.length).padStart(4)+' ('+String(l.reduce((a,r)=>a+r.mv,0)).padStart(6)+' pip)';
console.log('A) IL MERCATO SEGUE IL TREND (01-21 GMT, sopra 10 pip, trend definito)   prima 2024 | dal 2024');
const riga=(n,f)=>console.log(n.padEnd(46)+sa(A.filter(r=>r.per==='prima'&&f(r)))+' | '+sa(A.filter(r=>r.per==='dopo'&&f(r))));
riga('tutte',r=>true);
for(const v of [2,1,0,-1,-2]) riga('ZFdp: palazzo forza '+v,r=>r.fdp===v);
riga('ZFdp forte (+1,+2)',r=>r.fdp>=1); riga('ZFdp debole (-1,-2)',r=>r.fdp<=-1);
riga('ZFdp vuoto (vuoti del giorno)',r=>r.vdp); riga('ZFdp nello stesso palazzo dello ZF (fu yin)',r=>r.stesso);
for(const v of [2,1,0,-1,-2]) riga('ZF nel cielo: palazzo forza '+v,r=>r.fzf===v);
riga('ZFdp forte e ZF forte',r=>r.fdp>=1&&r.fzf>=1); riga('ZFdp forte e ZF debole',r=>r.fdp>=1&&r.fzf<=-1);
riga('ZFdp debole e ZF forte',r=>r.fdp<=-1&&r.fzf>=1); riga('ZFdp debole e ZF debole',r=>r.fdp<=-1&&r.fzf<=-1);
riga('sopra lo ZFdp c\'e\' lo stelo che lo clasha',r=>r.clashSopra&&!r.stesso); riga('  ... e ZFdp forte',r=>r.clashSopra&&!r.stesso&&r.fdp>=1); riga('  ... e ZFdp debole',r=>r.clashSopra&&!r.stesso&&r.fdp<=-1);
const so=l=>{ if(!l.length) return '  -'; const con=l.filter(r=>r.m>0).length, g=l.filter(r=>r.m>=15).length, gc=l.filter(r=>r.m<=-15).length;
  return pc(con,l.length)+' col trend, media '+(l.reduce((a,r)=>a+r.m,0)/l.length).toFixed(1).padStart(5)+' pip, |media| '+(l.reduce((a,r)=>a+Math.abs(r.m),0)/l.length).toFixed(1)+', colpi 15+: '+g+' con / '+gc+' contro, su '+l.length; };
console.log('\nB) L\'ORA IL CUI STELO STA NEL CIELO SOPRA LO ZFdp E LO CLASHA (due ore, pip nel verso del trend)');
for(const per of ['prima','dopo']){ console.log(per==='prima'?'prima del 2024':'dal 2024');
  console.log('  tutte le ore (confronto)      '+so(TUTTE.filter(r=>r.per===per)));
  console.log('  ora della forma               '+so(Bh.filter(r=>r.per===per)));
  console.log('    ZFdp forte (+1,+2)          '+so(Bh.filter(r=>r.per===per&&r.fdp>=1)));
  console.log('    ZFdp debole (-1,-2)         '+so(Bh.filter(r=>r.per===per&&r.fdp<=-1)));
  console.log('    ZF nel cielo forte          '+so(Bh.filter(r=>r.per===per&&r.fzf>=1)));
  console.log('    ZF nel cielo debole         '+so(Bh.filter(r=>r.per===per&&r.fzf<=-1))); }
if(process.env.GROSSI) for(const r of Bh.filter(r=>Math.abs(r.m)>=40).sort((a,b)=>a.m-b.m)) console.log(r.x.date,r.x.cross,'trend',r.x.trend,r.hs+r.hb,r.h+' GMT',r.m,'fdp',r.fdp,'fzf',r.fzf);
