import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
facts=[
('Le ore','Una sola ora segnata: <b>Jia Wu 甲午 (11-13 GMT)</b>, l\'ora propria del Commander (Xin 辛 = Jia Wu), che resta bloccato da una doppia combinazione: «non segue», quindi LONG. Non è ancora arrivata'),
('DS e HS','DS Xin 辛 nel cielo di <b>Gen</b>, insieme allo ZF. HS Ding 丁 nel cielo di <b>Kun</b>, insieme al TY'),
('ZF','il Commander in <b>Gen</b>: stella Rice, porta <b>Death</b>, con lo Zhi Shi; Xin 辛 e Wu 戊 sopra Ding 丁. Terra nel mese Hai 亥 (acqua): <b>untimely</b>'),
('TY','la stella Official (casa Gen), in <b>Kun</b>: porta Birth; Ding 丁 sopra Xin 辛 e Wu 戊. <b>ZF e TY sono paralleli</b> (Gen e Kun, tutti e due terra, uno di fronte all\'altro)'),
('Carta','<b>fan yin totale</b>: stelle, steli e porte stanno tutti nel palazzo di fronte al proprio'),
('Seme','Ding You 丁酉. Ding sta nel cielo di Kun (dalla parte del TY) e nel di pan di Gen. You 酉 è il ramo di Dui, ed è portato in Zhen dalla stella Pillar e dalla porta Shocking. <b>Il seme non è compatto con lo ZF</b>'),
('Mese','Il ramo del mese Hai 亥 sta in Qian (Ji 己 sopra Yi 乙, stella Assistant, porta Delusion). Lo stelo del mese Ji 己 è nel cielo di Qian'),
('Vuoti','del giorno Yin Mao 寅卯: Gen (Yin yang; nel di pan Ding 丁, yin) e Zhen (Mao yin; nel di pan Geng 庚, yang): per la regola del di pan <b>non sono vuoti</b>, quindi <b>lo ZF non è vuoto</b>. Dell\'ora Chen Si 辰巳: in Xun il di pan ha Ji 己 (yin): <b>Si è vuoto</b>, Chen no. <b>Qian, col ramo del mese, non è toccato dai vuoti</b>'),
('Bilancia','4 a 4, nessun verdetto: il qimen non ha né confermato né fermato Lio. Per «segue»: lo ZF ha macinato 660 pip al ribasso contro 200 al rialzo dal 04/11 (peso 3); fra Gen e Kun paralleli d\'inverno vince Gen. Per «non segue»: fan yin totale (peso 3); l\'ora Jia Wu'),
]
bz=[('丁','酉','Ding You'),('辛','亥','Xin Hai'),('己','亥','Ji Hai'),('丙','午','Bing Wu')]
com=P(
'Perché per ora stiamo perdendo. Lio diceva LONG forte, contro il trend. Il qimen era alla pari e non lo ha fermato. L\'EA è entrato alle 01:00 GMT e poi ha fatto la seconda entrata; il cross invece ha continuato a scendere.',
'Cosa dice la carta. Lo ZF è scoperto: untimely, con la porta Death nel suo palazzo, in una carta fan yin totale, e il seme non è con lui. Tutto questo dice «non segue», come Lio. A favore dello ZF resta la spinta del suo percorso, 660 pip al ribasso.',
'Quando. L\'unica ora segnata è Jia Wu 甲午, 11-13 GMT: lì il Commander viene bloccato. Con la regola fissata stamattina (il trade entra nella prima ora segnata con lo stesso verso) il LONG sarebbe entrato alle 11 GMT, non alle 01:00. Entrando alle 01:00 abbiamo preso la discesa del mattino.',
'Se dalle 11 GMT il cross gira al rialzo, la carta era giusta e l\'errore era l\'orario. Se continua a scendere, sbagliava Lio ad andare contro un trend così carico.',
'Lettura mia, da validare. Giornata in corso.')
sec='<section class="card"><header><h2>GBPUSD · 03/12/2026 · seme 130 · Ding You 丁酉 · yin 5 · carta per le ORE</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Fino alle 05:53 GMT il mercato HA seguito il trend. Il trend EMA è SHORT (al ribasso) e il prezzo è SCESO di circa 35 pip dall\'entrata delle 01:00 GMT. Lio diceva LONG forte e per ora sbaglia.</p><p class="esito"><span>Trend SHORT</span><span>circa 35 pip con il trend (giornata in corso)</span><span class="good">segue</span><span>Lio LONG forte, per ora sbagliato</span><span>Bilancia del qimen: 4 a 4, nessun verdetto</span></p><p>Due posizioni LONG aperte: 1,29990 (01:00 GMT) e 1,30043 (seconda entrata), 35 e 40 pip in perdita alle 05:53 GMT. L\'ora segnata dalla carta è Jia Wu 甲午, 11-13 GMT.</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude</h3>'+com+'</div></section>\n'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('index.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>GBPUSD 03/12/2026</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
