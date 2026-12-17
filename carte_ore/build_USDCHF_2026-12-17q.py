import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 戌亥','voids 戌亥 (giorno)')
facts=[
('DS e HS','DS Yi 乙 nel cielo di <b>Dui</b>, insieme a Geng 庚, sopra Ding 丁. HS Wu 戊 (ora del seme Wu Yin) nel cielo di <b>Li</b>, col TY; Wu è anche nella terra di Xun, sotto lo ZF'),
('Vuoti','del giorno Xu Hai 戌亥 (giorno Yi Chou, decade di Jia Zi): <b>Qian è tutto vuoto</b> (lì c\'è il cavallo postale). <b>Xun (ZF), Li (TY, ora e ramo del Tai Sui Wu), Dui (giorno), Kan (ramo del mese Zi), Gen (Zhi Shi e ramo del giorno Chou), Kun e Zhen non sono vuoti</b>'),
('ZF e TY','ZF in <b>Xun</b> (legno): Ji 己 (che porta Jia Xu) sopra Wu 戊, stella Aggressor, Commander, <b>porta View</b>. Xun nel mese Zi è timely (l\'acqua genera il legno). TY in <b>Li</b> (fuoco): Wu 戊 sopra Ren 壬, stella Assistant, <b>porta Death</b>; Li nel mese Zi è spento. Zhi Shi in <b>Gen</b>. <b>ZF e TY non sono paralleli</b>: lo ZF genera il TY'),
('Mese e date','Mese Geng Zi 庚子: Zi sta in <b>Kan</b>, non vuoto, e Kan genera Xun; lo stelo Geng è nel cielo di Dui col giorno. Tai Sui Bing Wu 丙午: Wu in Li col TY, Bing nel cielo di Kan'),
('Cavallo postale','Giorno Chou: il cavallo è Hai 亥, in <b>Qian, vuoto</b>'),
('Le ore','Stamattina il software non aveva segnato nessuna ora. Con la regola cablata oggi segna <b>Ji Mao 己卯 (05-07 GMT)</b> col trend (Ji nel cielo di Xun, Mao dentro la stella Aggressor): in quell\'ora il cross è rimasto fermo. Il palazzo che controlla lo ZF (Dui, col giorno) si accende nelle ore Ding Chou 丁丑, Geng Chen 庚辰, Gui Wei 癸未, Jia Shen 甲申, Yi You 乙酉'),
('Bilancia di stamattina','<b>alla pari, 4 a 4: il qimen non decide</b>. Per «segue» (4): il Tai Sui timely opposto al TY; autopenalità nel palazzo del TY (Ren con Assistant); porta Death sul TY; i pip macinati dallo ZF (+774 / −210 dal 05/11). Per «non segue» (4): il Commander Ji (Jia Xu) clasha il suo palazzo Xun; trigono nel palazzo del TY; il prezzo all\'89% del canale, vicino al tetto; Dui, che controlla lo ZF, ospita il giorno ed è acceso da cinque ore. Il voto «lo ZF genera il TY» non pesava perché il TY ha la porta Death'),
('Gli altri due sistemi','Lio: LONG debole. DLR nuovo: carta Fu Yin (Chen, Chen | Chou, Chou), si salta'),
('Livelli di prezzo','prezzo alle 00 GMT 0,87270: resistenza 0,87556 a 29 pip; supporto 0,86760 a 51 pip; tetto del canale 0,87687; supporto del trend 0,86144'),
]
bz=[('戊','寅','Wu Yin'),('乙','丑','Yi Chou'),('庚','子','Geng Zi'),('丙','午','Bing Wu')]
com=P(
'Il trade si è aperto alle 01 GMT sul solo voto debole di Lio, col lotto minimo: il qimen era alla pari e il DLR nuovo salta la carta.',
'Quello che salta all\'occhio: lo ZF sta in Xun con View ed è timely, ma il suo stelo Ji (Jia Xu) <b>clasha il suo stesso palazzo</b> (Xu contro Chen), e il qi che riceve da Kan lo passa a Li, dove c\'è il TY con la porta Death: va a finire in un palazzo spento.',
'Il giorno Yi sta in <b>Dui</b>, insieme a Geng, lo stelo del mese: Yi e Geng si combinano, e Dui (metallo) controlla Xun (legno). È la stessa struttura di USDJPY di oggi: il giorno sta in un palazzo che lavora contro lo ZF. Lì Xun drenava Kan, qui Dui controlla Xun.',
'In più il prezzo era vicino al tetto del canale dopo sei settimane di salita.',
'La mia lettura, messe insieme queste cose: <b>non segue</b>. Avviso: coi fattori cablati oggi (View nel palazzo dello ZF, ora Ji Mao) il software direbbe LONG 5 a 3, cioè dalla parte che sta perdendo. Qui View sta con un Commander che clasha il suo palazzo e ha il giorno contro: è la differenza da GBPUSD 16/12 che il software non vede.',
'Esito: giornata in corso. Lo storico orario si ferma alle 06 GMT; dalle tue schermate il cross era a 0,87334 alle 08:09 GMT e a 0,86924 alle 12:24 GMT. Lo chiudo domattina con le ore.')

sec='<section class="card"><header><h2>USDCHF · 17/12/2026 · seme 87 · Wu Yin 戊寅 · yin 4 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Giornata in corso: finora il mercato NON segue il trend. Il trend EMA è LONG (al rialzo) e il cross è sceso di circa 35 pip dall\'entrata. Lio diceva LONG debole e sta perdendo. Il qimen era alla pari, 4 a 4, e non decideva. Il DLR nuovo salta la carta (Fu Yin).</p><p class="esito"><span>Trend LONG</span><span>Lio LONG debole</span><span>Qimen: alla pari 4 a 4</span><span>Finora: 35 pip contro il trend</span></p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (giornata in corso)</h3>'+com+'</div></section>'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/USDCHF_2026-12-17_qimen.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>USDCHF 17/12/2026</title><meta name="claude:search" content="Carta Qi Men Dun Jia di USDCHF del 17/12/2026, ora del seme Wu Yin. Mostra trend, lettura del qimen, vuoti, bazi in colonna, disegno della carta e commento. Scheda di una carta per le ore del progetto di trading."><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
