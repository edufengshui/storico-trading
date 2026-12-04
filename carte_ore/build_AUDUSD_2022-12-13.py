import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
frag=frag.replace('voids 辰巳','voids 辰巳 (giorno)')
facts=[
('DS e HS','DS Geng 庚 nel cielo di <b>Kan</b> e nella terra di <b>Kun</b>, sotto il TY. HS Ren 壬 (ora del seme Ren Wu) nel cielo di <b>Kun</b>, col TY, e nella terra di <b>Zhen</b>, sotto lo ZF'),
('Vuoti','del giorno Chen Si 辰巳 (il giorno Geng Zi sta nella decade di Jia Wu): <b>Xun è tutto vuoto</b> (c\'è la porta View). <b>Zhen (ZF), Kun (TY), Kan (ramo del mese Zi), Gen, Li, Qian e Dui non sono vuoti</b>'),
('ZF','in <b>Zhen</b> (legno): stella Heart, porta Delusion, Ji 己 sopra Ren 壬. Nel mese Zi (acqua) il legno è nutrito: <b>Zhen è timely</b>'),
('TY','in <b>Kun</b> (terra): stella Aggressor, porta Shocking, Ren 壬 sopra Gui 癸 e Geng 庚. D\'inverno la terra è debole: <b>Kun è untimely</b>. Il legno di Zhen controlla la terra di Kun: <b>lo ZF controlla il TY</b>'),
('Mese e date','Mese Ren Zi 壬子: Zi sta in <b>Kan</b> (acqua), che genera lo ZF. Tai Sui Ren Yin 壬寅: Ren nel cielo di Kun (TY), il ramo Yin in Gen'),
('Cavallo postale','Giorno Geng Zi 庚子: il cavallo è Yin 寅, in <b>Gen</b>, di fronte a Kun: <b>clasha il TY</b>. Yin non è vuoto'),
('Le ore','Quasi fermo fino alle 13 GMT (Ji Mao 己卯 05-07, compatta nello ZF, 10 con; Ren Wu 壬午 11-13, ora del seme, 17 con). Dato americano sull\'inflazione alle 13:30 GMT: <b>Gui Wei 癸未 (13-15) 108 pip con il trend</b>. Poi Jia Shen 甲申 (15-17) 23 contro, Yi You 乙酉 (17-19) 14 contro'),
('L\'ora del dato','<b>Gui Wei è compatta nel TY</b>: Gui nella terra di Kun, Wei ramo di Kun. Per la regola dell\'ora compatta nel TY doveva andare contro il trend: è andata con il trend di 108 pip. Gui sta anche nel cielo di <b>Kan</b>, il palazzo del ramo del mese che genera lo ZF'),
('Bilancia','LONG 2 a 1 (segue), giusta. Per «segue»: lo ZF controlla il TY; il cavallo da Gen clasha il TY. Per «non segue»: il giorno colpito. L\'ora Gui Wei non è nella bilancia (le ore compatte nel TY votano solo per l\'ora del seme)'),
]
bz=[('壬','午','Ren Wu'),('庚','子','Geng Zi'),('壬','子','Ren Zi'),('壬','寅','Ren Yin')]
com=P(
'<b>Perché te la porto: all\'ora del dato americano l\'ora compatta nel TY va quasi sempre con il trend (6 volte su 8 sopra i 40 pip), contro la regola. Questa è la più grossa.</b>',
'La carta è chiara: lo ZF in Zhen è legno timely d\'inverno, nutrito da Kan; il TY in Kun è terra untimely e lo ZF lo controlla. Il cavallo da Gen colpisce il TY. Segue.',
'La mia lettura dell\'ora: Gui Wei accende Kun, ma Kun è il palazzo che lo ZF controlla. Accendere un TY debole e controllato lo mette sotto il colpo dello ZF: è lo ZF che vince, e il dato fa solo correre il trend. In più lo stelo Gui è attivo nel cielo di Kan, che genera lo ZF.',
'Ho provato a separare i casi col tempo del TY, con lo ZF che lo controlla o no, con lo stelo nel cielo o nella terra: nessuna di queste cose li separa. Quindi la mia lettura non basta.',
'Domanda: all\'ora del dato, l\'ora compatta nel TY fa correre il trend. È perché il TY che si accende viene colpito dallo ZF, o c\'è un\'altra cosa che non vedo?')
sec='<section class="card"><header><h2>AUDUSD · 13/12/2022 · seme 67 · Ren Wu 壬午 · yin 7 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Il mercato HA seguito il trend. Il trend EMA era LONG (al rialzo) e il prezzo è SALITO di 102 pip fra le 00 e le 21 GMT. L\'ora più forte: Gui Wei 癸未, 13-15 GMT, 108 pip con il trend, all\'uscita del dato americano sull\'inflazione.</p><p class="esito"><span>Trend LONG</span><span>102 pip con il trend</span><span class="good">segue</span><span>Lio: nessun segnale</span><span class="good">Bilancia del qimen: LONG 2 a 1, giusta</span></p><p>Prima del dato (00-13 GMT): con il trend, poco (circa 25 pip). Durante il colpo (13-15 GMT, Gui Wei): 108 con il trend. Dopo (15-21 GMT): circa 40 contro il trend, ritracciamento.</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta conoscendo l\'esito, da validare)</h3>'+com+'</div><div class="com"><h3>Lettura di Edu</h3><p>(in attesa)</p></div></section>\n'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('/home/claude/storico-trading/carte_ore/AUDUSD_2022-12-13.html','w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>AUDUSD 13/12/2022</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print('ok')
