// 16/12/2026, ipotesi di Claude da USDCAD 26/11: un generale del mese (per Edu sempre timely e forte) non si fa controllare dal compagno: e' lui il campione della squadra.
process.env.TRIGONI='2';const s=require('fs').readFileSync('/home/claude/storico-trading/dlr_lavoro/bw_energia_mese.js','utf8').replace(/'\.\/metodo/,"'/home/claude/storico-trading/dlr_lavoro/metodo").replace(/'\.\.\/reg/,"'/home/claude/storico-trading/reg");
const i=s.indexOf("for(const [nm,T] of [['vivo'");
const pre=s.slice(0,i);
eval(pre.replace(/const /g,'var ')+`
for(const [nm,T] of [['vivo',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(t=>t.esito!=='salta');const p=(q,f)=>q.filter(f).length+'/'+q.length;
 const GI={...G};const st=b=>E[b],sc=(x,y)=>x===y?null:(C[x]===y||GI[y]===x)?1:(C[y]===x||GI[x]===y)?0:null;
 const inO=t=>t.L.slice(0,2).map(n).includes(t.gm),inC=t=>t.L.slice(2).map(n).includes(t.gm);const comp=t=>{const i=inO(t)?0:2;const l=[n(t.L[i]),n(t.L[i+1])];return l.find(b=>b!==t.gm)};
 const uno=a.filter(t=>t.gm&&inO(t)!==inC(t));console.log(nm,'squadra col generale del mese vince',p(uno,t=>t.vero===(inO(t)?'segue':'non')));
 const q=uno.filter(t=>comp(t)&&C[E[comp(t)]]===E[t.gm]);console.log('   generale controllato dal compagno, la sua squadra vince',p(q,t=>t.vero===(inO(t)?'segue':'non')));
 const v=q.map(t=>{const cg=inO(t)?t.gm:t.cg,ch=inC(t)?t.gm:t.ch,r=sc(E[cg],E[ch]);return{t,r:r===null?'pari':r?'segue':'non'}}).filter(x=>pa(x.r));console.log('   col generale campione, giusta',p(v,x=>x.r===x.t.vero),'| metodo sulle stesse',p(v.filter(x=>pa(x.t.esito)),x=>x.t.esito===x.t.vero));
 if(nm==='vivo')for(const x of v)console.log('    ',x.t.d,x.t.cr,x.t.L.join(' '),'msg',x.t.M.join(' '),'gm',x.t.gm,'nuova',x.r,'metodo',x.t.esito,'vero',x.t.vero,x.t.mv.toFixed(0))
}`);
