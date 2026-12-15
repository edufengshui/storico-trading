// Stesso giorno, stessa carta DLR (stesso ramo dell'ora dal seme), trend EMA opposti: seguono tutti e due il trend, o vanno nello stesso verso?
// Confronto: coppie dello stesso giorno coi trend opposti ma carta diversa (toglie l'effetto del dollaro, cross per cross).
const fs=require('fs');const D=JSON.parse(fs.readFileSync('/tmp/dump.json'));const H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json'));const h=H.crosses||H;
const o={};for(const c in h)for(const b of h[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)};
console.log('campi',JSON.stringify(D[D.length-1]).slice(0,400));
const g={};for(const x of D){const T=String(x.trend||x.ema||'').toUpperCase();const t=/UP|LONG/.test(T)?1:/DOWN|SHORT/.test(T)?-1:0;const op=o[x.cross+'|'+x.date];if(!t||!op||Math.abs(x.move)<10||!x.real)continue;(g[x.date]=g[x.date]||[]).push({c:x.cross,t,v:x.real=='LONG'?1:-1,b:(f3(op)-1)%12});}
const P={};for(const d in g){const a=g[d];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const x=a[i],y=a[j];if(x.t==y.t)continue;const per=d<'2024'?'prima':'dal2024';const k=[x.c,y.c].sort().join('/');const p=((P[per]=P[per]||{})[k]=P[per][k]||{s:[0,0],n:[0,0]});const z=x.b==y.b?p.s:p.n;z[0]++;if(x.v!=y.v)z[1]++;}}
for(const per in P){let n=0,s=0,e=0;for(const k in P[per]){const p=P[per][k];n+=p.s[0];s+=p.s[1];e+=p.n[0]?p.s[0]*p.n[1]/p.n[0]:0;}console.log(per,'coppie stessa carta, trend opposti',n,'| versi opposti (stessa risposta rispetto al trend)',(100*s/n).toFixed(1)+'%','| atteso con carte diverse',(100*e/n).toFixed(1)+'%');}
console.log(g['2026-12-14']);
