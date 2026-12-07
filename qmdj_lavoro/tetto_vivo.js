// S102: ricostruisce dal vivo (qmdj_live.json) lo stato del canale e il verdetto del qimen per ogni trade del registro, con l'esito della giornata.
// Serve per contare chi ha ragione al tetto fra Lio e qimen. Prima unire full1h.json e orario_live.json in /tmp/storia (vedi canale_conto.js).
global.window=global; const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const S='/home/claude/storico-trading', Q=require(S+'/qmdj.js'), fs=require('fs'), QR=require(S+'/qmdj_registro.js'), BR='子丑寅卯辰巳午未申酉戌亥';
const M=JSON.parse(fs.readFileSync('/tmp/storia/orario_live.json')), L=JSON.parse(fs.readFileSync(S+'/qmdj_live.json'));
const f3=p=>{const s=String(p).replace(/[^0-9]/g,'').replace(/^0+/,'');return s.slice(0,Math.abs(Number(p))<1?2:3);};
const bar=(c,d,h)=>(M[c]||[]).find(b=>b.t===d+' '+h+':00:00');
// tutti i cross di ogni giorno dal vivo, non solo i trade aperti: Lio dal registro se c'e'
const days=Object.keys(L).sort(), X=['EURUSD','GBPUSD','USDJPY','USDCHF','AUDUSD','USDCAD','NZDUSD','EURJPY','EURGBP'];
for(const day of days){ for(const t of L[day].trades){ const c=t.cross;
  const o=bar(c,day,'00'), cl=bar(c,day,'21'); const p=QR.contatorePip('/tmp/storia',c,day,t.trend);
  const st=p&&p.canale?p.canale.stato:'-'; const seed=o?parseInt(f3(o.o),10):null; const d=day.split('-').map(Number);
  let v='?', v0='?'; try{ const q=Q.oraria(Date.UTC(d[0],d[1]-1,d[2]),BR[((seed-1)%12+12)%12]);
    const ver=can=>{ q.pipZF=p.forza; q.pipTesto=p.testo; q.pipCanale=can&&p.canale?p.canale.stato:null; q.pipCanaleTesto=null; const b=Q.bilancia(q,t.trend); return !b||!b.dir?'muto':b.dir; };
    v=ver(true); v0=ver(false);}catch(e){}
  const pipf=c.includes('JPY')?100:10000; const real=o&&cl?(cl.c>o.o?'LONG':'SHORT'):'aperto', mv=o&&cl?Math.round(Math.abs(cl.c-o.o)*pipf):'';
  console.log(day,c.padEnd(7),'trend',t.trend.padEnd(5),'stato',st.padEnd(8),'Lio',(t.lio||'-')+' '+(t.forza||''),'| qimen senza canale',v0,'con canale',v,'| mercato',real,mv);
}}
