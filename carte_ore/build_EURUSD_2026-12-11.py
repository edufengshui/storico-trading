import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 子丑','voids 子丑 (giorno)')
facts=[
('DS e HS','DS Ji 己 (giorno Ji Wei) e HS Jia 甲 (ora del seme Jia Xu, nascosto sotto Ji 己): <b>tutti e due in Li</b>, con lo ZF e il TY'),
('Vuoti','del giorno Zi Chou 子丑: <b>Kan è tutto vuoto e ospita il ramo del mese Zi 子</b>; Gen è vuoto a metà (Chou). <b>Li (ZF, TY, giorno, ora e ramo del Tai Sui Wu), Dui, Qian, Kun, Zhen e Xun non sono vuoti</b>'),
('Forma','<b>Fu Yin 伏吟</b> (ora Jia): in ogni palazzo lo stelo del cielo è uguale a quello della terra, la carta è ferma su sé stessa'),
('ZF e TY','tutti e due in <b>Li</b> (fuoco): stella Hero, porta View, Ji 己 sopra Ji 己, deità Commander. Nel mese Zi (acqua) il fuoco è controllato: Li è <b>morto, untimely</b>. Il software lo segna «ZF scoperto» (seme non con lo ZF, palazzo untimely)'),
('Mese e date','Mese Geng Zi 庚子: Zi sta in <b>Kan, vuoto</b>. Tai Sui Bing Wu 丙午: Wu in Li con lo ZF, Bing nel cielo di Zhen'),
('Cavallo postale','Giorno Wei: il cavallo è Si 巳, in <b>Xun</b>, non vuoto'),
('Le ore','Nessuna ora segnata dal software. Il colpo è arrivato nell\'ora <b>Wu Chen 戊辰 (07-09 GMT)</b>: lo stelo Wu 戊 sta in <b>Kan</b>, il palazzo d\'acqua vuoto che ospita il ramo del mese e controlla Li, dove stanno ZF e TY'),
('Bilancia','<b>2 a 0 per «segue» → SHORT</b>. Per «segue»: lo ZF ha macinato pip sul suo percorso (+718 / −1.641 dal 21/08, tratto SHORT), peso abbassato da 3 a 2 perché il prezzo è al tetto del canale. Per «non segue»: niente. Decide il qimen perché il trend è molto forte (forza 19,1, oltre 12)'),
('Canale e livelli','prezzo alle 00 GMT 1,07609, al <b>97% del canale</b> (linea del trend 1,10433, fondo 1,07476): quasi sul fondo, zona di rimbalzo. Supporto 1,07467 a 14 pip; resistenza mensile 1,07869-1,08479, forte (11 chiusure di mese)'),
]
bz=[('甲','戌','Jia Xu'),('己','未','Ji Wei'),('庚','子','Geng Zi'),('丙','午','Bing Wu')]
com=P(
'Lio diceva SHORT forte, il qimen SHORT: tutti e due col trend. L\'EA è entrato a 0,02 e poi a 0,01 con la seconda entrata.',
'Quello che salta all\'occhio è il <b>protagonista debole</b>: ZF e TY sono in Li, fuoco, nel pieno dell\'inverno: palazzo morto e ZF scoperto. In più la carta è <b>Fu Yin</b>, ferma. Lo ZF che dovrebbe portare avanti il trend non ha forza propria: l\'unica voce a favore è il cammino già fatto (i pip macinati), e proprio il canale dice che quel cammino è arrivato quasi al fondo.',
'Seconda traccia: <b>Kan</b>. È il palazzo d\'acqua che controlla Li, è vuoto e ospita il ramo del mese Zi. Un palazzo vuoto si riempie quando l\'ora lo attiva: l\'ora Wu Chen 戊辰 ha lo stelo Wu proprio in Kan, e Chen fa il mezzo raduno d\'acqua con Zi. È l\'ora in cui il cross ha girato contro il trend.',
'Conclusione provvisoria (da validare): con ZF morto, Fu Yin e prezzo al fondo del canale, la carta non sosteneva il trend; il colpo è arrivato dall\'ora che riempie Kan e controlla lo ZF. Il software non segna quest\'ora perché il vuoto di Kan non entra fra le sue regole delle ore.',
'Esito: giornata in corso. Alle 07:50 GMT EURUSD era a 1,0814, circa 53 pip sopra l\'apertura (contro il trend).')
sec='<section class="card"><header><h2>EURUSD · 11/12/2026 · seme 107 · Jia Xu 甲戌 · yin 1 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">EURUSD 11/12/2026: finora il mercato non ha seguito il trend. Il trend EMA è SHORT e il prezzo è salito di circa 53 pip (alle 07:50 GMT). Lio diceva SHORT forte e il qimen SHORT: per ora hanno sbagliato tutti e due.</p><p class="esito"><span>Trend SHORT</span><span>Lio SHORT forte</span><span>Qimen SHORT (2 a 0)</span><span>Esito: in corso, +53 pip contro il trend</span></p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude</h3>'+com+'</div></section>'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/EURUSD_2026-12-11.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>EURUSD 11/12/2026</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
