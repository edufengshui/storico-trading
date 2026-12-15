// Edu 15/12/2026 (USDCAD 25/11): "Se Brother controlla Wealth nel proprio campo non puo' vincere". Brother = elemento dello stelo del giorno, Wealth = elemento che lo stelo controlla.
const {leggi}=require('./messaggio_controlla_campione.js'),fs=require('fs');
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)};
const E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},S={甲:'L',乙:'L',丙:'F',丁:'F',戊:'T',己:'T',庚:'M',辛:'M',壬:'A',癸:'A'};
const bw=(z,i)=>{const b=S[z.g[0]],e=[z.L[i],z.L[i+1]].map(x=>E[x.replace('(V)','')]);return e.includes(b)&&e.includes(C[b])};
const riga=(d,seed,trend,real,m,cr)=>{const z=leggi(d,seed);if(!z||(z.L[0]===z.L[2]&&z.L[1]===z.L[3]))return null;return{d,cr,z,m,trend,osp:bw(z,0),casa:bw(z,2),vero:real===trend?'segue':'non'}};
const V=[],A=[];
for(const d in R){if(d>='2026-12-15')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const r=riga(d,x.seed,x.trend,mv>0?'LONG':'SHORT',Math.abs(mv),x.cross);if(r)V.push(r);}}
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const r=riga(x.date,f3(op),x.trend,x.real,Math.abs(x.move),x.cross);if(r)A.push(r);}
for(const t of V.filter(t=>t.osp||t.casa))console.log(t.d,t.cr,t.z.g,t.z.mb,t.z.hb,'|',t.z.L.slice(0,2).join(' '),'|',t.z.L.slice(2).join(' '),'| msg',t.z.M.join(' '),'|',t.osp?'OSPITE':'',t.casa?'CASA':'','| metodo',t.z.r23,'| vero',t.vero,t.m.toFixed(0),t.osp&&t.casa?'':(t.osp?'non':'segue')===t.vero?'CON EDU':'CONTRO');
const q=(T,n,f,v)=>{const a=T.filter(f);console.log(n.padEnd(40),a.filter(t=>t.vero===v).length+'/'+a.length,a.length?(100*a.filter(t=>t.vero===v).length/a.length).toFixed(0)+'%':'')};
for(const [n,T] of [['VIVO',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){q(T,n+' ospite B-W -> non segue',t=>t.osp&&!t.casa,'non');q(T,n+' casa B-W -> segue',t=>t.casa&&!t.osp,'segue');
 const reg=t=>t.osp&&!t.casa?'non':t.casa&&!t.osp?'segue':t.z.r23;const a=T.filter(t=>t.z.r23!=='pari'),w=k=>(100*a.filter(t=>k(t)===t.vero).length/a.length).toFixed(1)+'%';console.log(n,'metodo',w(t=>t.z.r23),'-> con la regola di Edu',w(reg),'su',a.length);}
