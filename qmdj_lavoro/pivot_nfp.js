// S99: giorni del dato USA sul lavoro (primo venerdi' del mese), cross col dollaro. Per ogni trade (Lio, o trend con TRADE=trend):
// cosa fa il cross nell'ora del dato (2 barre) e dall'ora alle 21, rispetto al trade; e cosa prevede il software (ora segnata contro = ribalta).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses, D=JSON.parse(fs.readFileSync('/tmp/dump.json')).filter(x=>x.trend&&x.real);
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const idx={}; for(const c in H) for(const b of H[c]) ((idx[c+'|'+b.t.slice(0,10)])||(idx[c+'|'+b.t.slice(0,10)]={}))[+b.t.slice(11,13)]=b;
const dst=d=>{const y=+d.slice(0,4); const s=new Date(Date.UTC(y,2,1)); s.setUTCDate(1+((7-s.getUTCDay())%7)+7); const e=new Date(Date.UTC(y,10,1)); e.setUTCDate(1+((7-e.getUTCDay())%7)); const t=new Date(d+'T12:00:00Z'); return t>=s&&t<e;};
const TR=process.env.TRADE||'lio', SO=+(process.env.SOGLIA||25), out=[]; const T={};
const add=(k,p)=>{const r=T[k]||(T[k]={n:0,ok:0,pip:0}); r.n++; if(p>0) r.ok++; r.pip+=p;};
for(const x of D){ const g=new Date(x.date+'T12:00:00Z'); if(g.getUTCDay()!==5||g.getUTCDate()>7) continue; if(!x.cross.includes('USD')) continue;
  const dir=TR==='lio'?x.liDir:x.trend; if(dir!=='LONG'&&dir!=='SHORT') continue;
  const B=idx[x.cross+'|'+x.date]; if(!B||!B[0]||!B[21]) continue; const seed=parseInt(f3(B[0].o),10); if(!seed) continue;
  const h=dst(x.date)?11:13; if(!B[h]||!B[h+1]) continue;
  const p=x.date.split('-').map(Number); let c; try{ c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); }catch(e){continue;} if(!c) continue;
  const oc=(Q.oreCarta(c,x.trend)||[]).find(o=>o.ora_gmt===h), prev=oc&&oc.dir!==dir?'ribalta':'resta';
  const pip=x.cross.includes('JPY')?0.01:0.0001, s=dir==='LONG'?1:-1, ora=Math.round(s*(B[h+1].c-B[h].o)/pip), fine=Math.round(s*(B[21].c-B[h].o)/pip);
  add(prev+' (dall\'ora alle 21, tenendo il trade)',fine);
  const giro=ora<=-SO&&fine<=-SO*0.6;
  if(giro) add('GIRI FORTI: previsti '+(prev==='ribalta'?'SI':'NO'),-fine);
  if(giro||prev==='ribalta') out.push([x.date,x.cross,'seme '+seed,'trade '+dir,'trend '+x.trend,'ora '+ora,'fine '+fine,prev,giro?'GIRO':'',oc?oc.forme.join('|'):''].join(' · '));
}
for(const k in T) console.log(k.padEnd(48),T[k].n,(100*T[k].ok/T[k].n).toFixed(0)+'%',T[k].pip);
out.sort().forEach(l=>console.log(l));
