// 16/12/2026 (Edu, NZDUSD 28/10): trigono dell'ospite contro trigono della casa. Quota in cui vince chi riceve o chi controlla, secondo di chi sono i tre messaggi.
process.env.TRIGONI='0';const s=require('fs').readFileSync('/home/claude/storico-trading/dlr_lavoro/bw_energia_mese.js','utf8').replace(/'\.\/metodo/,"'/home/claude/storico-trading/dlr_lavoro/metodo").replace(/'\.\.\/reg/,"'/home/claude/storico-trading/reg");
const i=s.indexOf("for(const [nm,T] of [['vivo'");
const pre=s.slice(0,i);
eval(pre.replace(/const /g,'var ')+`
for(const [nm,T] of [['vivo',V],['prima 2024',A.filter(t=>t.d<'2024')],['dal 2024',A.filter(t=>t.d>='2024')]]){const a=T.filter(t=>t.esito!=='salta');const p=(q,f)=>q.filter(f).length+'/'+q.length;
 const tt=a.filter(t=>t.tv);console.log(nm,'trigono contro trigono, giusta',p(tt,t=>t.tv===t.vero),'| metodo li',p(tt.filter(t=>pa(t.esito)),t=>t.esito===t.vero),'| coi messaggi nello stesso trigono',p(tt.filter(t=>t.tm&&(t.tm===t.to||t.tm===t.tc)),t=>t.tv===t.vero),'| acqua->legno',p(tt.filter(t=>t.to==='A'&&t.tc==='L'),t=>t.vero==='non'));
 const vi=t=>t.tv==='segue'?t.to:t.tc,gen=t=>G[t.to]===t.tc||G[t.tc]===t.to;
 for(const [k,f] of [['generazione, messaggi di chi riceve',t=>gen(t)&&t.tm===vi(t)],['generazione, messaggi di chi genera',t=>gen(t)&&t.tm&&t.tm!==vi(t)],['controllo, messaggi di chi controlla',t=>!gen(t)&&t.tm===vi(t)],['controllo, messaggi del controllato',t=>!gen(t)&&t.tm&&t.tm!==vi(t)]])console.log('   ',k,p(tt.filter(f),t=>t.tv===t.vero));
}`);
