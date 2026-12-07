import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 子丑','voids 子丑 (giorno)')
facts=[
('DS e HS','DS Yi 乙 nel cielo e nella terra di <b>Li</b>. HS Ji 己 (ora del seme Ji Mao) nel cielo e nella terra di <b>Dui</b>, con lo ZF'),
('Vuoti','del giorno Zi Chou 子丑 (il giorno Yi Mao sta nella decade di Jia Yin): <b>Kan è tutto vuoto</b> (lì c\'è lo stelo del Tai Sui, Bing), Gen è vuoto a metà (Chou). <b>Dui (ZF e TY), Li (giorno e ramo del Tai Sui Wu), Zhen (ramo del giorno Mao), Qian (ramo del mese Hai), Kun e Xun non sono vuoti</b>'),
('Forma','<b>Fu Yin 伏吟</b>: in ogni palazzo lo stelo del cielo è uguale a quello della terra, la carta è ferma su sé stessa'),
('ZF e TY','tutti e due in <b>Dui</b> (metallo): stella Pillar, porta Open, Ji 己 sopra Ji 己. Nel mese Hai (acqua) il metallo genera l\'acqua: Dui si scarica, non è timely. <b>ZF e TY paralleli</b>: si legge con DS e HS'),
('DS e HS a confronto','il giorno in <b>Li</b> (fuoco) controlla l\'ora in <b>Dui</b> (metallo). Li nel mese Hai è controllato dall\'acqua (morto), Dui è più forte. Il Tai Sui Bing Wu è timely e sta dalla parte opposta al giorno'),
('Mese e date','Mese Ji Hai 己亥: Hai sta in <b>Qian</b>, non vuoto. Tai Sui Bing Wu 丙午: Wu in Li col giorno, Bing nel cielo di Kan, vuoto'),
('Cavallo postale','Giorno Mao: il cavallo è Si 巳, in <b>Xun</b>, non vuoto'),
('Le ore','Nessuna ora segnata dal software. Il palazzo che controlla lo ZF (Li, col giorno) si accende nelle ore Ren Wu 壬午 (11-13 GMT), Gui Wei 癸未 (13-15), Jia Shen 甲申 (15-17) e Yi You 乙酉 (17-19)'),
('Bilancia','<b>alla pari, 3 a 3: il qimen tace</b>. Per «segue»: lo ZF ha macinato pip sul suo percorso (+1.685 / −969 dal 09/09, tratto LONG), peso 3. Per «non segue»: il giorno controlla l\'ora; il Tai Sui timely opposto al giorno; il palazzo che controlla lo ZF ospita il giorno ed è acceso nel pomeriggio'),
('Livelli di prezzo','prezzo 160,747: supporto 160,315 a 43 pip; nessuna resistenza entro una giornata di cammino. Seconda entrata a 160,619 (12,8 pip sotto) fra le 02 e le 07 GMT, lotto 0,01'),
]
bz=[('己','卯','Ji Mao'),('乙','卯','Yi Mao'),('己','亥','Ji Hai'),('丙','午','Bing Wu')]
com=P(
'Lio dice LONG forte, col trend; il qimen è in parità e non decide, per questo l\'EA è entrato col lotto minimo.',
'La cosa che salta all\'occhio è il <b>Fu Yin</b>: la carta è ferma. Con ZF e TY nello stesso palazzo, si legge col giorno e l\'ora: il giorno in Li controlla l\'ora in Dui, ma Li in inverno è morto, mentre Dui è più forte. Un controllo che viene da un palazzo morto è debole.',
'A favore del trend resta il cammino dello ZF: tre mesi di salita (tratto LONG dal 09/09) e nessuna resistenza vicina.',
'Il punto da guardare è il pomeriggio: Li, il palazzo che controlla lo ZF e ospita il giorno, si accende con le ore Ren Wu, Gui Wei, Jia Shen e Yi You (11-19 GMT). Se il cross gira, mi aspetto che lo faccia lì.',
'Esito: la giornata è in corso, lo misuro domattina con la raccolta notturna.')
sec='<section class="card"><header><h2>USDJPY · 07/12/2026 · seme 160 · Ji Mao 己卯 · yin 8 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Giornata in corso. Il trend EMA è LONG (al rialzo). Lio dice LONG forte, col trend; il qimen è alla pari e tace. Trade aperto LONG alle 01:00 GMT col lotto minimo.</p><p class="esito"><span>Trend LONG</span><span>Lio LONG forte</span><span>Qimen: alla pari, tace</span><span>Esito: domani</span></p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (prima dell\'esito)</h3>'+com+'</div></section>'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/USDJPY_2026-12-07.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>USDJPY 07/12/2026</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
