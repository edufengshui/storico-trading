// 30/11/2026 (Edu: "puoi individuare anche quando finiscono e inizia un cambio di direzione?"). La FINE del tratto di trend.
// Tratti come in nascita_trend.js (zig-zag sulle chiusure giornaliere, soglia in escursioni mediane). Per ogni tratto CHIUSO: il giorno
// della fine rispetto al giorno di NASCITA (ramo e stelo) e rispetto al mese e all'anno. Confronto: tutti i giorni di mercato (caso).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/fine_trend.js [soglia, default 4] [lunghezza minima, default 0]
const lj=require('lunar-javascript'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥', ST='甲乙丙丁戊己庚辛壬癸';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, SOG=+(process.argv[2]||4), LMIN=+(process.argv[3]||0);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const memo={}, gz=d=>memo[d]||(memo[d]=(()=>{const p=d.split('-').map(Number), e=lj.Solar.fromYmdHms(p[0],p[1],p[2],12,0,0).getLunar().getEightChar(); return {g:e.getDay(),m:e.getMonth(),a:e.getYear()};})());
const bi=b=>BR.indexOf(b), el=s=>Math.floor(ST.indexOf(s)/2), HE={0:1,1:0,2:11,11:2,3:10,10:3,4:9,9:4,5:8,8:5,6:7,7:6};
const REL=[['ramo: uguale alla nascita',(n,f)=>n.g[1]===f.g[1]],['ramo: clasha la nascita',(n,f)=>(bi(f.g[1])-bi(n.g[1])+12)%12===6],['ramo: combina la nascita (六合)',(n,f)=>HE[bi(n.g[1])]===bi(f.g[1])],
  ['ramo: trigono della nascita',(n,f)=>[4,8].includes((bi(f.g[1])-bi(n.g[1])+12)%12)],['stelo: uguale alla nascita',(n,f)=>n.g[0]===f.g[0]],['stelo: controlla la nascita',(n,f)=>(el(f.g[0])+2)%5===el(n.g[0])],
  ['stelo: controllato dalla nascita',(n,f)=>(el(n.g[0])+2)%5===el(f.g[0])],['stelo: combina la nascita (五合)',(n,f)=>Math.abs(ST.indexOf(n.g[0])-ST.indexOf(f.g[0]))===5],
  ['pilastro: clash di stelo e ramo insieme',(n,f)=>(bi(f.g[1])-bi(n.g[1])+12)%12===6&&((el(f.g[0])+2)%5===el(n.g[0])||(el(n.g[0])+2)%5===el(f.g[0]))],
  ['fine: giorno clash col mese',(n,f)=>(bi(f.g[1])-bi(f.m[1])+12)%12===6],['fine: giorno col ramo del mese',(n,f)=>f.g[1]===f.m[1]],['fine: giorno clash con l\'anno',(n,f)=>(bi(f.g[1])-bi(f.a[1])+12)%12===6],
  ['fine: stelo del giorno = stelo dell\'anno',(n,f)=>f.g[0]===f.a[0]],['fine: stelo del giorno = stelo del mese',(n,f)=>f.g[0]===f.m[0]],
  ['fine: il MESE clasha il ramo della nascita',(n,f)=>(bi(f.m[1])-bi(n.g[1])+12)%12===6],['fine: il mese e\' il ramo della nascita',(n,f)=>f.m[1]===n.g[1]],
  ['fine: il mese clasha il MESE della nascita',(n,f)=>(bi(f.m[1])-bi(n.m[1])+12)%12===6]];
const R={}; REL.forEach(r=>R[r[0]]=[[0,0,0,0],[0,0,0,0]]); let N=[0,0];
for(const c in H){ const days={}; for(const b of H[c]) (days[b.t.slice(0,10)]=days[b.t.slice(0,10)]||[]).push(b);
  const ds=Object.keys(days).sort(), C=ds.map(d=>days[d][days[d].length-1].c), Rg=ds.map(d=>Math.max(...days[d].map(b=>Math.max(b.o,b.c)))-Math.min(...days[d].map(b=>Math.min(b.o,b.c))));
  let dir=0, ext=60; const piv=[];
  for(let i=61;i<ds.length;i++){ const u=med(Rg.slice(i-60,i));
    if(dir===0){ if(Math.abs(C[i]-C[60])>SOG*u){ dir=C[i]>C[60]?1:-1; ext=i; } continue; }
    if((C[i]-C[ext])*dir>0) ext=i; else if((C[ext]-C[i])*dir>SOG*u){ piv.push({i:ext,u}); dir=-dir; ext=i; } }
  for(let k=0;k+1<piv.length;k++){ const a=piv[k], b=piv[k+1]; if(Math.abs(C[b.i]-C[a.i])/a.u<LMIN) continue; const per=ds[a.i]<'2024'?0:1, n=gz(ds[a.i]), f=gz(ds[b.i]); N[per]++;
    // caso: gli stessi rapporti su tutti i giorni del tratto dopo il quinto (ogni giorno poteva essere la fine)
    let tot=0; const cnt=REL.map(()=>0); for(let j=a.i+5;j<=b.i;j++){ const x=gz(ds[j]); tot++; REL.forEach((r,q)=>{ if(r[1](n,x)) cnt[q]++; }); }
    REL.forEach((r,q)=>{ const g=R[r[0]][per]; g[0]++; if(r[1](n,f)) g[1]++; g[2]+=tot?cnt[q]/tot:0; }); } }
console.log('Tratti chiusi'+(LMIN?' lunghi almeno '+LMIN:'')+':',N[0],'·',N[1],'  (fine = % dei tratti che finiscono in un giorno cosi\'; caso = % dei giorni del tratto che sono cosi\')');
const f=g=>g[0]?('fine '+(100*g[1]/g[0]).toFixed(1).padStart(5)+'%  caso '+(100*g[2]/g[0]).toFixed(1).padStart(5)+'%'):'-';
for(const r of REL) console.log(r[0].padEnd(44),f(R[r[0]][0]),'|',f(R[r[0]][1]));
