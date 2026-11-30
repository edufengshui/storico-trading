// 30/11/2026 (Edu: "EURUSD ha uno short molto potente che e' iniziato il 20 agosto, giorno clash, e che ancora corre").
// La NASCITA del trend: i tratti che nascono in un giorno clash (ramo del giorno che clasha il ramo del mese) corrono piu' degli altri?
// Tratto = zig-zag sulle chiusure giornaliere, giro quando il prezzo torna indietro di SOGLIA escursioni mediane (60 giorni) dall'estremo.
// Giorno di nascita = il giorno dell'estremo da cui il tratto parte. Lunghezza in escursioni mediane e in giorni.
// Uso: NODE_PATH=node_modules node qmdj_lavoro/nascita_trend.js [soglia, default 4]
const lj=require('lunar-javascript'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, SOG=+(process.argv[2]||4);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const gz=d=>{const p=d.split('-').map(Number), e=lj.Solar.fromYmdHms(p[0],p[1],p[2],12,0,0).getLunar().getEightChar(); return {g:e.getDay(),m:e.getMonth(),a:e.getYear()};};
const cl=(a,b)=>Math.abs(BR.indexOf(a)-BR.indexOf(b))===6, CTL=(a,b)=>(Math.floor(ST.indexOf(a)/2)+2)%5===Math.floor(ST.indexOf(b)/2);
const T=[];
for(const c in H){ const days={}; for(const b of H[c]) (days[b.t.slice(0,10)]=days[b.t.slice(0,10)]||[]).push(b);
  const ds=Object.keys(days).sort(), C=ds.map(d=>days[d][days[d].length-1].c), R=ds.map(d=>Math.max(...days[d].map(b=>Math.max(b.o,b.c)))-Math.min(...days[d].map(b=>Math.min(b.o,b.c))));
  let dir=0, ext=60, start=null; const piv=[];
  for(let i=61;i<ds.length;i++){ const u=med(R.slice(i-60,i));
    if(dir===0){ if(Math.abs(C[i]-C[60])>SOG*u){ dir=C[i]>C[60]?1:-1; ext=i; } continue; }
    if((C[i]-C[ext])*dir>0) ext=i;
    else if((C[ext]-C[i])*dir>SOG*u){ piv.push({i:ext,u}); dir=-dir; ext=i; } }
  for(let k=0;k<piv.length;k++){ const a=piv[k], b=piv[k+1], fine=b?b.i:ds.length-1; T.push({c,d:ds[a.i],len:Math.abs(C[fine]-C[a.i])/a.u,gg:fine-a.i,aperto:!b,per:ds[a.i]<'2024'?0:1}); } }
const R2={}, add=(k,t)=>{(R2[k]=R2[k]||[[],[]])[t.per].push(t);};
for(const t of T){ const z=gz(t.d); t.z=z; add('0 tutti i tratti',t);
  add(cl(z.g[1],z.m[1])?'1 nato in giorno clash col mese':'1 nato in altro giorno',t);
  if(cl(z.g[1],z.a[1])) add('2 nato in giorno clash con l\'anno',t);
  if(z.g[1]===z.m[1]) add('3 nato nel giorno col ramo del mese',t);
  if(z.g[0]===z.a[0]) add('4 nato nel giorno con lo stelo dell\'anno',t);
  if(z.g[0]===z.m[0]) add('5 nato nel giorno con lo stelo del mese',t); }
const f=L=>L.length?String(L.length).padStart(4)+' tratti, lunghezza mediana '+med(L.map(t=>t.len)).toFixed(1).padStart(5)+', durata mediana '+String(med(L.map(t=>t.gg))).padStart(3)+' giorni, lunghi (>=10) '+(100*L.filter(t=>t.len>=10).length/L.length).toFixed(0).padStart(3)+'%':'   0';
for(const k of Object.keys(R2).sort()) console.log(k.padEnd(40),f(R2[k][0]),'|',f(R2[k][1]));
console.log('\nEURUSD, tratti del 2026:'); for(const t of T.filter(t=>t.c==='EURUSD'&&t.d>='2026')) console.log(' ',t.d,t.z.g,'mese',t.z.m,'lunghezza',t.len.toFixed(1),'giorni',t.gg,t.aperto?'(ancora aperto al 16/10)':'',cl(t.z.g[1],t.z.m[1])?'CLASH col mese':'');
console.log('\nI 12 tratti piu\' lunghi:'); for(const t of T.slice().sort((a,b)=>b.len-a.len).slice(0,12)) console.log(' ',t.c,t.d,t.z.g,'mese',t.z.m,'anno',t.z.a,'lunghezza',t.len.toFixed(1),'giorni',t.gg,cl(t.z.g[1],t.z.m[1])?'CLASH col mese':'',cl(t.z.g[1],t.z.a[1])?'clash con l\'anno':'');
