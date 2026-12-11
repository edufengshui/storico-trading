import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 子丑','voids 子丑 (giorno)')
facts=[
('DS e HS','DS Ji 己 nel cielo di <b>Xun</b> (nella terra di Li). HS Ren 壬 (ora del seme Ren Shen) nel cielo di <b>Dui</b>, col TY (nella terra di Qian, sotto lo ZF)'),
('Vuoti','del giorno Zi Chou 子丑: <b>Kan è tutto vuoto e ospita il ramo del mese Zi 子</b>; Gen è vuoto a metà (Chou). <b>Qian (ZF), Dui (TY), Xun (giorno e cavallo), Li (ramo del Tai Sui Wu), Kun (Zhi Shi, ramo del giorno Wei) e Zhen non sono vuoti</b>'),
('ZF e TY','ZF in <b>Qian</b> (metallo): stella Grass, porta Injury, Wu 戊 sopra Ren 壬, deità Commander. TY in <b>Dui</b> (metallo): stella Heart, porta Birth, Ren 壬 sopra Xin 辛. <b>ZF e TY paralleli</b> (stesso elemento): si legge con DS e HS. Nel mese Zi (acqua) il metallo si scarica: tutti e due untimely. ZF scoperto (seme non con lo ZF)'),
('DS e HS a confronto','l\'ora in <b>Dui</b> (metallo) controlla il giorno in <b>Xun</b> (legno). Il Commander sta di fronte al giorno (Qian contro Xun). Il software legge: l\'ora controlla il giorno, ma il Commander è opposto al vincitore e ribalta: non segue'),
('Zhi Shi','porta Rest in <b>Kun</b> (terra), che genera il TY in Dui'),
('Mese e date','Mese Geng Zi 庚子: Zi in <b>Kan, vuoto</b>; Geng nel cielo di Kan. Tai Sui Bing Wu 丙午: Bing nel cielo di Gen con la porta View, Wu in Li'),
('Cavallo postale','Giorno Wei: il cavallo è Si 巳, in <b>Xun</b>, non vuoto, di fronte allo ZF: lo clasha'),
('Le ore','Nessuna ora segnata dal software. Il colpo è arrivato nell\'ora <b>Wu Chen 戊辰 (07-09 GMT)</b>: Wu 戊 è lo stelo del Commander (Jia Zi Wu) e sta nel cielo di Qian, sullo ZF; Chen è un ramo di Xun, il palazzo di fronte allo ZF, dove stanno il giorno e il cavallo'),
('Bilancia','<b>alla pari, 4 a 4: il qimen tace</b>. Per «segue»: lo ZF ha macinato pip (+287 / −847 dal 04/11, tratto SHORT), peso 4 perché il prezzo era ripartito dalla linea del trend. Per «non segue»: l\'ora controlla il giorno col Commander opposto; lo Zhi Shi genera il TY; il cavallo postale clasha lo ZF; il palazzo che controlla lo ZF (Li) ospita il giorno ed è attivato da più ore'),
('Canale e livelli','prezzo alle 00 GMT 1,29067, all\'80% del canale (resistenza del trend 1,30325, fondo 1,28674): il software lo leggeva come «ha toccato la resistenza e ricomincia a scendere». Supporto 1,28667 a 40 pip; il prezzo è dentro la fascia mensile 1,28831-1,29510'),
]
bz=[('壬','申','Ren Shen'),('己','未','Ji Wei'),('庚','子','Geng Zi'),('丙','午','Bing Wu')]
com=P(
'Lio diceva SHORT forte, col trend; il qimen era alla pari e taceva. L\'EA è entrato SHORT a 0,02 alle 01 GMT.',
'Quello che salta all\'occhio: <b>lo ZF in Qian è sotto attacco da Xun</b>, il palazzo di fronte. In Xun stanno il giorno (Ji nel cielo) e il cavallo postale Si, che corre contro lo ZF. Lo ZF è untimely (il metallo si scarica nel mese d\'acqua) e scoperto.',
'La traccia dell\'ora: <b>Wu Chen 戊辰</b>. Wu è lo stelo del Commander stesso e Chen è un ramo di Xun: l\'ora porta lo stelo dello ZF nel palazzo di fronte, è un autoclash dello ZF. In quell\'ora il cross è salito contro il trend.',
'Chi poteva smentire: i pip macinati (4 punti per «segue»). Ma tutte le altre voci erano per «non segue», quattro su quattro, e il software le ha lasciate in parità. Il peso 4 dei pip viene dal canale «al supporto», che è un numero mio.',
'Conclusione provvisoria (da validare): la carta diceva «non segue» e l\'ora Wu Chen era quella del colpo; il software ha taciuto perché i pip macinati hanno pareggiato da soli tutte le voci della carta.',
'Esito: giornata in corso. Alle 07:50 GMT GBPUSD era a 1,2950, circa 43 pip sopra l\'apertura (contro il trend).')
sec='<section class="card"><header><h2>GBPUSD · 11/12/2026 · seme 129 · Ren Shen 壬申 · yin 1 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">GBPUSD 11/12/2026: finora il mercato non ha seguito il trend. Il trend EMA è SHORT e il prezzo è salito di circa 43 pip (alle 07:50 GMT). Lio diceva SHORT forte e per ora ha sbagliato. Il qimen era alla pari, 4 a 4, e taceva.</p><p class="esito"><span>Trend SHORT</span><span>Lio SHORT forte</span><span>Qimen: alla pari, tace</span><span>Esito: in corso, +43 pip contro il trend</span></p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude</h3>'+com+'</div></section>'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/GBPUSD_2026-12-11.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>GBPUSD 11/12/2026</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
