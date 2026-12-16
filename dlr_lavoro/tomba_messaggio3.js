// Ipotesi di Claude (16/12/2026, da GBPUSD 30/11 e 03/12): il 3o messaggio che e' la TOMBA di un ramo non di stagione lo seppellisce.
// A: il 2o messaggio sepolto non abbatte il campione. B: in piu' un giocatore sepolto non controlla il Wealth (Brothers-Wealth) e un campione vincente sepolto perde.
// uso: node dlr_lavoro/tomba_messaggio3.js   (servono /tmp/dump.json e /tmp/storia/orario_live.json)
const {metodo}=require('./metodo_s105.js'),fs=require('fs');
const E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},TB={M:'Chou',A:'Chen',L:'Wei',F:'Xu'},
 ST={L:['Yin','Mao','Chen'],F:['Si','Wu','Wei'],M:['Shen','You','Xu'],A:['Hai','Zi','Chou']},n=x=>x.replace('(V)','');
const gira=x=>x==='segue'?'non':'segue';
function prova(z){const s=(b)=>{b=n(b);return TB[E[b]]===n(z.M[2])&&!ST[E[b]].includes(z.mb)&&!z.M[2].includes('(V)')};
 const r={A:z.esito,B:z.esito,ta:false,tb:false};if(z.esito!=='segue'&&z.esito!=='non')return r;
 const w0=z.base==='segue'?z.cg:z.base==='non'?z.ch:null;
 const soloDue=z.abb&&!z.bo===!z.bc&&!z.M[1].includes('(V)')&&C[E[n(z.M[1])]]===E[w0]&&!(!z.M[2].includes('(V)')&&C[E[n(z.M[2])]]===E[w0]);
 if(soloDue&&s(z.M[1])&&!z.rit){r.ta=true;r.A=r.B=z.base}
 const wc=r.B==='segue'?z.cg:z.ch,lc=r.B==='segue'?z.ch:z.cg;r.tb=!!wc&&s(wc)&&!(lc&&s(lc));if(r.tb)r.B=gira(r.B);
 return r}
module.exports={prova};
if(require.main===module){const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};
 for(const c in H)for(const b of H[c]){const k=c+'|'+(b.t||'').slice(0,10);if(b.t&&!(k in o))o[k]=b.o}
 const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A=[];
 for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const z=metodo(d,x.seed);if(z)V.push({...z,p:prova(z),d,cr:x.cross,mv,vero:(mv>0)===(x.trend==='LONG')?'segue':'non'})}}
 for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(z)A.push({...z,p:prova(z),d:x.date,cr:x.cross,mv:x.move,vero:x.real===x.trend?'segue':'non'})}
 const pc=(a,f)=>a.filter(f).length+' su '+a.length+' ('+(100*a.filter(f).length/(a.length||1)).toFixed(0)+'%)',pa=t=>/segue|non/.test(t.esito);
 for(const [nm,T] of [['VIVO fino 14/12',V.filter(t=>t.d<'2026-12-15')],['15/12',V.filter(t=>t.d==='2026-12-15')],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(pa);
  console.log(nm.padEnd(16),'metodo',pc(a,t=>t.esito===t.vero),'| A',pc(a,t=>t.p.A===t.vero),'| B',pc(a,t=>t.p.B===t.vero),'| carte con A: giusta A',pc(a.filter(t=>t.p.ta),t=>t.p.A===t.vero),'| campione vincente sepolto, perde',pc(a.filter(t=>t.p.tb),t=>t.p.B===t.vero))}
 for(const t of V.filter(t=>t.p.ta||t.p.tb))console.log(t.d,t.cr,t.g,t.mb,t.hb,'|',t.L.join(' '),'| msg',t.M.join(' '),'| camp',t.cg,t.ch,'| dice',t.esito,'A',t.p.A,'B',t.p.B,t.p.ta?'(2o sepolto)':'',t.p.tb?'(campione sepolto)':'','| vero',t.vero,t.mv.toFixed(0))}
