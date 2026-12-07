// S101: il triangolo sulle ORE. Giorno che si apre dentro un triangolo (definizione di triangolo.js): alla prima barra oraria che chiude
// oltre una linea di SOGLIA giornate si entra nel verso della rottura; si conta fino alle 21 GMT dello stesso giorno e del giorno dopo.
const fs=require('fs');const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));
const W=60,LATO=8,STR=0.6,PUNTA=15,SOGLIA=+process.env.SOGLIA||0.1;const med=a=>{const x=a.slice().sort((p,q)=>p-q);return x[Math.floor(x.length/2)];};
function lato(v,sotto,da,n){const h=[];for(let j=da;j<n;j++){while(h.length>=2){const p=h[h.length-2],q=h[h.length-1],x=(v[q]-v[p])*(j-p)-(v[j]-v[p])*(q-p);if(sotto?x>=0:x<=0)h.pop();else break;}h.push(j);}
  for(let k=h.length-1;k>=1;k--)if(h[k]-h[k-1]>=LATO&&h[k]<=n-2)return{a:h[k-1],b:h[k],m:(v[h[k]]-v[h[k-1]])/(h[k]-h[k-1])};return null;}
const T={};const add=(k,per,o)=>{const r=(T[k]||(T[k]=[{n:0},{n:0}]))[per];r.n++;for(const f in o)r[f]=(r[f]||0)+o[f];};
for(const c in M){const by={};for(const b of M[c]){const d=b.t.slice(0,10),h=+b.t.slice(11,13);if(h>21)continue;const g=by[d]||(by[d]={d,h:-1e9,l:1e9,B:[]});g.B.push(b);g.h=Math.max(g.h,b.h??-1e9,b.o,b.c);g.l=Math.min(g.l,b.l??1e9,b.o,b.c);if(h===0)g.o=b.o;if(h===21)g.c=b.c;}
  const A=Object.values(by).filter(g=>g.o!=null&&g.c!=null&&![0,6].includes(new Date(g.d+'T12:00:00Z').getUTCDay())).sort((a,b)=>a.d<b.d?-1:1);
  const HI=A.map(g=>g.h),LO=A.map(g=>g.l),C=A.map(g=>g.c),pip=/JPY$/.test(c)?100:10000;
  for(let n=W+40;n<A.length-1;n++){const u=med(A.slice(n-40,n).map(g=>g.h-g.l)),S=lato(LO,true,n-W,n),R=lato(HI,false,n-W,n);if(!S||!R)continue;
    const sup=LO[S.a]+S.m*(n-S.a),res=HI[R.a]+R.m*(n-R.a),j0=Math.max(S.a,R.a),w0=(HI[R.a]+R.m*(j0-R.a))-(LO[S.a]+S.m*(j0-S.a)),w1=res-sup,conv=S.m-R.m;
    if(!(conv>0&&w0>0&&w1>0&&w1<STR*w0&&w1/conv<=PUNTA&&A[n].o<res&&A[n].o>sup))continue;
    const per=A[n].d<'2024'?0:1;let e=null;for(const b of A[n].B){const h=+b.t.slice(11,13);if(h>=19)break;if(b.c>res+SOGLIA*u){e={d:1,p:b.c,h};break;}if(b.c<sup-SOGLIA*u){e={d:-1,p:b.c,h};break;}}
    add('giorni aperti dentro un triangolo',per,{});if(!e)continue;
    const p0=e.d*(A[n].c-e.p)*pip,p1=e.d*(A[n+1].c-e.p)*pip,forma=S.m>0&&R.m<0?'simmetrico':'le due linee nello stesso verso';
    const o={ok0:p0>0?1:0,p0,ok1:p1>0?1:0,p1};
    for(const k of['ROTTURA in giornata (tutte)','ROTTURA '+forma,'ROTTURA triangolo '+(w1<1.5*u?'stretto':'largo'),'ROTTURA '+(e.h<7?'ore 00-06':e.h<13?'ore 07-12':'ore 13-18')+' GMT'])add(k,per,o);}}
console.log('casi | vince fino alle 21 (pip medi) | vince fino alle 21 del giorno dopo (pip medi)   — prima del 2024 · dal 2024');
for(const k of Object.keys(T).sort())console.log(k.padEnd(44),T[k].map(r=>String(r.n).padStart(5)+(r.p0!=null?' | '+(100*r.ok0/r.n).toFixed(0)+'% ('+(r.p0/r.n).toFixed(1)+') | '+(100*r.ok1/r.n).toFixed(0)+'% ('+(r.p1/r.n).toFixed(1)+')':'')).join('  ·  '));
