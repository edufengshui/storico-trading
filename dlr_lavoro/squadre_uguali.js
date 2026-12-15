// Giorni in cui casa e ospite hanno le stesse due letture (Jia Yin, Ding Wei, Ji Wei, Geng Shen, Gui Chou): la casa tiene (non segue)?
const {leggi}=require('./messaggio_controlla_campione.js'),fs=require('fs');
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)};const T=[];
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const t=/UP|LONG/i.test(x.trend||x.ema||'')?'LONG':'SHORT';const z=leggi(x.date,f3(op));if(!z||z.L[0]!==z.L[2]||z.L[1]!==z.L[3])continue;T.push({g:z.g,d:x.date,non:x.real!==t,m:Math.abs(x.move)});}
const r=(n,f)=>{const a=T.filter(f);console.log(n,a.length,'carte,',new Set(a.map(t=>t.d)).size,'giorni, non segue',(100*a.filter(t=>t.non).length/a.length).toFixed(1)+'%','pip',a.reduce((s,t)=>s+(t.non?t.m:-t.m),0).toFixed(0))};
r('prima 2024',t=>t.d<'2024');r('dal 2024',t=>t.d>='2024');for(const g of new Set(T.map(t=>t.g)))r(g,t=>t.g===g);
