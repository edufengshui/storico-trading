import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
facts=[
('Le ore','Tutta la mattina con il trend: Ding Chou 丁丑 (01-03 GMT) 27 con, Wu Yin 戊寅 (03-05) 33 con, Ji Mao 己卯 (05-07) 23 con, Geng Chen 庚辰 (07-09) 25 con, Xin Si 辛巳 (09-11) 43 con. Ren Wu 壬午 (11-13) 11 contro, Gui Wei 癸未 (13-15, l\'ora del seme) 6 con. <b>Jia Shen 甲申 (15-17) 67 con</b>, l\'ora più forte. Poi Yi You 乙酉 16 contro e Bing Xu 丙戌 23 contro'),
('DS e HS','DS Yi 乙 nel cielo di Kan e nella terra di Qian. HS Gui 癸 nel cielo di <b>Kun</b>, col TY, e nella terra di <b>Li</b>, sotto lo ZF'),
('ZF','in <b>Li</b> (fuoco): stella Assistant, porta View, Ji 己 sopra Gui 癸. Nel mese Hai 亥 (acqua) il fuoco è controllato: <b>Li è untimely</b>'),
('TY','in <b>Kun</b> (terra): stella Hero, <b>porta Death</b>, Gui 癸 sopra Xin 辛 e Wu 戊. Li genera Kun: <b>lo ZF genera il TY</b>. Anche Kun nel mese Hai è untimely'),
('Il palazzo nemico','<b>Kan</b> (acqua) controlla Li. Nel mese Hai l\'acqua è al massimo. In Kan: stella Heart, porta Rest, Yi 乙 sopra Ren 壬. Ci stanno lo stelo del giorno e del mese Yi e il Tai Sui (Jia Chen = Ren) nella terra'),
('Cavallo postale','Giorno Yi Wei 乙未: il cavallo è Si 巳, in Xun. Xun genererebbe lo ZF, ma <b>Si è vuoto</b> (vuoti del giorno): il cavallo non corre'),
('Mese','Il ramo del mese Hai 亥 sta in Qian (stella Pillar, porta Open). Lo stelo del mese Yi sta nel cielo di Kan e nella terra di Qian'),
('Vuoti','del giorno Chen Si 辰巳: <b>Xun è tutto vuoto</b>. Dell\'ora Wu Wei 午未: <b>Li, lo ZF, è tutto vuoto</b>. Kun ha Wei vuoto, ma ospita il ramo del giorno Wei: <b>Kun, il TY, non è vuoto</b>. <b>Qian, col ramo del mese, non è toccato dai vuoti</b>. Kan non è vuoto'),
('Bilancia','LONG 2 a 1, sbagliata (prima LONG 3 a 1). Per «segue»: la porta Death nel TY. Per «non segue»: Kan, che controlla lo ZF, ospita il giorno ed è attivato dalle ore Ren Wu e Yi You; le ore della carta (autoclash Ren Wu nel palazzo che lo ZF genera). Lo ZFTY (lo ZF genera il TY) non pesa per la porta Death'),
]
bz=[('癸','未','Gui Wei'),('乙','未','Yi Wei'),('乙','亥','Yi Hai'),('甲','辰','Jia Chen')]
com=P(
'<b>Perché te la porto: non riesco a trovare cosa ha fatto seguire il trend.</b>',
'Cosa ho già corretto nel software (letture mie, da validare). L\'ora del seme Gui Wei è compatta nel TY, e il software diceva «non segue». Ma il TY ha la porta Death, che per te «non porta benefici»: il seme compatto lì non lo rafforza (l\'ora Gui Wei ha fatto solo 6 pip). Lo stesso per Jia Shen 甲申: il software la segnava come «ora che vive nel TY, non segue», e ha fatto 67 pip con il trend. Tolte queste due voci, la bilancia resta comunque LONG 2 a 1.',
'I due contendenti. Lo ZF in Li genera il TY in Kun. Tutti e due sono untimely nel mese Hai. Il TY con la porta Death non riceve, quindi lo ZF non perde qi verso il TY.',
'Il Qi della data va su Kan: gli steli del giorno e del mese (Yi) nel cielo, il Tai Sui (Ren) nella terra. Kan è acqua nel mese Hai, al massimo della forza, e controlla lo ZF. In più lo ZF è tutto vuoto coi vuoti dell\'ora. Tutto questo per me dice «non segue», e invece il cross è sceso di 184 pip con il trend, con Lio SHORT forte.',
'L\'unica cosa che trovo per il «segue» è la porta View con lo ZF in Li, insieme al Commander, e il TY bloccato dalla porta Death.',
'Domanda: cosa toglie di mezzo Kan, e cosa fa seguire il trend?')
sec='<section class="card"><header><h2>USDJPY · 27/11/2024 · seme 152 · Gui Wei 癸未 · yin 5 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Il mercato HA seguito il trend. Il trend EMA era SHORT (al ribasso) e il prezzo è SCESO di 184 pip fra le 00 e le 21 GMT. L\'ora più forte: Jia Shen 甲申, 15-17 GMT, 67 pip con il trend.</p><p class="esito"><span>Trend SHORT</span><span>184 pip con il trend</span><span class="good">segue</span><span class="good">Lio SHORT forte, giusto</span><span class="bad">Bilancia del qimen: LONG 2 a 1, sbagliata</span></p><p>Carta dell\'ora del seme (Gui Wei, compatta nel TY): il software diceva «non segue».</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta conoscendo l\'esito, da validare)</h3>'+com+'</div></section>\n'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/USDJPY_2024-11-27.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>USDJPY 27/11/2024</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
