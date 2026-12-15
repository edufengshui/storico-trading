process.env.ORASEME='0';
// Edu 15/12/2026 (USDCAD 10/11): Yin "non puo' vincere contro Zi perche' l'ora Shen lo clasha" -> il campione vincente, non vuoto, clashato dall'ora del seme non vince.
const {metodo}=require('./metodo_s105.js'),fs=require('fs');const D=JSON.parse(fs.readFileSync('/tmp/dump.json')),H=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')),R=require('../registro_live.json'),o={};for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);if(!(k in o))o[k]=b.o;}
const P='Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai'.split(' '),cl=(a,b)=>(P.indexOf(a)-P.indexOf(b)+12)%12===6;
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return +s.slice(0,Math.abs(p)<1?2:3)},T=[];
const add=(z,x)=>{if(!z||z.esito==='salta'||z.esito==='pari')return;const i=z.esito==='segue'?0:2,w=i?z.ch:z.cg;// campione di chi vince, o il compagno dello stesso elemento
 const pieno=[z.L[i],z.L[i+1]].includes(w);const c=pieno&&cl(w,z.hb);const giù=c?(z.esito==='segue'?'non':'segue'):z.esito;T.push({...x,z,w,c,ora:giù,via:z.bo!==z.bc?'Brothers-Wealth':z.abb?'messaggio':'letture'})};
for(const d in R){if(d>='2026-12-15')continue;for(const x of R[d]){const b=H[x.cross].filter(t=>t.t.startsWith(d)&&+t.t.slice(11,13)<=21);if(!b.length)continue;const mv=(b.at(-1).c-b[0].o)*(x.cross.includes('JPY')?100:1e4);if(Math.abs(mv)<10)continue;add(metodo(d,x.seed),{p:'VIVO',d,cr:x.cross,m:Math.abs(mv),v:(mv>0)===(x.trend==='LONG')?'segue':'non'});}}
for(const x of D){const op=o[x.cross+'|'+x.date];if(!op||!x.real||Math.abs(x.move)<10)continue;add(metodo(x.date,f3(op)),{p:x.date<'2024'?'prima 2024':'dal 2024',d:x.date,cr:x.cross,m:Math.abs(x.move),v:x.real===x.trend?'segue':'non'});}
const E={Zi:'A',Hai:'A',Yin:'L',Mao:'L',Si:'F',Wu:'F',Shen:'M',You:'M',Chen:'T',Xu:'T',Chou:'T',Wei:'T'},C={L:'T',T:'A',A:'F',F:'M',M:'L'};
// stretta: l'ora clasha E controlla il campione, come Shen con Yin
for(const t of T){t.forte=t.c&&C[E[t.z.hb]]===E[t.w];t.str=t.forte?t.ora:t.z.esito;}
const q=(a,f)=>a.length?`${a.filter(t=>f(t)===t.v).length}/${a.length} ${(100*a.filter(t=>f(t)===t.v).length/a.length).toFixed(1)}%`:'-';
for(const p of ['VIVO','prima 2024','dal 2024']){const a=T.filter(t=>t.p===p),g=a.filter(t=>t.c);console.log(p,'| senza',q(a,t=>t.z.esito),'| con la regola',q(a,t=>t.ora),'| carte col clash, giusta la regola',q(g,t=>t.ora),'| vince la casa',q(g.filter(t=>t.z.esito==='non'),t=>t.ora),'| vince l ospite',q(g.filter(t=>t.z.esito==='segue'),t=>t.ora),'| solo letture',q(g.filter(t=>t.via==='letture'),t=>t.ora));
 if(p==='VIVO')for(const t of g)console.log('  ',t.d,t.cr,t.z.g,t.z.mb,'ora',t.z.hb,'|',t.z.L.join(' '),'| msg',t.z.M.join(' '),'| campione',t.w,'| senza',t.z.esito,t.via,'| con',t.ora,'| vero',t.v,t.m.toFixed(0),t.ora===t.v?'OK':'NO');}

console.log('--- STRETTA: clasha e controlla');for(const p of ['VIVO','prima 2024','dal 2024']){const a=T.filter(t=>t.p===p),g=a.filter(t=>t.forte),r=a.filter(t=>t.c&&!t.forte);const nn=g.filter(t=>t.via!=='messaggio');console.log(p,'| senza',q(a,t=>t.z.esito),'| con',q(a,t=>t.str),'| carte toccate',q(g,t=>t.ora),'| di cui senza messaggio che decide',q(nn,t=>t.ora),'| clash senza controllo',q(r,t=>t.ora));}
