global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.liDir);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const PEL={1:'水',2:'土',3:'木',4:'木',6:'金',7:'金',8:'土',9:'火'}, BEL={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};
const GEN={木:'火',火:'土',土:'金',金:'水',水:'木'}, CTL={木:'土',土:'水',水:'火',火:'金',金:'木'};
const tempo=(pe,me)=>pe===me?4:GEN[me]===pe?3:GEN[pe]===me?2:CTL[pe]===me?1:0;
const R=[];
for(const x of D){ const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[1]||!B[20]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue; const p=x.date.split('-').map(Number);
  const pip=x.cross.includes('JPY')?0.01:0.0001; let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){ continue; } if(!c) continue;
  const OC=Q.oreCarta(c,x.trend)||[]; const OQ=QO.ore(c,null); if(!OQ) continue;
  let zf=0,ty=0; for(let k=1;k<=9;k++){ if(k===5)continue; const d=c.palaces[k]; if(d.zhiFu)zf=k; }
  const so=Q.sostegnoZF(c); let bil=null; try{bil=Q.bilancia(c,x.trend)}catch(e){}
  const me=BEL[c.mese[1]];
  for(const o of OC){ if(!o.forme.includes('ora nel palazzo della data che drena lo ZF')) continue; if(o.ora_gmt<1||o.ora_gmt>19) continue;
    const h=(o.ora_gmt+1)/2, raw=OQ[h]; const a=B[o.ora_gmt], b=B[o.ora_gmt+2]||B[o.ora_gmt+1]; if(!a||!b) continue;
    const s=x.trend==='LONG'?-1:1; // verso contro il trend
    const m=(raw.drenaZFdataMotivo||'').match(/attiva (\d)/); const P=m?+m[1]:0;
    const vicina=[h-1,h+1].some(k=>OQ[k]&&OQ[k].drenaZFdata&&(OQ[k].drenaZFdataMotivo||'').includes('attiva '+P));
    const prima=!(OQ[h-1]&&OQ[h-1].drenaZFdata&&(OQ[h-1].drenaZFdataMotivo||'').includes('attiva '+P));
    R.push({d:x.date,c:x.cross,h:o.ora_gmt,pil:o.pilastro,r:Math.round(s*(b.o-a.o)/pip),nf:o.forme.length,P,vicina,prima,giorno:!!raw.drenaZFgiorno,gm:!!raw.drenaZFgiornoMese,
      tzf:tempo(PEL[zf],me),tP:tempo(PEL[P],me),sost:so&&so.stato,bil:bil&&(bil.segue===true?'segue':bil.segue===false?'non':String(bil.verdetto||bil.esito||'?')),lio:x.liDir===x.trend?'col':'contro',keys:Object.keys(raw).filter(k=>raw[k]===true).join(',')}); } }
fs.writeFileSync('/tmp/w/drena.json',JSON.stringify(R));
const st=a=>a.length?`${String(a.length).padStart(4)} ore, giuste ${(100*a.filter(t=>t.r>0).length/a.length).toFixed(0)}%, pip ${a.reduce((s,t)=>s+t.r,0)}`:'-';
const sp=(n,f)=>{const g={};for(const t of R){const k=f(t);(g[k]=g[k]||[]).push(t)}console.log('--',n);for(const k of Object.keys(g).sort())console.log('  ',String(k).padEnd(12),st(g[k].filter(t=>t.d<'2024')),' · ',st(g[k].filter(t=>t.d>='2024')))};
sp('tutte',t=>'');sp('ora vicina attiva lo stesso palazzo',t=>t.vicina);sp('vicina+prima/seconda',t=>t.vicina?(t.prima?'prima':'seconda'):'sola');sp('anche il giorno attiva',t=>t.giorno);sp('giorno+mese',t=>t.gm);
sp('tempo ZF',t=>t.tzf);sp('tempo palazzo che drena',t=>t.tP);sp('sostegno ZF',t=>t.sost);sp('bilancia',t=>t.bil);sp('n forme',t=>t.nf);sp('lio',t=>t.lio);sp('palazzo',t=>t.P);sp('ora',t=>String(t.h).padStart(2,'0'));
