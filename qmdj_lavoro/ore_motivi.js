// S92: tutte le forme di qmdj_ore.js con i motivi, ora per ora, per un cross e una data. Uso: node qmdj_lavoro/ore_motivi.js CROSS AAAA-MM-GG [forma1,forma2]
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const Q=require('/home/claude/trading/qmdj.js'), QO=require('/home/claude/trading/qmdj_ore.js'), fs=require('fs'), BR='子丑寅卯辰巳午未申酉戌亥';
const [cr,d,sel]=process.argv.slice(2); const H=JSON.parse(fs.readFileSync(__dirname+'/../full1h.json')).crosses[cr];
const B={}; for(const b of H) if(b.t.startsWith(d)) B[+b.t.slice(11,13)]=b;
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const seed=parseInt(f3(B[0].o),10), p=d.split('-').map(Number), c=Q.oraria(Date.UTC(p[0],p[1]-1,p[2]),BR[((seed-1)%12+12)%12]); const pip=cr.includes('JPY')?0.01:0.0001;
console.log(cr,d,'seme',seed,'carta',c.pilastro,'mese',c.mese,'giorno',c.giorno);
const O=QO.ore(c,null), S=sel?sel.split(','):null;
for(let i=1;i<=9;i++){ const o=O[i]; if(!o) continue; const h=2*i-1, m=(B[h]&&B[h+1])?Math.round((B[h+1].c-B[h].o)/pip):'?';
  const k=Object.keys(o).filter(k=>o[k]===true&&(!S||S.includes(k))); if(S&&!k.length) continue;
  console.log(' ',o.pilastro,h+'-'+(h+2),'pip(su)',m,'|',k.join(' '),'|',k.map(x=>o[x+'Motivo']).filter(Boolean).join(' / ')); }
