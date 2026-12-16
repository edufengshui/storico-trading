// Edu 16/12/2026, GBPUSD 03/12: "vedo il DB bloccato dalla combinazione, il DS invece funziona e Mao non e' vuoto causa clash del Seme. Inoltre l'acqua di
// mese e giorno fa da ponte con Shen" -> l'elemento fra Brothers e Wealth, portato da mese e/o giorno, trasforma il controllo in generazione: Brothers-Wealth non scatta.
const {metodo}=require('./metodo_s105.js'),fs=require('fs'),n=x=>x.replace('(V)','');
const E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},G={L:'F',F:'T',T:'M',M:'A',A:'L'},S={甲:'L',乙:'L',丙:'F',丁:'F',戊:'T',己:'T',庚:'M',辛:'M',壬:'A',癸:'A'};
const SEI=[['Zi','Chou'],['Yin','Hai'],['Mao','Xu'],['Chen','You'],['Si','Shen'],['Wu','Wei']],leg=(a,b)=>SEI.some(p=>p.includes(n(a))&&p.includes(n(b))&&n(a)!==n(b));
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};
for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A=[];
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const z=metodo(d,x.seed);if(z)V.push({...z,d,cr:x.cross,mv,vero:(mv>0)===(x.trend==='LONG')?'segue':'non'})}}
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(z)A.push({...z,d:x.date,vero:x.real===x.trend?'segue':'non'})}
// ponte: elemento Children dello stelo in mese (m) e/o giorno (g)
const po=t=>{const p=G[S[t.g[0]]],m=E[t.mb]===p,g=E[t.g.slice(1)]===p;return m&&g?2:m||g?1:0};
const pv=(a,w)=>{const k=a.filter(t=>t.vero===w).length;return k+' su '+a.length+' ('+(100*k/(a.length||1)).toFixed(0)+'%)'};
// metodo col ponte: dove c'e' ponte (min) la voce B-W cade; se l'altra squadra e' legata e questa no, vince questa, altrimenti campioni e flusso coi messaggi
const nuovo=(t,min)=>{if(t.esito==='salta'||t.bo===t.bc||po(t)<min)return t.esito;const i=t.bo?2:0,j=t.bo?0:2;if(leg(t.L[i],t.L[i+1])&&!leg(t.L[j],t.L[j+1]))return t.bo?'segue':'non';return t.rit?'non':t.r23};
const pa=x=>x==='segue'||x==='non';
for(const [nm,T] of [['vivo',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(t=>t.esito!=='salta'&&t.bo!==t.bc),w=k=>a.filter(t=>po(t)===k);
 const vin=q=>{const k=q.filter(t=>t.bo?t.vero==='segue':t.vero==='non').length;return k+' su '+q.length+' ('+(100*k/(q.length||1)).toFixed(0)+'%)'};
 console.log(nm,'la squadra con Brothers-Wealth VINCE: senza ponte',vin(w(0)),'| ponte di mese o giorno',vin(w(1)),'| di tutti e due',vin(w(2)));
 console.log('   ospite B-W + casa legata, segue: con ponte',pv(a.filter(t=>t.bo&&leg(t.L[2],t.L[3])&&!leg(t.L[0],t.L[1])&&po(t)>0),'segue'),'senza ponte',pv(a.filter(t=>t.bo&&leg(t.L[2],t.L[3])&&!leg(t.L[0],t.L[1])&&!po(t)),'segue'));
 const tot=f=>{const q=T.filter(t=>pa(f(t)));const k=q.filter(t=>f(t)===t.vero).length;return k+' su '+q.length+' ('+(100*k/q.length).toFixed(1)+'%)'};
 console.log('   metodo',tot(t=>t.esito),'| col ponte di mese O giorno',tot(t=>nuovo(t,1)),'| solo di tutti e due',tot(t=>nuovo(t,2)));
 if(nm==='vivo')for(const t of a)console.log('   ',t.d,t.cr,t.g,t.mb,'ponte',po(t),t.L.join(' '),t.bo?'ospite':'casa','dice',t.esito,'->',nuovo(t,1),'vero',t.vero,t.mv.toFixed(0))}
