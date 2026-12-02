// S91 (02/12/2026). Due cross con la STESSA carta nello stesso giorno (stesso ramo del seme) e lo STESSO trend: quante volte l'esito e' opposto?
// Nata da EURJPY e GBPUSD 09/12/2025 (carta Geng Zi, trend LONG tutti e due: GBPUSD 28 contro, EURJPY 99 con).
// Uso: NODE_PATH=node_modules node qmdj_lavoro/stessa_carta.js [soglia pip, default 10]   (base /tmp/dump.json)
const fs=require('fs'), H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const op={}; for(const c in H) for(const b of H[c]) if(b.t.slice(11,13)==='00') op[c+'|'+b.t.slice(0,10)]=b.o;
const S=+process.argv[2]||10, G={}; for(const x of D){ const o=op[x.cross+'|'+x.date]; if(!o||x.move<S) continue; const seed=parseInt(f3(o),10); if(!seed) continue; (G[x.date+'|'+((seed-1)%12)]||(G[x.date+'|'+((seed-1)%12)]=[])).push(x); }
const R={prima:[0,0,0,0],dopo:[0,0,0,0]};
for(const k in G){ const a=G[k]; for(let i=0;i<a.length;i++) for(let j=i+1;j<a.length;j++){ const r=R[a[i].date<'2024'?'prima':'dopo'], st=a[i].trend===a[j].trend, se=(a[i].real===a[i].trend)===(a[j].real===a[j].trend); r[st?(se?0:1):(se?2:3)]++; } }
for(const p in R){ const r=R[p]; console.log(p,'| stesso trend:',r[0]+r[1],'coppie, esito opposto (uno segue, l\'altro no)',(100*r[1]/(r[0]+r[1])).toFixed(0)+'%','| trend opposto:',r[2]+r[3],'coppie, uno segue e l\'altro no',(100*r[3]/(r[2]+r[3])).toFixed(0)+'%'); }
