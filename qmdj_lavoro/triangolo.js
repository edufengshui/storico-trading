// S101 (07/12/2026, Edu: "la famosa configurazione a triangolo dove due trend lines di diversi periodi convergono e quando avviene il
// trend rompe con forza una delle due"). DEFINIZIONE DI CLAUDE: sul giornaliero (00-21 GMT), finestra di W giorni fino a ieri; linea alta
// = ultimo lato lungo (8+ giorni) del guscio sopra i massimi, linea bassa = ultimo lato lungo del guscio sotto i minimi; TRIANGOLO se le
// due linee convergono (la distanza oggi e' meno di STR della distanza all'inizio) e la punta arriva entro PUNTA giorni.
// ROTTURA = primo giorno che chiude oltre una linea di almeno 0,25 giornate. Si conta: quanto si muove il giorno della rottura, e se nei
// giorni dopo il prezzo prosegue nel verso della rottura.
const fs=require('fs');const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const W=+process.env.W||60,LATO=8,STR=+process.env.STR||0.6,PUNTA=+process.env.PUNTA||15;
const med=a=>{const x=a.slice().sort((p,q)=>p-q);return x[Math.floor(x.length/2)];};
function lato(v,sotto,da,n){const h=[];for(let j=da;j<n;j++){while(h.length>=2){const p=h[h.length-2],q=h[h.length-1],x=(v[q]-v[p])*(j-p)-(v[j]-v[p])*(q-p);if(sotto?x>=0:x<=0)h.pop();else break;}h.push(j);}
  for(let k=h.length-1;k>=1;k--)if(h[k]-h[k-1]>=LATO&&h[k]<=n-2)return{a:h[k-1],b:h[k],m:(v[h[k]]-v[h[k-1]])/(h[k]-h[k-1])};return null;}
const T={};const add=(k,per,o)=>{const r=(T[k]||(T[k]=[{n:0},{n:0}]))[per];r.n++;for(const f in o)r[f]=(r[f]||0)+o[f];};
const oggi=[];
for(const c in M){const by={};for(const b of M[c]){const d=b.t.slice(0,10),h=+b.t.slice(11,13);if(h>21)continue;const g=by[d]||(by[d]={d,h:-1e9,l:1e9});g.h=Math.max(g.h,b.h??-1e9,b.o,b.c);g.l=Math.min(g.l,b.l??1e9,b.o,b.c);if(h===0)g.o=b.o;if(h===21)g.c=b.c;}
  const A=Object.values(by).filter(g=>g.o!=null&&g.c!=null&&![0,6].includes(new Date(g.d+'T12:00:00Z').getUTCDay())).sort((a,b)=>a.d<b.d?-1:1);
  const HI=A.map(g=>g.h),LO=A.map(g=>g.l),C=A.map(g=>g.c),pip=/JPY$/.test(c)?100:10000;let aperto=false;
  for(let n=W+40;n<=A.length;n++){ // n = oggi (indice del giorno che si apre); dati fino a n-1
    const u=med(A.slice(n-40,n).map(g=>g.h-g.l)),S=lato(LO,true,n-W,n),R=lato(HI,false,n-W,n);let tri=null;
    if(S&&R){const sup=j=>LO[S.a]+S.m*(j-S.a),res=j=>HI[R.a]+R.m*(j-R.a),j0=Math.max(S.a,R.a),w0=res(j0)-sup(j0),w1=res(n)-sup(n),conv=S.m-R.m;
      if(conv>0&&w0>0&&w1>0&&w1<STR*w0&&w1/conv<=PUNTA&&C[n-1]<res(n-1)&&C[n-1]>sup(n-1))tri={sup,res,w1,punta:w1/conv,S,R,forma:S.m>0&&R.m<0?'simmetrico':S.m>0?'salgono tutte e due':R.m<0?'scendono tutte e due':'altro'};}
    if(n===A.length){if(tri)oggi.push(c+': TRIANGOLO oggi, linea alta '+tri.res(n).toFixed(pip===100?3:5)+' (dal '+A[tri.R.a].d+'), linea bassa '+tri.sup(n).toFixed(pip===100?3:5)+' (dal '+A[tri.S.a].d+'), largo '+(tri.w1/u).toFixed(1)+' giornate, punta fra '+tri.punta.toFixed(0)+' giorni, '+tri.forma);else oggi.push(c+': niente');break;}
    const per=A[n].d<'2024'?0:1,mov=Math.abs(A[n].c-A[n].o)/u;add('TUTTI I GIORNI',per,{mov});
    if(!tri){aperto=false;continue;}
    add('giorni dentro un triangolo',per,{mov});
    const su=A[n].c>tri.res(n)+0.25*u,giu=A[n].c<tri.sup(n)-0.25*u;if(!su&&!giu)continue;
    const d=su?1:-1,dopo=k=>A[n+k]?d*(A[n+k].c-A[n].c):null,o={mov,pr:d*(A[n].c-A[n].o)*pip};
    for(const k of[1,3,5]){const x=dopo(k);if(x!=null){o['n'+k]=1;o['ok'+k]=x>0?1:0;o['p'+k]=x*pip;}}
    add('ROTTURA (tutte)',per,o);add('ROTTURA '+tri.forma,per,o);add('ROTTURA punta entro '+(tri.punta<=5?'5 giorni':'6-15 giorni'),per,o);
    add('ROTTURA triangolo '+(tri.w1<1.5*u?'stretto (sotto 1,5 giornate)':'largo'),per,o);}}
console.log('prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort()){console.log(k.padEnd(48),T[k].map(r=>String(r.n).padStart(5)+' | movimento del giorno '+(r.mov/r.n).toFixed(2)+' giornate'+(r.n1?' | prosegue a 1 g '+(100*r.ok1/r.n1).toFixed(0)+'% ('+Math.round(r.p1/r.n1)+' pip) · a 3 g '+(100*r.ok3/r.n3).toFixed(0)+'% ('+Math.round(r.p3/r.n3)+') · a 5 g '+(100*r.ok5/r.n5).toFixed(0)+'% ('+Math.round(r.p5/r.n5)+')':'')).join('\n'+' '.repeat(46)+'· '));}
console.log('\nOGGI:\n'+oggi.join('\n'));
