const d=require("/tmp/dump.json"),o=require("/tmp/storia/orario_live.json");
const mv={};for(const c in o){mv[c]={};const g={};for(const r of o[c]){const dd=r.t.slice(0,10),h=+r.t.slice(11,13);(g[dd]=g[dd]||{})[h]=r}for(const dd in g)if(g[dd][1]&&g[dd][20])mv[c][dd]=(g[dd][20].c-g[dd][1].o)/(c.includes("JPY")?0.01:0.0001)}
const by={};for(const x of d){if(!x.liDir||mv[x.cross][x.date]==null)continue;const s=x.liDir=="LONG"?1:-1;const usd=x.cross.startsWith("USD")?s:x.cross.endsWith("USD")?-s:0;(by[x.date]=by[x.date]||{})[x.cross]={fz:x.liForza,r:s*mv[x.cross][x.date],usd,col:x.liDir===x.trend}}
const rk={forte:3,media:2,debole:1};
const st=a=>a.length?`${a.length} casi: vince ${(100*a.filter(v=>v>0).length/a.length).toFixed(0)}%, pip ${Math.round(a.reduce((s,v)=>s+v,0))}`:"-";
function pair(a,b){const S=[[],[]],W=[[],[]],TA=[[],[]],TB=[[],[]],CT=[[],[]],CN=[[],[]];
 for(const dt in by){const x=by[dt][a],y=by[dt][b];if(!x||!y||x.usd*y.usd>=0)continue;const p=dt<"2024"?0:1;
  if(rk[x.fz]!=rk[y.fz]){const [s,w]=rk[x.fz]>rk[y.fz]?[x,y]:[y,x];S[p].push(s.r);W[p].push(w.r)}else{TA[p].push(x.r);TB[p].push(y.r)}
  if(x.col!=y.col){const [c,n]=x.col?[x,y]:[y,x];CT[p].push(c.r);CN[p].push(n.r)}}
 console.log("==",a,b);console.log("  piu forte :",st(S[0])," · ",st(S[1]));console.log("  piu debole:",st(W[0])," · ",st(W[1]));console.log("  pari forza",a,":",st(TA[0])," · ",st(TA[1]));console.log("  pari forza",b,":",st(TB[0])," · ",st(TB[1]));console.log("  quello col trend   :",st(CT[0])," · ",st(CT[1]));console.log("  quello contro trend:",st(CN[0])," · ",st(CN[1]))}
pair("AUDUSD","NZDUSD");pair("EURUSD","GBPUSD");pair("GBPUSD","NZDUSD");pair("EURUSD","AUDUSD");pair("GBPUSD","AUDUSD");pair("EURUSD","NZDUSD");
console.log("=== regola: fra EURUSD GBPUSD AUDUSD NZDUSD si toglie il trade che ha contro uno piu forte");
const G=["EURUSD","GBPUSD","AUDUSD","NZDUSD"];const T=[[],[]],K=[[],[]];
for(const dt in by){const p=dt<"2024"?0:1;for(const a of G){const x=by[dt][a];if(!x)continue;const tolto=G.some(b=>b!=a&&by[dt][b]&&by[dt][b].usd*x.usd<0&&rk[by[dt][b].fz]>rk[x.fz]);(tolto?T:K)[p].push(x.r)}}
console.log("tolti  :",st(T[0])," · ",st(T[1]));console.log("tenuti :",st(K[0])," · ",st(K[1]));
