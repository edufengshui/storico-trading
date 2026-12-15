const d=require("/tmp/dump.json");
function load(w){const store={PESO_DLR:String(w)};global.localStorage={getItem:k=>store[k]??null};global.window=global;delete require.cache[require.resolve("/home/claude/trading/leggo_io.js")];const m=require("/home/claude/trading/leggo_io.js");return m.leggi?m:global.LeggoIo}
const st=a=>`${a.length} trade, vinti ${(100*a.filter(v=>v>0).length/a.length).toFixed(1)}%, pip ${Math.round(a.reduce((s,v)=>s+v,0))}`;
let chk=0,tot=0;
for(const w of [0.75,0,1]){const L=load(w);const A=[[],[]],F=[[],[]],Fo={forte:[[],[]],media:[[],[]],debole:[[],[]]};
 for(const x of d){let r;try{r=L.leggi(x)}catch(e){continue}if(!r||!r.dir)continue;if(w==0.75){tot++;if(r.dir===x.liDir)chk++}
  const p=x.date<"2024"?0:1,v=(r.dir===x.real?1:-1)*Math.abs(x.move);A[p].push(v);if(r.forza&&Fo[r.forza])Fo[r.forza][p].push(v)}
 console.log("peso DLR",w,"|",st(A[0])," · ",st(A[1]));for(const f in Fo)console.log("    ",f.padEnd(7),st(Fo[f][0])," · ",st(Fo[f][1]))}
console.log("controllo: uguale al dump",chk,"/",tot);
// DLR da solo
const S=[[],[]];for(const x of d){if(!x.DLR)continue;S[x.date<"2024"?0:1].push((x.DLR===x.real?1:-1)*Math.abs(x.move))}console.log("DLR da solo |",st(S[0])," · ",st(S[1]));
// dove togliere il DLR cambia il verso
const L0=load(0),L1=load(0.75);const C=[[],[]],C0=[[],[]];for(const x of d){const a=L1.leggi(x),b=L0.leggi(x);if(!a||!a.dir||!b||!b.dir||a.dir===b.dir)continue;const p=x.date<"2024"?0:1;C[p].push((a.dir===x.real?1:-1)*Math.abs(x.move));C0[p].push((b.dir===x.real?1:-1)*Math.abs(x.move))}
console.log("carte dove il verso cambia: col DLR |",st(C[0])," · ",st(C[1]));console.log("                           senza DLR |",st(C0[0])," · ",st(C0[1]));
