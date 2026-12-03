global.window=global; global.document={getElementById:()=>null,querySelector:()=>null,createElement:()=>({style:{}}),body:{appendChild(){}}};
const lj=require('lunar-javascript'); global.Solar=lj.Solar; global.Lunar=lj.Lunar;
require('/home/claude/trading/qmdj-water-scanner.js');
global._ctrOff=()=>false; eval(require('fs').readFileSync('/home/claude/qm/showqm.js','utf8')+';global.showQimenChart=showQimenChart;');
const [d,g,z,ju,dun]=process.argv.slice(2);
const h=showQimenChart(d,g,z,null,{mode:'rotating',returnHtml:true,forceJuDun:{ju:+ju,dun}});
// S97 (Edu 03/12/2026: "Perche' non metti la figurina del cavallo postale sul bordo esterno?"): sesto argomento facoltativo = ramo del
// giorno (quello del motore); il cavallo postale va sul bordo accanto al suo ramo.
let hh=h; const rg=process.argv[7]; if(rg){ const CAV={'申':'寅','子':'寅','辰':'寅','寅':'申','午':'申','戌':'申','巳':'亥','酉':'亥','丑':'亥','亥':'巳','卯':'巳','未':'巳'}[rg];
  const I='<span title="cavallo postale" style="font-size:15px">🐎</span>';
  if(CAV==='寅') hh=hh.replace('>寅</td>','>寅<br>'+I+'</td>'); if(CAV==='申') hh=hh.replace('>申</td>','>申<br>'+I+'</td>');
  if(CAV==='亥') hh=hh.replace('>亥 ','>'+I+' 亥 '); if(CAV==='巳') hh=hh.replace(' 巳</td>',' 巳 '+I+'</td>'); }
require('fs').writeFileSync('/home/claude/qm/carta.html',hh); console.log(h.length); 
