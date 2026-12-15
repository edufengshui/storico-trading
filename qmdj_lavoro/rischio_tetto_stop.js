const d=require("/tmp/dump.json"),o=require("/tmp/storia/orario_live.json");
const idx={};for(const c in o){idx[c]={};for(const r of o[c]){const k=r.t.slice(0,10);(idx[c][k]=idx[c][k]||[]).push(r)}}
const pip=c=>c.includes("JPY")?0.01:0.0001;
function path(c,date){const a=(idx[c]||{})[date];if(!a)return null;const h=a.filter(r=>{const H=+r.t.slice(11,13);return H>=1&&H<=20});if(h.length<15)return null;return h}
const T=[];
for(const x of d){if(!x.liDir)continue;const h=path(x.cross,x.date);if(!h)continue;const s=x.liDir=="LONG"?1:-1,p=pip(x.cross),e=h[0].o;
 let worst=0;const fin=s*(h.at(-1).c-e)/p;const steps=[];
 for(const r of h){const adv=r.l!=null?(s>0?(r.l-e)/p:(e-r.h)/p):s*(r.c-e)/p;steps.push(adv)}
 let usd=0;if(x.cross.startsWith("USD"))usd=s;else if(x.cross.endsWith("USD"))usd=-s;
 T.push({date:x.date,cross:x.cross,lot:x.liForza=="forte"?2:1,fz:x.liForza,fin,steps,usd})}
const byDay={};for(const t of T)(byDay[t.date]=byDay[t.date]||[]).push(t);
const ord={forte:0,media:1,debole:2};
function run(name,{cap=null,capMode=null,stop=null}){let tot=0,days=[],n=0;
 for(const dt in byDay){if(global.F&&!global.F(dt))continue;let L=byDay[dt].map(t=>({...t}));
  if(cap){for(const side of [1,-1]){const g=L.filter(t=>t.usd==side);if(g.length>cap){if(capMode=="lotto1")g.forEach(t=>t.lot=1);else{g.sort((a,b)=>ord[a.fz]-ord[b.fz]);g.slice(cap).forEach(t=>t.skip=1)}}}}
  let day=0;for(const t of L){if(t.skip)continue;let r=t.fin;if(stop!=null&&t.steps.some(v=>v<=-stop))r=-stop;day+=r*t.lot;n++}
  tot+=day;days.push(day)}
 days.sort((a,b)=>a-b);const pre=days;
 console.log(name.padEnd(28),"trade",n,"tot",Math.round(tot),"peggior giorno",Math.round(days[0]),"5 peggiori",days.slice(0,5).map(Math.round).join("/"),"giorni<-150",days.filter(v=>v<-150).length)}
run("attuale",{});
run("cap3 lotto1",{cap:3,capMode:"lotto1"});
run("cap3 salta oltre",{cap:3,capMode:"salta"});
run("cap4 lotto1",{cap:4,capMode:"lotto1"});
for(const s of [30,40,50,60,80,100])run("stop "+s,{stop:s});
// dal 2024
for(const [n,f] of [["prima 2024",d=>d<"2024"],["dal 2024",d=>d>="2024"]]){global.F=f;console.log("--",n);run("attuale",{});run("cap3 lotto1",{cap:3,capMode:"lotto1"});run("stop 50",{stop:50});run("stop 60",{stop:60})}
