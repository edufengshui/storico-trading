// Edu 15/12/2026: "E' una carta fu yin, di solito segue e basta. Puoi controllare?"
const {metodo}=require('./metodo_s105.js'),fs=require('fs');const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},A=[],T=[],V=[];
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(!z)continue;const t={d:x.date,c:x.cross,z,s:x.real===x.trend,m:Math.abs(x.move),t:x.trend};T.push(t);if(z.fu)A.push(t);}
for(const d in R){if(d>='2026-12-15'||d<='2026-10-16')continue;for(const x of R[d]){const z=metodo(d,x.seed);if(!z.fu)continue;const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);console.log('dopo il 16/10:',d,x.cross,mv.toFixed(0))}}
const r=(n,a)=>a.length&&console.log(n.padEnd(34),'segue',a.filter(t=>t.s).length+'/'+a.length,(100*a.filter(t=>t.s).length/a.length).toFixed(0)+'%','pip',a.reduce((q,t)=>q+(t.s?t.m:-t.m),0).toFixed(0),'| giorni',new Set(a.map(t=>t.d)).size);
r('tutte le carte',T);r('FU YIN tutte',A);for(const y of ['2020','2021','2022','2023','2024','2025','2026'])r('  '+y,A.filter(t=>t.d.startsWith(y)));
for(const m of [25,50,80])r('Fu Yin da '+m+' pip',A.filter(t=>t.m>=m));
r('stelo yang',A.filter(t=>'甲丙戊庚壬'.includes(t.z.g[0])));r('stelo yin',A.filter(t=>'乙丁己辛癸'.includes(t.z.g[0])));r('squadre identiche',A.filter(t=>t.z.id));r('squadre diverse',A.filter(t=>!t.z.id));
r('metodo dice non segue',A.filter(t=>t.z.esito==='non'));r('metodo dice segue',A.filter(t=>t.z.esito==='segue'));
for(const c of [...new Set(A.map(t=>t.c))])r('  '+c,A.filter(t=>t.c===c));
const g=A.filter(t=>t.z.g==='己You');r('stesso giorno Ji You',g);
// "niente cambia" = ripete il verso della giornata prima, o degli ultimi 5 giorni
const G={};for(const c in H){const g={};for(const b of H[c]){const k=b.t.slice(0,10),h=+b.t.slice(11,13);if(h>21)continue;(g[k]=g[k]||{o:b.o}).c=b.c;}G[c]={g,k:Object.keys(g).filter(k=>{const w=new Date(k+'T00:00Z').getUTCDay();return w>0&&w<6}).sort()};}
for(const [n,a] of [['tutte',T],['FU YIN',A]]){for(const q of [1,5]){let s=0,k=0;for(const t of a){const z=G[t.c],i=z.k.indexOf(t.d);if(i<q)continue;const pr=z.g[z.k[i-1]].c-z.g[z.k[i-q]].o,real=(t.t==='LONG')===t.s;if(!pr)continue;k++;if((pr>0)===real)s++;}console.log(n,'ripete gli ultimi',q,'giorni',s+'/'+k,(100*s/k).toFixed(0)+'%');}}
