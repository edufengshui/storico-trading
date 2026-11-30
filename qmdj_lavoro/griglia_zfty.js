// 30/11/2026 (S83). Edu: "per me avrebbe piu' senso se [i corridori della griglia di partenza] fossero ZF e TY".
// Corridori = ZF (col trend) e TY (contro) nella carta qimen del giorno. Prove libere = gli ultimi N giorni dello stesso cross, a trend uguale.
// A) chi la CARTA dava favorito nelle prove (verdetto della bilancia);  B) chi ha VINTO le prove (il mercato ha seguito = ha vinto lo ZF);
// C) griglia: la bilancia di oggi + il vantaggio di partenza (somma dei margini delle prove);  D) la bilancia di oggi letta secondo chi ha vinto ieri.
// Base /tmp/dump.json. Uso: NODE_PATH=node_modules node qmdj_lavoro/griglia_zfty.js
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync('/home/claude/storico-trading/full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real).sort((a,b)=>a.date<b.date?-1:1);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const O={}; for(const c in H) for(const b of H[c]) if(b.t.slice(11,13)==='00') O[c+b.t.slice(0,10)]=b.o;
const R={}, add=(k,x,v)=>{const g=(R[k]=R[k]||[[0,0],[0,0]])[x.date<'2024'?0:1]; g[0]++; g[1]+=v;};
const byc={};
for(const x of D){ const o=O[x.cross+x.date]; if(o==null) continue; const seed=parseInt(f3(o),10), p=x.date.split('-').map(Number); let b;
  try{ b=Q.bilancia(Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]),x.trend); }catch(e){ continue; } if(!b) continue;
  const pro=x.trend==='LONG'?b.long:b.short, con=x.trend==='LONG'?b.short:b.long;
  x.m=pro-con; x.ok=x.real===x.trend?1:0; (byc[x.cross]=byc[x.cross]||[]).push(x); }
for(const c in byc){ const L=byc[c];
  for(let i=5;i<L.length;i++){ const x=L[i], P=L.slice(i-5,i); if(P.some(p=>p.trend!==x.trend)) continue;
    const fav=P.filter(p=>p.m>0).length, tyf=P.filter(p=>p.m<0).length, vin=P.filter(p=>p.ok).length, som=P.reduce((s,p)=>s+p.m,0), s3=P.slice(2).reduce((s,p)=>s+p.m,0);
    add('0 tutte le carte | il mercato segue',x,x.ok);
    add('A la carta dava favorito lo ZF '+(fav>=4?'4-5 volte su 5':fav>=2?'2-3 volte':'0-1 volte')+' | oggi segue',x,x.ok);
    add('A la carta dava favorito il TY '+(tyf>=4?'4-5 volte su 5':tyf>=2?'2-3 volte':'0-1 volte')+' | oggi segue',x,x.ok);
    add('A somma dei margini delle 5 prove '+(som>=4?'ZF avanti di 4+':som>=1?'ZF avanti 1-3':som>=-3?'pari o TY avanti 1-3':'TY avanti di 4+')+' | oggi segue',x,x.ok);
    if(x.m!==0){ const d=x.m>0?1:0;
      add('C0 bilancia di oggi da sola | giusta',x,d===x.ok?1:0);
      for(const [nome,v] of [['5 prove',som],['3 prove',s3],['ieri',L[i-1].m]]){
        const con=(v>0&&x.m>0)||(v<0&&x.m<0), dis=(v>0&&x.m<0)||(v<0&&x.m>0);
        add('C griglia ('+nome+') '+(con?'CONCORDE con oggi':dis?'CONTRARIA a oggi':'pari')+' | bilancia di oggi giusta',x,d===x.ok?1:0);
        const t=x.m+v/(nome==='5 prove'?5:nome==='3 prove'?3:1); if(t!==0) add('C oggi + media griglia ('+nome+') | giusta',x,(t>0?1:0)===x.ok?1:0); }
      add('D ieri ha vinto '+(L[i-1].ok?'lo ZF':'il TY')+', oggi la bilancia dice '+(d?'SEGUE':'NON segue')+' | giusta',x,d===x.ok?1:0);
      add('D lo ZF ha vinto '+(vin>=4?'4-5':vin>=2?'2-3':'0-1')+' prove su 5, oggi la bilancia dice '+(d?'SEGUE':'NON segue')+' | giusta',x,d===x.ok?1:0);
      // chi era favorito ieri E ha vinto ieri (corridore in forma) 
      const y=L[i-1]; if(y.m!==0){ const yfav=y.m>0?1:0; if(yfav===y.ok) add('E ieri il favorito ('+(yfav?'ZF':'TY')+') ha vinto; oggi la carta da\' favorito '+(d===yfav?'lo STESSO':'l\'ALTRO')+' | giusta',x,d===x.ok?1:0);
        else add('E ieri il favorito ('+(yfav?'ZF':'TY')+') ha perso; oggi la carta da\' favorito '+(d===yfav?'lo STESSO':'l\'ALTRO')+' | giusta',x,d===x.ok?1:0); } } } }
const f=g=>(g[0]?(100*g[1]/g[0]).toFixed(1):'-').padStart(5)+'% ('+String(g[0]).padStart(4)+')';
for(const k of Object.keys(R).sort()) console.log(k.padEnd(100),f(R[k][0]),'·',f(R[k][1]));
