// trailing sulle CHIUSURE orarie, trade di Lio, 01-21 GMT
const D=require('/tmp/dump.json'),H=require('/tmp/storia/orario_live.json'),ix={};
for(const c in H)for(const b of H[c]){const k=c+'|'+b.t.slice(0,10);(ix[k]??=[]).push(b)}
const V=[[null],[20,15],[30,20],[30,30],[40,20],[40,30],[50,30],[60,30]],S={};
for(const x of D){if(!/^(LONG|SHORT)$/.test(x.liDir))continue;const h=(ix[x.cross+'|'+x.date]||[]).filter(b=>{const o=+b.t.slice(11,13);return o>=1&&o<21});if(h.length<15)continue;const p=x.cross.includes('JPY')?100:1e4,s=x.liDir==='LONG'?1:-1;
 for(const v of V){let mx=0,g=null;for(const b of h){const n=(b.c-h[0].o)*p*s;if(v[0]&&mx>=v[0]&&n<=mx-v[1]){g=n;break}mx=Math.max(mx,n)}if(g===null)g=(h.at(-1).c-h[0].o)*p*s;
 const k=(x.date<'2024'?'A':'B')+v.join('/');const q=S[k]??={n:0,w:0,p:0,peg:0};q.n++;q.w+=g>0;q.p+=g}}
for(const v of V){const a=S['A'+v.join('/')],b=S['B'+v.join('/')];console.log((v.join('/')||'senza').padEnd(8),a.n,(100*a.w/a.n).toFixed(1)+'%',a.p.toFixed(0),'|',b.n,(100*b.w/b.n).toFixed(1)+'%',b.p.toFixed(0))}
