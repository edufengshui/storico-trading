// S101 (Edu 07/12/2026: "sono trend lines di periodi diversi, per esempio giorno vs settimana o giorno vs ora"). Triangolo fra una linea
// del periodo LUNGO e una del periodo CORTO che convergono. DEFINIZIONE DI CLAUDE: ogni linea = ultimo lato lungo del guscio sopra i
// massimi (o sotto i minimi) delle barre di quel periodo, coi punti messi all'ora vera del massimo/minimo. Periodo ora: ultime 240 ore,
// lato di 24+ ore. Giorno: ultimi 60 giorni, lato di 8+ giorni. Settimana: ultime 40 settimane, lato di 4+ settimane.
// Triangolo all'apertura del giorno: linea alta di un periodo e linea bassa dell'altro, prezzo in mezzo, convergono, punta entro PUNTA.
// Rottura: prima barra oraria (00-18 GMT) che chiude oltre una linea di SOGLIA giornate; si entra nel verso e si conta fino alle 21 e
// fino alle 21 del giorno dopo.
const fs=require('fs');const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));const SOGLIA=+process.env.SOGLIA||0.1;
const med=a=>{const x=a.slice().sort((p,q)=>p-q);return x[Math.floor(x.length/2)];};
function lato(P,sotto,minLato){ // P = [{x,v}] in ordine; ritorna la retta dell'ultimo lato lungo
  const h=[];for(let j=0;j<P.length;j++){while(h.length>=2){const p=P[h[h.length-2]],q=P[h[h.length-1]],r=P[j],x=(q.v-p.v)*(r.x-p.x)-(r.v-p.v)*(q.x-p.x);if(sotto?x>=0:x<=0)h.pop();else break;}h.push(j);}
  for(let k=h.length-1;k>=1;k--)if(h[k]-h[k-1]>=minLato){const a=P[h[k-1]],b=P[h[k]];return{x0:a.x,v0:a.v,m:(b.v-a.v)/(b.x-a.x),xb:b.x};}return null;}
const T={};const add=(k,per,o)=>{const r=(T[k]||(T[k]=[{n:0},{n:0}]))[per];r.n++;for(const f in o)r[f]=(r[f]||0)+o[f];};const oggi=[];
const sett=d=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()-((t.getUTCDay()+6)%7));return t.toISOString().slice(0,10);};
for(const c in M){const B=M[c],pip=/JPY$/.test(c)?100:10000,cif=pip===100?3:5;
  const H=B.map((b,i)=>({x:i,h:Math.max(b.h??-1e9,b.o,b.c),l:Math.min(b.l??1e9,b.o,b.c),d:b.t.slice(0,10),hh:+b.t.slice(11,13),c:b.c,o:b.o}));
  const ragg=(key)=>{const o=[];let cur=null;for(const b of H){const k=key(b);if(!cur||cur.k!==k){cur={k,xh:b.x,h:b.h,xl:b.x,l:b.l,xe:b.x};o.push(cur);}if(b.h>cur.h){cur.h=b.h;cur.xh=b.x;}if(b.l<cur.l){cur.l=b.l;cur.xl=b.x;}cur.xe=b.x;}return o;};
  const Dy=ragg(b=>b.d).filter(g=>![0,6].includes(new Date(g.k+'T12:00:00Z').getUTCDay())),Wk=ragg(b=>sett(b.d));
  // giorni di mercato con barra 00 e 21
  const giorni=[];{let m={};for(const b of H){(m[b.d]=m[b.d]||{d:b.d,B:[]}).B.push(b);}for(const d of Object.keys(m).sort()){const g=m[d];if([0,6].includes(new Date(d+'T12:00:00Z').getUTCDay()))continue;g.b0=g.B.find(b=>b.hh===0);g.b21=g.B.find(b=>b.hh===21);if(g.b0&&g.b21)giorni.push(g);}}
  const linee=(x0)=>{ // tutte le linee note prima di x0
    const hP=H.slice(Math.max(0,x0-240),x0),dP=Dy.filter(g=>g.xe<x0).slice(-60),wP=Wk.filter(g=>g.xe<x0).slice(-40);
    return{ora:{su:lato(hP.map(b=>({x:b.x,v:b.h})),false,24),giu:lato(hP.map(b=>({x:b.x,v:b.l})),true,24)},
      giorno:{su:lato(dP.map(g=>({x:g.xh,v:g.h})),false,8),giu:lato(dP.map(g=>({x:g.xl,v:g.l})),true,8)},
      settimana:{su:lato(wP.map(g=>({x:g.xh,v:g.h})),false,4),giu:lato(wP.map(g=>({x:g.xl,v:g.l})),true,4)},dP};};
  const val=(L,x)=>L.v0+L.m*(x-L.x0);
  const COPPIE=[['giorno','ora',72],['settimana','giorno',345],['settimana','ora',72]];
  const trova=(Ln,x0,p0,u)=>{const out=[];for(const[lu,co,punta]of COPPIE)for(const[a,b]of[[lu,co],[co,lu]]){const R=Ln[a].su,S=Ln[b].giu;if(!R||!S)continue;const w=val(R,x0)-val(S,x0),conv=S.m-R.m;
      if(w>0&&conv>0&&w/conv<=punta&&w<4*u&&p0<val(R,x0)&&p0>val(S,x0))out.push({nome:lu+' contro '+co,R,S,altoDi:a,bassoDi:b,lungo:lu,w,punta:w/conv});}return out;};
  for(let n=60;n<=giorni.length;n++){const ult=n===giorni.length;const g=ult?null:giorni[n],x0=ult?H.length:g.b0.x;const Ln=linee(x0),u=med(Ln.dP.slice(-40).map(d=>d.h-d.l));if(!u)continue;
    const p0=ult?H[H.length-1].c:g.b0.o,tri=trova(Ln,x0,p0,u);
    if(ult){oggi.push(c+': '+(tri.length?tri.map(t=>t.nome+' — linea alta ('+t.altoDi+') '+val(t.R,x0).toFixed(cif)+', linea bassa ('+t.bassoDi+') '+val(t.S,x0).toFixed(cif)+', larga '+(t.w/u).toFixed(1)+' giornate, punta fra '+Math.round(t.punta)+' ore').join(' | '):'niente'));break;}
    if(g.d<'2020-06')continue;const per=g.d<'2024'?0:1,gd=giorni[n+1];if(!gd)continue;
    for(const t of tri){add(t.nome+': giorni aperti dentro il triangolo',per,{});let e=null;
      for(const b of g.B){if(b.hh>18)break;if(b.c>val(t.R,b.x)+SOGLIA*u){e={d:1,p:b.c,rotta:t.altoDi};break;}if(b.c<val(t.S,b.x)-SOGLIA*u){e={d:-1,p:b.c,rotta:t.bassoDi};break;}}
      if(!e)continue;const p0=e.d*(g.b21.c-e.p)*pip,p1=e.d*(gd.b21.c-e.p)*pip,o={ok0:p0>0?1:0,p0,ok1:p1>0?1:0,p1};
      add(t.nome+': ROTTURA (tutte)',per,o);add(t.nome+': ROTTURA della linea del periodo '+(e.rotta===t.lungo?'LUNGO':'CORTO'),per,o);
      add(t.nome+': ROTTURA triangolo '+(t.w<1.5*u?'stretto (sotto 1,5 giornate)':'largo'),per,o);}}}
console.log('casi | vince fino alle 21 (pip medi) | vince fino alle 21 del giorno dopo (pip medi)   — prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort())console.log(k.padEnd(66),T[k].map(r=>String(r.n).padStart(5)+(r.p0!=null?' | '+(100*r.ok0/r.n).toFixed(0)+'% ('+(r.p0/r.n).toFixed(1)+') | '+(100*r.ok1/r.n).toFixed(0)+'% ('+(r.p1/r.n).toFixed(1)+')':'')).join('  ·  '));
console.log('\nOGGI:\n'+oggi.join('\n'));
