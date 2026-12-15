// Disegna una carta DLR col disegno di XKDG (app-fengshui.js, dlrChartHtml) usando il motore corretto del trading.
// uso: node xkdg_card.js 2026-12-14 戌 out.html   (data GMT, ramo dell'ora = seme)
const fs=require('fs'),vm=require('vm');
global.window=global;const lj=require('/home/claude/storico-trading/node_modules/lunar-javascript');global.Solar=lj.Solar;global.Lunar=lj.Lunar;
global.XKDGSolarTime=require('/home/claude/trading/solar-time.js');global.XKDGJieQiGMT=require('/home/claude/trading/jieqi-gmt.js');
const A=require('/home/claude/trading/daliuren.js');
const src=fs.readFileSync('/home/claude/edufengshui/xkdg/app-fengshui.js','utf8').split('\n');
const code=src.slice(4410,4413).join('\n')+'\n'+src.slice(4545,4767).join('\n')+'\nthis.dlrChartHtml=dlrChartHtml;this._DLR_BR=_DLR_BR;';
const ctx={window:{},document:{getElementById:()=>null},console};vm.createContext(ctx);vm.runInContext(code,ctx);
const [date,hb,out]=process.argv.slice(2);const p=date.split('-').map(Number);
const c=A.buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb);
const pil=global.XKDGSolarTime.pillarsFromUtc(Date.UTC(p[0],p[1]-1,p[2]),0);
const hs=A.hourStemFor(c.dayStem,hb);
const r=A.buildChartFromPrimitives(c.dayStem,c.dayBranch,hb,c.monthGeneral.branch,hs);
r.monthGeneral=c.monthGeneral.branch;r.season=process.argv[5]||'';r.source={dayPillar:pil.day,hourPillar:hs+hb,monthPillar:pil.month,yearPillar:pil.year};
const html=ctx.dlrChartHtml(r,date,ctx._DLR_BR.indexOf(hb),0);
fs.writeFileSync(out,html);console.log(pil.day,hs+hb,pil.month,pil.year,html.length);
