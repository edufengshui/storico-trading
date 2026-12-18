// S110 (18/12/2026), seguito di zf_dipan.js. L'ora che clasha lo ZFdp muove di piu' ma il verso? Prove: va nel verso che la carta gia' dice
// (bilancia della carta senza le voci delle ore) e/o nel verso che il cross ha gia' preso dalle 01 GMT all'inizio dell'ora?
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const PN={1:'Kan',2:'Kun',3:'Zhen',4:'Xun',6:'Qian',7:'Dui',8:'Gen',9:'Li'};
const SH={Jia:'甲',Yi:'乙',Bing:'丙',Ding:'丁',Wu:'戊',Ji:'己',Geng:'庚',Xin:'辛',Ren:'壬',Gui:'癸'};
const CLASH={'戊':'辛','辛':'戊','己':'壬','壬':'己','庚':'癸','癸':'庚'}, NASC={'子':'戊','戌':'己','申':'庚','午':'辛','辰':'壬','寅':'癸'};
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const R=[], ALL=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number), pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1;
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  let zf=0,cmd=null; for(const k in c.palaces){ const q=c.palaces[k]; if(q.zhiFu){ zf=+k; cmd=SH[q.cmdStem]; } } if(!zf||!cmd) continue;
  let dp=0; for(const k in c.palaces){ if(+k===5) continue; const q=c.palaces[k]; if(q.diH===cmd||q.di2H===cmd) dp=+k; } if(!dp||dp===zf) continue;
  const top=c.palaces[dp].tiH, top2=c.palaces[dp].ti2H; if(CLASH[cmd]!==top&&CLASH[cmd]!==top2) continue;
  const ds=ST.indexOf(c.giorno[0]), z0=(ds%5)*2; let bil=null;
  for(let i=1;i<=10;i++){ const h=2*i-1, b0=B[h], b1=B[h+1]; if(!b0||!b1) continue; let hs=ST[(z0+i)%10]; const hb=BR[i]; if(hs==='甲') hs=NASC[hb]; if(hs!==CLASH[cmd]) continue;
    if(bil===null){ try{ const bl=Q.bilancia(c,x.trend); let lo=0,sh=0; for(const v of bl.voci){ if(!v.dir||!v.peso) continue; if(/^ore della carta|attivato|ora del seme/.test(v.k||'')) continue; if(/Lio/.test(v.t||v.k||'')) continue; if(v.dir==='LONG') lo+=v.peso; else sh+=v.peso; } bil=(lo-sh)*sg; }catch(e){ bil=0; } }
    const m=Math.round((b1.c-b0.o)/pip*sg), prima=h>1?Math.round((b0.o-B[1].o)/pip*sg):0;
    R.push({per:x.date<'2024'?'prima':'dopo',m,prima,bil,h,hs,hb,x,zf,dp,door:c.palaces[zf].doorName,star:c.palaces[zf].star}); } }
const pc=(a,b)=>b?String(Math.round(100*a/b)).padStart(3)+'%':'  - ';
const so=l=>{ if(!l.length) return '  -'; return pc(l.filter(r=>r.m>0).length,l.filter(r=>r.m!==0).length)+' col trend, media '+(l.reduce((a,r)=>a+r.m,0)/l.length).toFixed(1).padStart(5)+', colpi 15+: '+l.filter(r=>r.m>=15).length+' con / '+l.filter(r=>r.m<=-15).length+' contro, su '+l.length; };
for(const per of ['prima','dopo']){ const l=R.filter(r=>r.per===per); console.log(per==='prima'?'PRIMA DEL 2024':'DAL 2024', so(l));
  console.log('  la carta dice segue (bilancia senza ore, >0)   '+so(l.filter(r=>r.bil>0)));
  console.log('  la carta dice non segue (<0)                   '+so(l.filter(r=>r.bil<0)));
  console.log('  carta alla pari                                '+so(l.filter(r=>r.bil===0)));
  console.log('  prima dell\'ora il cross andava col trend 10+    '+so(l.filter(r=>r.prima>=10)));
  console.log('  prima dell\'ora andava contro il trend 10+       '+so(l.filter(r=>r.prima<=-10)));
  console.log('  prima fermo (sotto 10)                         '+so(l.filter(r=>Math.abs(r.prima)<10)));
  console.log('  carta segue E gia\' col trend                   '+so(l.filter(r=>r.bil>0&&r.prima>=10)));
  console.log('  carta non segue E gia\' contro                  '+so(l.filter(r=>r.bil<0&&r.prima<=-10)));
  console.log('  ZF con la porta Death                          '+so(l.filter(r=>r.door==='Death')));
  for(const h of [1,3,5,7,9,11,13,15,17,19]) console.log('    ora '+String(h).padStart(2)+' GMT  '+so(l.filter(r=>r.h===h))); }
if(process.env.GROSSI) for(const r of R.filter(r=>Math.abs(r.m)>=45).sort((a,b)=>a.m-b.m)) console.log(r.x.date,r.x.cross,'trend',r.x.trend,r.hs+r.hb,r.h+'GMT','ora',r.m,'prima',r.prima,'carta',r.bil,'ZF',PN[r.zf],r.door,'ZFdp',PN[r.dp]);
if(process.env.STELI){ console.log('\nPER STELO DELL\'ORA (tutti gli anni): tutte | carta segue | carta non segue');
  for(const s of '戊己庚辛壬癸') console.log('  '+s+'  '+so(R.filter(r=>r.hs===s))+'\n      segue: '+so(R.filter(r=>r.hs===s&&r.bil>0))+'\n      non segue: '+so(R.filter(r=>r.hs===s&&r.bil<0)));
  const g=R.filter(r=>r.bil<0), f=R.filter(r=>r.bil>0); const big=l=>l.filter(r=>Math.abs(r.m)>=30); console.log('colpi 30+: carta segue -> '+big(f).filter(r=>r.m>0).length+' con / '+big(f).filter(r=>r.m<0).length+' contro; carta non segue -> '+big(g).filter(r=>r.m>0).length+' con / '+big(g).filter(r=>r.m<0).length+' contro'); }
