import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 辰巳','voids 辰巳 (giorno)')
facts=[
('DS e HS','DS Xin 辛 nel cielo di <b>Li</b>, con lo ZF, e nella terra di <b>Dui</b>. HS Ji 己 (ora del seme Ji Hai) nel cielo di <b>Zhen</b>, col TY, e nella terra di <b>Li</b>, sotto lo ZF'),
('Vuoti','del giorno Chen Si 辰巳 (il giorno Xin Chou sta nella decade di Jia Wu): <b>Xun è tutto vuoto</b> (c\'è la porta View, e il ramo del Tai Sui, Si). <b>Li (ZF), Zhen (TY), Kun (ramo del mese Wei), Gen (ramo del giorno Chou), Kan, Qian e Dui non sono vuoti</b>'),
('ZF','in <b>Li</b> (fuoco): stella Pillar, <b>porta Death</b>, Xin 辛 sopra Ji 己. Nel mese Wei (terra) il fuoco genera la terra: Li si scarica, non è né timely né controllato'),
('TY','in <b>Zhen</b> (legno): stella Hero, porta Delusion, Ji 己 sopra Bing 丙. Il legno genera il fuoco: <b>il TY genera lo ZF</b>'),
('Mese e date','Mese Gui Wei 癸未: Wei sta in <b>Kun</b>; Gui nel cielo di Xun (vuoto) e nella terra di Kun. Tai Sui Yi Si 乙巳: Yi nel cielo di Xun, Si in Xun: il Tai Sui è tutto nel palazzo vuoto'),
('Cavallo postale','Giorno Chou: il cavallo è Hai 亥, in <b>Qian</b>, non vuoto. Qian (metallo) controlla Zhen, il TY'),
('Le ore','Fino alle 12 GMT il cross è sceso di 49 pip con il trend (Ren Chen 壬辰 07-09: 45 con). Dato americano sul lavoro alle 12:30 GMT, dentro l\'ora <b>Jia Wu 甲午 (11-13): 116 pip contro il trend</b>, tutti nell\'ultima mezz\'ora. Poi Yi Wei 乙未 (13-15) 29 con, Bing Shen 丙申 (15-17) 14 con, Ding You 丁酉 (17-19) 15 con, Wu Xu 戊戌 (19-21) 50 contro: il cross non è tornato'),
('L\'ora del dato','Jia Wu 甲午 è <b>l\'ora propria del Commander</b>: Jia si nasconde sotto Xin, lo stelo dello ZF nel cielo di Li, e Wu è il ramo di Li. L\'ora è compatta nello ZF, dove c\'è la porta Death'),
('Bilancia','SHORT 5 a 2 (segue), sbagliata. Per «segue»: il TY genera lo ZF; la combinazione del Metallo nello ZF; il cavallo da Qian controlla il TY; il Qi della data va sullo ZF; l\'ora del seme. Per «non segue»: la porta Death nello ZF; le ore Ren Chen e Yi Wei. Lio diceva LONG forte e aveva ragione'),
]
bz=[('己','亥','Ji Hai'),('辛','丑','Xin Chou'),('癸','未','Gui Wei'),('乙','巳','Yi Si')]
com=P(
'<b>Perché te la porto: è il giro più grosso al dato sul lavoro negli ultimi sei anni (116 pip in mezz\'ora contro il trend), e il software non lo vede: per l\'ora Jia Wu non segna niente.</b>',
'I due contendenti: il TY in Zhen genera lo ZF in Li, il cavallo colpisce il TY, il giorno Xin sta nel cielo dello ZF. Tutto dice «segue», e infatti fino al dato il cross scende.',
'Quello che vedo contro lo ZF: nel suo palazzo c\'è la porta Death, che ferma e seppellisce. E il Tai Sui e la porta View stanno in Xun, tutto vuoto: lo ZF non riceve niente da lì.',
'La mia lettura dell\'ora: Jia Wu è l\'ora dello ZF stesso, compatta nel suo palazzo. Quando arriva, accende tutto il palazzo di Li, quindi anche la porta Death: lo ZF si ferma e viene seppellito proprio nella sua ora, e il cross gira.',
'Non sono sicuro: in altre carte l\'ora compatta nello ZF lo rafforza. Qui la differenza che vedo è solo la porta Death.',
'Domanda: è la porta Death nello ZF, accesa dall\'ora propria Jia Wu, che fa girare il cross? O c\'è altro?')
sec='<section class="card"><header><h2>GBPUSD · 01/08/2025 · seme 132 · Ji Hai 己亥 · yin 1 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Il mercato NON ha seguito il trend. Il trend EMA era SHORT (al ribasso) e il prezzo è SALITO di 67 pip fra le 00 e le 21 GMT. L\'ora più forte: Jia Wu 甲午, 11-13 GMT, 116 pip contro il trend, all\'uscita del dato americano sul lavoro.</p><p class="esito"><span>Trend SHORT</span><span>67 pip contro il trend</span><span class="bad">non segue</span><span class="good">Lio LONG forte: aveva ragione</span><span class="bad">Bilancia del qimen: SHORT 5 a 2, sbagliata</span></p><p>Prima del colpo (00-12 GMT): 49 pip con il trend. Durante il colpo (ora Jia Wu, dato alle 12:30 GMT): 116 contro il trend. Dopo il colpo (13-21 GMT): fermo, 9 pip con il trend, il cross non è tornato.</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta conoscendo l\'esito, da validare)</h3>'+com+'</div></section>'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/GBPUSD_2025-08-01.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>GBPUSD 01/08/2025</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
