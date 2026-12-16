// Edu 16/12/2026, USDCAD 25/11: "e' il mese che fornisce energia quindi Hai brother controlla Wu Wealth nel trend"
// -> Brothers-Wealth vale secondo l'energia che il mese da' a Brothers. Classi: dal mese Brothers riceve (stesso elemento o generato), il mese e' il ponte (Children), e' Wealth, e' Ghost.
const {metodo}=require('./metodo_s105.js'),fs=require('fs'),n=x=>x.replace('(V)','');
const E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'},G={L:'F',F:'T',T:'M',M:'A',A:'L'},S={甲:'L',乙:'L',丙:'F',丁:'F',戊:'T',己:'T',庚:'M',辛:'M',壬:'A',癸:'A'};
const SEI=[['Zi','Chou'],['Yin','Hai'],['Mao','Xu'],['Chen','You'],['Si','Shen'],['Wu','Wei']],leg=(a,b)=>SEI.some(p=>p.includes(n(a))&&p.includes(n(b))&&n(a)!==n(b));
const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};
for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o}
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},V=[],A=[];
for(const d in R){if(d>='2026-12-16')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;const z=metodo(d,x.seed);if(z)V.push({...z,d,cr:x.cross,mv,vero:(mv>0)===(x.trend==='LONG')?'segue':'non'})}}
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;const z=metodo(x.date,f3(op));if(z)A.push({...z,d:x.date,vero:x.real===x.trend?'segue':'non'})}
const pa=x=>x==='segue'||x==='non';
const cl=t=>{const b=S[t.g[0]],m=E[t.mb];return m===b?'mese Brothers':G[m]===b?'mese genera Brothers':G[b]===m?'mese ponte':C[b]===m?'mese Wealth':'mese controlla Brothers'};
const forte=t=>/mese (Brothers|genera)/.test(cl(t)),lib=(t)=>leg(t.L[2],t.L[3])&&!leg(t.L[0],t.L[1]);
// nuovo: B-W vale solo se il mese da' energia a Brothers; altrimenti campioni, flusso e messaggi, poi ritirata (il resto del metodo non cambia)
const nuovo=(t,f)=>{if(t.esito==='salta'||t.bo===t.bc||f(t))return t.esito;if(t.bo&&lib(t))return 'segue';if(t.rit&&!(t.r==='non'&&t.any.some(i=>i>0)))return 'non';return t.r23};
for(const [nm,T] of [['vivo',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(t=>t.esito!=='salta'&&t.bo!==t.bc),o={};
 for(const t of a){const q=o[cl(t)]??=[0,0];q[1]++;if(t.bo?t.vero==='segue':t.vero==='non')q[0]++}console.log(nm,'la squadra B-W VINCE:',Object.entries(o).map(([k,v])=>k+' '+v[0]+'/'+v[1]).join(' | '));
 const tot=f=>{const q=T.filter(t=>pa(f(t)));const k=q.filter(t=>f(t)===t.vero).length;return k+' su '+q.length+' ('+(100*k/q.length).toFixed(1)+'%)'};
 const gir=a.filter(t=>nuovo(t,forte)!==t.esito&&pa(nuovo(t,forte)));console.log('   metodo',tot(t=>t.esito),'| B-W solo col mese che da\' energia',tot(t=>nuovo(t,forte)),'| B-W cade solo col mese ponte',tot(t=>nuovo(t,x=>cl(x)!=='mese ponte')),'| carte girate giuste',gir.filter(t=>nuovo(t,forte)===t.vero).length,'su',gir.length);
 if(nm==='vivo')for(const t of a)console.log('   ',t.d,t.cr,t.g,t.mb,cl(t),t.L.join(' '),t.bo?'ospite':'casa','dice',t.esito,'->',nuovo(t,forte),'vero',t.vero,t.mv.toFixed(0))}
