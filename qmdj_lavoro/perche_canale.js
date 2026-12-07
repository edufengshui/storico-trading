// S101: perche' il canale non c'e' — stessa geometria di qmdj_registro.canaleTratto, con il motivo scritto.
const fs=require('fs');const O=JSON.parse(fs.readFileSync('/home/claude/storico-trading/orario_live.json'));const data=process.argv[2]||'2026-12-07';
const QR=require('/home/claude/storico-trading/qmdj_registro.js');const G=JSON.parse(fs.readFileSync('/home/claude/storico-trading/grafici.json'));
const CAN_LATO=8,CAN_FERMO=3;
for(const cross of Object.keys(G.cross)){const tr=G.cross[cross].trend;const p=QR.contatorePip('/home/claude/storico-trading',cross,data,tr);
 if(!p){console.log(cross,'contatore nullo');continue;}
 const B=O[cross]||O.crosses[cross],by={},fest=d=>[0,6].includes(new Date(d+'T12:00:00Z').getUTCDay());
 for(const b of B){const d=b.t.slice(0,10),h=b.t.slice(11,13),g=by[d]=by[d]||{hv:-1e9,lv:1e9};g.hv=Math.max(g.hv,b.h!=null?b.h:Math.max(b.o,b.c));g.lv=Math.min(g.lv,b.l!=null?b.l:Math.min(b.o,b.c));if(h==='00')g.o=b.o;else if(h==='21')g.c=b.c;}
 const gg=Object.keys(by).sort().filter(d=>d<data&&!fest(d)&&by[d].o!=null&&by[d].c!=null),n=gg.length,nato=gg.indexOf(p.dal),dir=p.verso==='LONG'?1:-1;
 const HI=gg.map(d=>by[d].hv),LO=gg.map(d=>by[d].lv),lo=dir>0?LO:HI.map(x=>-x);
 let mot='';
 if(p.canale)mot='CANALE: '+p.canale.stato;
 else if(n-nato<CAN_LATO+CAN_FERMO+2)mot='tratto troppo corto: '+(n-nato)+' giorni (ne servono '+(CAN_LATO+CAN_FERMO+2)+')';
 else{const h=[];for(let j=nato;j<n;j++){while(h.length>=2){const a=h[h.length-2],q=h[h.length-1],x=(lo[q]-lo[a])*(j-a)-(lo[j]-lo[a])*(q-a);if(x>=0)h.pop();else break;}h.push(j);}
  const lati=[];for(let k=1;k<h.length;k++)lati.push(gg[h[k-1]]+'>'+gg[h[k]]+' ('+(h[k]-h[k-1])+'g, '+((lo[h[k]]-lo[h[k-1]])>0?'nel verso':'CONTRO')+(h[k]>n-1-CAN_FERMO?', troppo recente':'')+')');
  let S=null;for(let k=h.length-1;k>=1;k--)if(h[k]-h[k-1]>=CAN_LATO&&h[k]<=n-1-CAN_FERMO){S={a:h[k-1],b:h[k],m:(lo[h[k]]-lo[h[k-1]])/(h[k]-h[k-1])};break;}
  mot=!S?'nessun lato lungo almeno 8 giorni':S.m<=0?'il lato lungo scelto va contro il tratto ('+gg[S.a]+'>'+gg[S.b]+')':'canale piu\' stretto di una giornata, o altro';mot+=' | lati: '+lati.join('; ');}
 console.log(cross.padEnd(7),'trend',tr,'| tratto',p.verso,'dal',p.dal,'('+(n-nato)+'g) forza',p.forza,'|',mot);}
