// S110 (18/12/2026). Edu: "il punto da capire e' se conferma l'ora della botta piu' significativa come ha fatto ieri".
// L'ora che clasha lo ZFdp e' l'ora col movimento piu' grande della giornata (fra le dieci ore doppie 01-21 GMT)? Confronto: quanto spesso
// un'ora qualunque ALLA STESSA ORA GMT e' la piu' grande (le ore del pomeriggio lo sono piu' spesso da sole).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, L=JSON.parse(fs.readFileSync(__dirname+'/../orario_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const S of [H,L]) for(const c in S) for(const b of S[c]){ const k=c+'|'+b.t.slice(0,10); (idx[k]||(idx[k]={}))[+b.t.slice(11,13)]=b; }
const ema={}; for(const c in H){ const ds=Object.keys(idx).filter(k=>k.startsWith(c+'|')).map(k=>k.slice(c.length+1)).sort(); let e=null,prev=null; const pip=c.includes('JPY')?0.01:0.0001;
  for(const d of ds){ const B=idx[c+'|'+d]; const hs=Object.keys(B).map(Number).sort((a,b)=>a-b); ema[c+'|'+d]=(e!=null&&prev!=null)?Math.abs(e-prev)/pip:null; const cl=B[hs[hs.length-1]].c; prev=e; e=e==null?cl:e+(cl-e)*2/13; } }
const SH={Jia:'甲',Yi:'乙',Bing:'丙',Ding:'丁',Wu:'戊',Ji:'己',Geng:'庚',Xin:'辛',Ren:'壬',Gui:'癸'};
const CLASH={'戊':'辛','辛':'戊','己':'壬','壬':'己','庚':'癸','癸':'庚'}, NASC={'子':'戊','戌':'己','申':'庚','午':'辛','辰':'壬','寅':'癸'};
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend); const base={}, nbase={}, R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]) continue; const em=ema[x.cross+'|'+x.date]; if(em!=null&&em<2) continue;
  const pip=x.cross.includes('JPY')?0.01:0.0001, sg=x.trend==='LONG'?1:-1; const mv={}; let ok=true;
  for(let i=1;i<=10;i++){ const h=2*i-1; if(!B[h]||!B[h+1]){ ok=false; break; } mv[h]=Math.round((B[h+1].c-B[h].o)/pip*sg); } if(!ok) continue;
  const ord=Object.keys(mv).map(Number).sort((a,b)=>Math.abs(mv[b])-Math.abs(mv[a])); const per=x.date<'2024'?'prima':'dopo';
  for(const h in mv){ const k=per+h; nbase[k]=(nbase[k]||0)+1; base[k]=base[k]||[0,0]; if(ord[0]===+h) base[k][0]++; if(ord[0]===+h||ord[1]===+h) base[k][1]++; }
  const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  let zf=0,cmd=null; for(const k in c.palaces){ const q=c.palaces[k]; if(q.zhiFu){ zf=+k; cmd=SH[q.cmdStem]; } } if(!zf||!cmd) continue;
  let dp=0; for(const k in c.palaces){ if(+k===5) continue; const q=c.palaces[k]; if(q.diH===cmd||q.di2H===cmd) dp=+k; } if(!dp||dp===zf) continue;
  const top=c.palaces[dp].tiH, top2=c.palaces[dp].ti2H; if(CLASH[cmd]!==top&&CLASH[cmd]!==top2) continue;
  const z0=(ST.indexOf(c.giorno[0])%5)*2; let bil=null;
  for(let i=1;i<=10;i++){ const h=2*i-1; let hs=ST[(z0+i)%10]; if(hs==='甲') hs=NASC[BR[i]]; if(hs!==CLASH[cmd]) continue;
    if(bil===null){ try{ const bl=Q.bilancia(c,x.trend); let lo=0,sh=0; for(const v of bl.voci){ if(!v.dir||!v.peso) continue; if(/^ore della carta|attivato|ora del seme/.test(v.k||'')) continue; if(/Lio/.test(v.t||v.k||'')) continue; if(v.dir==='LONG') lo+=v.peso; else sh+=v.peso; } bil=(lo-sh)*sg; }catch(e){ bil=0; } }
    R.push({per,h,m:mv[h],top1:ord[0]===h,top2:ord[0]===h||ord[1]===h,max:Math.abs(mv[ord[0]]),bil,conf:(bil>0&&mv[h]>0)||(bil<0&&mv[h]<0),x,hs,hb:BR[i]}); } }
const pc=(a,b)=>b?Math.round(100*a/b)+'%':'-';
const rep=(n,l)=>{ if(!l.length){ console.log(n.padEnd(52)+'-'); return; } const e1=l.reduce((a,r)=>a+base[r.per+r.h][0]/nbase[r.per+r.h],0)/l.length, e2=l.reduce((a,r)=>a+base[r.per+r.h][1]/nbase[r.per+r.h],0)/l.length;
  console.log(n.padEnd(52)+'la piu\' grande '+pc(l.filter(r=>r.top1).length,l.length).padStart(4)+' (atteso '+Math.round(100*e1)+'%) · fra le prime due '+pc(l.filter(r=>r.top2).length,l.length).padStart(4)+' (atteso '+Math.round(100*e2)+'%) · su '+l.length); };
for(const per of ['prima','dopo','tutti']){ const l=R.filter(r=>per==='tutti'||r.per===per); console.log(per==='prima'?'PRIMA DEL 2024':per==='dopo'?'DAL 2024':'TUTTI GLI ANNI');
  rep('  ora che clasha lo ZFdp',l);
  rep('  ... e va nel verso della carta',l.filter(r=>r.conf));
  rep('  ... e va contro la carta',l.filter(r=>r.bil!==0&&!r.conf));
  rep('  ... la carta dice non segue',l.filter(r=>r.bil<0)); rep('  ... la carta dice segue',l.filter(r=>r.bil>0));
  rep('  giornate con una botta di 30+ pip',l.filter(r=>r.max>=30));
  rep('  giornate con una botta di 30+, carta non segue',l.filter(r=>r.max>=30&&r.bil<0));
  rep('  giornate con una botta di 30+, carta segue',l.filter(r=>r.max>=30&&r.bil>0));
  if(per==='tutti') for(const s of '戊己庚辛壬癸') rep('  ora '+s,l.filter(r=>r.hs===s)); }
