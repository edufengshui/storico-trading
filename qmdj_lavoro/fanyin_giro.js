// S85 (01/12/2026). Edu, su EURUSD 01/12/2026: "Le carte fan yin sono le migliori candidate per segnalare un trend reversal".
// Per ogni carta (base /tmp/dump.json): fan yin totale / di sole stelle e steli / nessuno (dalle voci della bilancia), e
//  a) il mercato quel giorno segue il trend EMA?   b) il giorno sta vicino al GIRO di un tratto (dall'estremo-2 all'estremo+3)?
//  c) lo stesso, solo con il tratto gia' carico (forza del contatore >= FMIN). Tratti come nascita_trend.js (soglia 4).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/fanyin_giro.js [FMIN 6]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const SOG=4, FMIN=+(process.argv[2]||6), med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const GIRO={}, FORZA={}, O={};
for(const c in H){ const days={}; for(const b of H[c]){ (days[b.t.slice(0,10)]=days[b.t.slice(0,10)]||[]).push(b); if(b.t.slice(11,13)==='00') O[c+b.t.slice(0,10)]=b.o; }
  const ds=Object.keys(days).sort(), C=ds.map(d=>days[d][days[d].length-1].c), Rg=ds.map(d=>Math.max(...days[d].map(b=>Math.max(b.o,b.c)))-Math.min(...days[d].map(b=>Math.min(b.o,b.c))));
  let dir=0, ext=60, nato=60; const piv=[];
  for(let i=61;i<ds.length;i++){ const u=med(Rg.slice(i-60,i));
    if(dir!==0) FORZA[c+ds[i]]={f:Math.abs(C[i-1]-C[nato])/u*(Math.sign(C[i-1]-C[nato])===dir?1:-1), v:dir>0?'LONG':'SHORT'};   // tratto in corso alla vigilia (saputo solo dopo, come ogni zig-zag)
    if(dir===0){ if(Math.abs(C[i]-C[60])>SOG*u){ dir=C[i]>C[60]?1:-1; ext=i; } continue; }
    if((C[i]-C[ext])*dir>0) ext=i; else if((C[ext]-C[i])*dir>SOG*u){ piv.push({i:ext,dir}); dir=-dir; nato=ext; ext=i; } }
  for(const b of piv) for(let j=-2;j<=3;j++) if(ds[b.i+j]) GIRO[c+ds[b.i+j]]=b.dir>0?'LONG':'SHORT'; }
const R={}, add=(k,per,v)=>{const g=(R[k]=R[k]||[[0,0],[0,0]])[per]; g[0]++; g[1]+=v;};
for(const x of D){ const o=O[x.cross+x.date]; if(o==null) continue; const per=x.date<'2024'?0:1;
  const seed=parseInt(f3(o),10), p=x.date.split('-').map(Number); let c,b; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); b=Q.bilancia(c,x.trend); }catch(e){ continue; } if(!b) continue;
  const t=b.voci.map(v=>v.k||'').join('|'), fy=/fan yin totale/.test(t)?'1 fan yin TOTALE':/fan yin di stelle e steli/.test(t)?'2 fan yin di stelle e steli':'3 nessun fan yin';
  const giro=GIRO[x.cross+x.date]===x.trend?1:0, fz=FORZA[x.cross+x.date], carico=fz&&fz.v===x.trend&&fz.f>=FMIN;
  // Edu 01/12/2026: "Fan Yin e' solo una parte, qui il TY e' anche con un palazzo vibrante con View che clasha lo ZF. Guarda anche il resto non una cosa singola."
  // INSIEME: A fan yin (totale o stelle e steli) · B la porta View sta nel palazzo del TY, di fronte allo ZF · C il palazzo del TY e' vibrante (del mese o generato dal mese)
  { const HOME={1:'Grass',2:'Rice',3:'Aggressor',4:'Assistant',6:'Heart',7:'Pillar',8:'Official',9:'Hero'}, OPP={1:9,9:1,2:8,8:2,3:7,7:3,4:6,6:4}, EL={1:'A',2:'T',3:'L',4:'L',6:'M',7:'M',8:'T',9:'F'}, GEN={A:'L',L:'F',F:'T',T:'M',M:'A'};
    const ELB={'子':'A','亥':'A','寅':'L','卯':'L','巳':'F','午':'F','申':'M','酉':'M','辰':'T','戌':'T','丑':'T','未':'T'}; let zf=null, ty=null, vw=null;
    for(let k=1;k<=9;k++){ if(k===5) continue; if(c.palaces[k].zhiFu) zf=k; if((c.palaces[k].doorName||'')==='View') vw=k; }
    if(zf) for(let k=1;k<=9;k++) if(k!==5&&c.palaces[k].star===HOME[zf]) ty=k;
    if(zf&&ty){ const em=ELB[c.mese[1]], A=!/nessun/.test(fy), B=vw===ty&&OPP[zf]===ty, B2=vw===OPP[zf], C=EL[ty]===em||GEN[em]===EL[ty];
      const giro2=GIRO[x.cross+x.date]===x.trend?1:0, fz2=FORZA[x.cross+x.date], car=fz2&&fz2.v===x.trend&&fz2.f>=FMIN;
      const put=(nome)=>{ add('9 '+nome+' | segue',per,x.real===x.trend?1:0); add('9 '+nome+' | vicino al giro',per,giro2); if(car){ add('9 '+nome+' | tratto carico: segue',per,x.real===x.trend?1:0); add('9 '+nome+' | tratto carico: vicino al giro',per,giro2);} };
      if(A&&B&&C) put('1 fan yin + View col TY di fronte allo ZF + TY vibrante');
      if(A&&B) put('2 fan yin + View col TY di fronte allo ZF');
      if(A&&C) put('3 fan yin + TY vibrante');
      if(B2&&C&&ty===OPP[zf]) put('4 (senza guardare il fan yin) View col TY di fronte allo ZF + TY vibrante');
      if(B2) put('5 View di fronte allo ZF (da sola)');
      if(A&&B2) put('6 fan yin + View di fronte allo ZF'); } }
  add(fy+' | a) il mercato segue il trend',per,x.real===x.trend?1:0);
  add(fy+' | b) giorno vicino al giro del tratto',per,giro);
  if(carico){ add(fy+' | c) tratto carico: il mercato segue',per,x.real===x.trend?1:0); add(fy+' | d) tratto carico: giorno vicino al giro',per,giro); } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+')';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(62),f(R[k][0]),'·',f(R[k][1]));
