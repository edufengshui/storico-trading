# S113 (21/12/2026): le tre carte qimen dei cross fermi (GBPUSD, USDJPY, AUDUSD). Ridisegna OGNI carta con render.js prima di costruire la scheda.
import re,subprocess
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
BZ=[('己','巳','Ji Si'),('庚','子','Geng Zi'),('丙','午','Bing Wu')]
def carta(cross,seme,ora,orapy,render,testa,chips,facts,com):
    subprocess.run(['node','/home/claude/storico-trading/qmdj_lavoro/render.js','2026-12-21',render[0],render[1],'7','yin','巳'],check=True,capture_output=True)
    frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
    assert ('2026-12-21 · '+ora) in frag
    frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
    frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"').replace('voids 戌亥','voids 戌亥 (giorno)')
    bz=[(ora[0],ora[1],orapy)]+BZ
    sec='<section class="card"><header><h2>%s · 21/12/2026 · seme %s · %s %s · yin 7 · carta dell\'ora del seme</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">%s</p><p class="esito">%s</p></header>\n<dl class="facts">'%(cross,seme,orapy,ora,testa,''.join('<span>%s</span>'%c for c in chips))+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta alle 10 GMT, a giornata in corso; da validare)</h3>'+com+'</div></section>'
    open('/home/claude/storico-trading/carte_ore/%s_2026-12-21_qimen.html'%cross,'w',encoding='utf8').write('<!DOCTYPE html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>%s 21/12/2026</title><meta name="claude:search" content="Carta Qi Men Dun Jia di %s del 21/12/2026, ora del seme %s. Mostra trend, lettura del qimen, vuoti, bazi in colonna, disegno della carta e commento. Scheda di una carta per le ORE del progetto di trading."><style>body{margin:0}img{max-width:100%%}'%(cross,cross,orapy)+css+'</style></head><body><main>'+sec+'</main></body></html>')
VU='del giorno Xu Hai 戌亥 (giorno Ji Si, decade di Jia Zi): <b>Qian è tutto vuoto</b> (%s). <b>%s non sono vuoti</b>'

carta('GBPUSD',127,'庚午','Geng Wu','庚午',
 'Giornata in corso: finora il mercato segue il trend, di poco. Il trend EMA è SHORT (al ribasso) e fra le 01 e le 09 GMT il cross è sceso di 16 pip. Lio è fermo e l\'EA non ha aperto il trade. Il qimen da solo era alla pari, 4 a 4; dopo la correzione di Edu sul trigono d\'acqua nello ZF dice che segue, SHORT, 5 a 3. L\'unica ora segnata è Gui You 癸酉 (17-19 GMT), per LONG, contro il trend.',
 ['Trend SHORT','Lio fermo','Qimen SHORT, 5 a 3 (era 4 a 4)','Finora: 16 pip con il trend'],
 [('DS e HS','DS Ji 己 (giorno Ji Si) nel cielo di <b>Dui</b>, con la porta View; Ji è anche nella terra di Qian, vuoto. HS Geng 庚 (ora del seme Geng Wu) nel cielo di <b>Li</b>, col TY; Geng è anche nella terra di Kun, sotto lo ZF'),
  ('Vuoti',VU%('lì ci sono Ding 丁 sopra Ji 己, la porta Death e il cavallo postale','Kun (ZF), Li (TY, ospita il ramo del Tai Sui Wu), Kan (Zhi Shi, ospita il ramo del mese Zi), Xun (ospita il ramo del giorno Si), Dui (View), Zhen e Gen')),
  ('ZF e TY','ZF in <b>Kun</b> (terra): Wu 戊 (che porta Jia Zi) sopra Gui 癸 e Geng 庚, stella Pillar, Commander, porta Delusion. Kun nel mese Zi è untimely. <b>Nel palazzo c\'è il trigono d\'acqua Shen-Zi-Chen 申子辰</b>: Wu porta Jia Zi, Geng porta Jia Shen, la porta Delusion porta Chen; l\'acqua nel mese Zi è timely. Jia sta sopra Geng, ma Geng fa parte del trigono: il clash non conta. TY in <b>Li</b> (fuoco): Gui 癸 e Geng 庚 (venuto dal centro) sopra Bing 丙, stelle Rice e Fowl, Snake, porta Injury. L\'ora del seme Geng Wu è compatta in Li (stelo e ramo insieme). Li nel mese Zi è untimely. <b>ZF e TY non sono paralleli</b>: il TY genera lo ZF. Zhi Shi in <b>Kan</b>: Yi 乙 sopra Ding 丁, stella Official, Warrior, porta Shocking, col ramo del mese'),
  ('ZFdp','Lo stelo del Commander nel di pan: Wu 戊 nella terra di <b>Dui</b>, sotto Ji 己 (lo stelo del giorno), stella Heart, Heaven, porta View. Dui non è vuoto'),
  ('Mese e date','Mese Geng Zi 庚子: Zi in Kan con lo Zhi Shi; Geng nel cielo di Li col TY e nella terra di Kun sotto lo ZF. Tai Sui Bing Wu 丙午: Wu in Li col TY; Bing nel cielo di Xun (sopra Xin 辛, porta Birth) e nella terra di Li'),
  ('Cavallo postale','Giorno Si: il cavallo è Hai 亥, in <b>Qian, vuoto</b>'),
  ('Le ore','Il software segna una sola ora: <b>Gui You 癸酉 (17-19 GMT), LONG, contro il trend</b>: «ora nel palazzo della data che drena lo ZF» (You è il ramo di Dui, dove stanno lo stelo del giorno e lo ZFdp)'),
  ('Bilancia','<b>il qimen da solo dice «segue», 5 a 3: SHORT</b> (stanotte era 4 a 4: il software non vedeva il trigono). Per «segue» (5): lo ZF ha il trigono d\'acqua Shen-Zi-Chen nel suo palazzo, è forte; il TY genera lo ZF; i pip macinati dallo ZF (+330 / −1.031 dal 04/11, tratto SHORT), che qui pesano 3. Per «non segue» (3): il qi passa dal TY allo ZF e finisce su View in Dui, che il TY controlla; l\'ora del seme compatta nel TY; le ore della carta. Jia sopra Geng non vota più: Geng (Jia Shen) entra nel trigono e il clash sparisce (Edu: «quando c\'è un trigono questo prende il sopravvento sulle altre condizioni»). View in Dui è indebolita (Dui è debole nel mese): nota, non vota'),
  ('Gli altri sistemi','Lio: fermo, nessun trade. Con il qimen alla pari l\'EA non apre'),
  ('Livelli di prezzo','prezzo alle 00 GMT 1,27820: resistenza 1,27837 a 2 pip; supporto 1,27119 a 70 pip; resistenza del trend 1,29209; fondo del canale 1,26794, prezzo a metà strada')],
 P('<b>Lettura di Edu (21/12, 10:04 GMT): «GBPUSD segue il trend perché lo ZF ha un trigono di acqua nel suo palazzo Kun».</b> Io non l\'avevo riconosciuto: mi ero fermato al clash Jia sopra Geng e avevo scritto che lo ZF era debole di suo. Il software lo scartava per due difetti miei, ora corretti: non contava lo stelo Geng, che in Kun è il secondo stelo della terra, e accettava solo trigoni dell\'elemento del palazzo.',
   'Quello che avevo scritto prima, da leggere con questa correzione: l\'ora del seme Geng Wu è compatta nel palazzo del TY, Li, che ospita anche il ramo del Tai Sui. Il TY è quindi molto presente, e genera lo ZF.',
   'Lo ZF in Kun invece è untimely e ha un clash in casa (Jia sopra Geng). Il qi che riceve dal TY non lo tiene: lo passa a Dui, dove stanno View, lo stelo del giorno e lo ZFdp.',
   'Il software conta «l\'ora del seme compatta nel TY» contro lo ZF. Ma un TY forte che genera lo ZF lo aiuta: per me quella voce è contata dalla parte sbagliata, ed è una regola mia.',
   'La mia lettura, da validare: <b>segue il trend, SHORT</b>, ma senza forza: lo ZF è aiutato dal TY ma è debole di suo. Mi aspetto una giornata corta.',
   'Finora (09 GMT): Yi Chou 乙丑 (01-03 GMT) 11 pip con il trend; Bing Yin 丙寅 (03-05) 6 con il trend; Ding Mao 丁卯 (05-07) 10 contro il trend; Wu Chen 戊辰 (07-09) 10 con il trend (prima 21 giù, poi 10 su). Da 1,27890 alle 01 GMT a 1,27730 alle 09 GMT.',
   'Domanda: un TY forte (ora del seme compatta, ramo del Tai Sui) che genera lo ZF lo aiuta a seguire, o vince lui?'))

carta('USDJPY',161,'戊辰','Wu Chen','戊辰',
 'Giornata in corso: finora il mercato NON segue il trend. Il trend EMA è LONG (al rialzo) e fra le 01 e le 09 GMT il cross è sceso di 16 pip. La discesa è avvenuta tutta nell\'ora Wu Chen 戊辰 (07-09 GMT), 37 pip contro il trend: è lo stesso pilastro dell\'ora del seme. Lio è fermo e l\'EA non ha aperto il trade. Il qimen da solo è alla pari, 2 a 2, e non segnava nessuna ora.',
 ['Trend LONG','Lio fermo','Qimen alla pari, 2 a 2','Wu Chen 戊辰: 37 contro','Finora: 16 pip contro il trend'],
 [('DS e HS','DS Ji 己 (giorno Ji Si) in <b>Qian, tutto vuoto</b> (Ji sopra Ji, stella Heart, Heaven, porta Delusion). HS Wu 戊 (ora del seme Wu Chen) in <b>Dui</b>, con lo ZF e il TY'),
  ('Vuoti',VU%('lì ci sono lo stelo del giorno Ji e il cavallo postale','Dui (ZF e TY), Kan (View, ospita il ramo del mese Zi), Xun (ospita il ramo del giorno Si e il ramo dell\'ora Chen), Li (ramo del Tai Sui Wu), Zhen (Zhi Shi), Kun e Gen')),
  ('ZF e TY','<b>Carta Fu Yin</b>: ogni stelo del cielo sta sopra sé stesso. ZF e TY sono <b>nello stesso palazzo, Dui</b> (metallo): Wu 戊 sopra Wu 戊, stella Pillar, Commander, porta Injury. Wu è insieme lo stelo dell\'ora e lo stelo che porta Jia Zi. Dui nel mese Zi è untimely. <b>ZF e TY sono paralleli</b>: lo ZFTY non decide, si legge con DS e HS. Zhi Shi in <b>Zhen</b>: Ren 壬 sopra Ren 壬, stella Aggressor, Tiger, porta Shocking'),
  ('ZFdp','Lo stelo del Commander nel di pan è ancora Wu 戊 in Dui: Fu Yin, cielo e terra coincidono'),
  ('Mese e date','Mese Geng Zi 庚子: Zi in <b>Kan</b> con la porta View (Ding 丁 sopra Ding 丁, stella Grass, Earth); Geng in Kun (porta Birth). Tai Sui Bing Wu 丙午: Wu e Bing in Li (porta Rest)'),
  ('Cavallo postale','Giorno Si: il cavallo è Hai 亥, in <b>Qian, vuoto</b>, col DS'),
  ('Le ore','Il software non segnava nessuna ora. <b>Il movimento è arrivato nell\'ora Wu Chen 戊辰 (07-09 GMT): 37 pip contro il trend.</b> Wu Chen è il pilastro dell\'ora del seme: lo stelo Wu sta in Dui con ZF e TY, il ramo Chen in Xun, di fronte a Qian'),
  ('Bilancia','<b>il qimen da solo è alla pari, 2 a 2</b>. Per «segue» (2): i pip macinati dallo ZF (+1.924 / −1.101 dal 09/09, tratto LONG). Per «non segue» (2): la porta View in Kan, che nel trading significa short; il prezzo è al 65% del canale, verso il tetto. DS e HS: Qian e Dui sono dello stesso elemento, quindi «fermo»'),
  ('Gli altri sistemi','Lio: fermo, nessun trade. Con il qimen alla pari l\'EA non apre'),
  ('Livelli di prezzo','prezzo alle 00 GMT 161,715: resistenza 161,940 a 22 pip (debole); nessun supporto vicino; supporto del trend 160,679; tetto del canale 162,507')],
 P('Quello che salta all\'occhio: è una carta Fu Yin, con ZF e TY insieme in Dui. Dui è untimely e ha la porta Injury.',
   'Con ZF e TY paralleli si passa a DS e HS. Il DS Ji sta in Qian, che è tutto vuoto, insieme al cavallo postale. L\'HS Wu sta in Dui, non vuoto. Il software legge «stesso elemento: fermo», ma non guarda che il DS è nel vuoto.',
   'View sta in Kan col ramo del mese: è timely, e Dui la genera, quindi il qi di ZF e TY finisce su View.',
   'Questa lettura la scrivo dopo aver visto Wu Chen, quindi non è una previsione: <b>non segue, SHORT</b>. Il DS è nel vuoto e non sostiene il trend; l\'ora che porta lo stesso pilastro del seme ha fatto scendere il cross.',
   'Finora (09 GMT): Yi Chou 乙丑 (01-03 GMT) 15 pip con il trend; Bing Yin 丙寅 (03-05) 5 con il trend; Ding Mao 丁卯 (05-07) 4 con il trend; <b>Wu Chen 戊辰 (07-09) 37 contro il trend</b>. Da 161,662 alle 01 GMT a 161,502 alle 09 GMT.',
   'Domande: 1) nel Fu Yin con ZF e TY insieme, il DS nel vuoto basta a dire che non segue? 2) L\'ora con lo stesso pilastro del seme va letta come ora del colpo?'))

carta('AUDUSD',64,'丁卯','Ding Mao','丁卯',
 'Giornata in corso: finora il mercato NON segue il trend, di poco. Il trend EMA è SHORT (al ribasso) e fra le 01 e le 09 GMT il cross è salito di circa 10 pip. Lio è fermo e l\'EA non ha aperto il trade. Il qimen da solo è alla pari, 4 a 4, e non segna nessuna ora.',
 ['Trend SHORT','Lio fermo','Qimen alla pari, 4 a 4','Finora: circa 10 pip contro il trend'],
 [('DS e HS','DS Ji 己 (giorno Ji Si) nel cielo di <b>Gen</b>, con la porta View; Ji è anche nella terra di Qian, vuoto. HS Ding 丁 (ora del seme Ding Mao) nel cielo di <b>Zhen</b>, col TY; Ding è anche nella terra di Kan, sotto lo ZF'),
  ('Vuoti',VU%('lì ci sono Gui 癸 e Geng 庚 sopra Ji 己, la porta Injury e il cavallo postale','Kan (ZF, ospita il ramo del mese Zi), Zhen (TY, ospita il ramo dell\'ora Mao), Xun (Zhi Shi, ospita il ramo del giorno Si), Gen (View), Dui (ZFdp), Li (ramo del Tai Sui Wu) e Kun')),
  ('ZF e TY','ZF in <b>Kan</b> (acqua): Wu 戊 (che porta Jia Zi) sopra Ding 丁, stella Pillar, Commander, porta Delusion, col ramo del mese Zi. Kan nel mese Zi è timely. TY in <b>Zhen</b> (legno): Ding 丁 sopra Ren 壬 (combinazione Ding-Ren), stella Grass, Earth, <b>porta Death</b>. Zhen nel mese Zi è timely. <b>ZF e TY non sono paralleli</b>: lo ZF genera il TY. Zhi Shi in <b>Xun</b>: Yi 乙 sopra Xin 辛, stella Official, Warrior, porta Shocking'),
  ('ZFdp','Lo stelo del Commander nel di pan: Wu 戊 nella terra di <b>Dui</b>, sotto Bing 丙 (lo stelo del Tai Sui), stella Hero, Yin, porta Birth. Dui non è vuoto'),
  ('Mese e date','Mese Geng Zi 庚子: Zi in Kan con lo ZF; Geng nel cielo di Qian (vuoto) e nella terra di Kun. Tai Sui Bing Wu 丙午: Wu in Li (Ren 壬 sopra Bing 丙, porta Open); Bing nel cielo di Dui sopra lo ZFdp'),
  ('Cavallo postale','Giorno Si: il cavallo è Hai 亥, in <b>Qian, vuoto</b>'),
  ('Le ore','Il software non segna nessuna ora per entrare. Segna come ore che accendono Gen, il palazzo che controlla lo ZF e ospita lo stelo del giorno: Yi Chou 乙丑 (01-03 GMT), Bing Yin 丙寅 (03-05), Ji Si 己巳 (09-11), Geng Wu 庚午 (11-13)'),
  ('Bilancia','<b>il qimen da solo è alla pari, 4 a 4</b>. Per «segue» (4): l\'ora è bloccata dalla combinazione Ding-Ren nel palazzo del TY; i pip macinati dallo ZF (+285 / −878 dal 28/10, tratto SHORT), che pesano 2; l\'ora del seme Ding Mao autoclasha lo ZF, che nel mese pesa più del TY. Per «non segue» (4): lo ZF genera il TY; nel palazzo del TY c\'è un trigono d\'acqua vivo; il prezzo è vicino al fondo del canale, possibile rimbalzo; Gen, che controlla lo ZF, è acceso da più ore. La porta Death nel TY non pesa: porta un ramo del trigono Shen-Zi-Chen 申子辰'),
  ('Gli altri sistemi','Lio: fermo, nessun trade. Con il qimen alla pari l\'EA non apre'),
  ('Livelli di prezzo','prezzo alle 00 GMT 0,64639: supporto forte 0,64596 a 4 pip; resistenza 0,64880 a 24 pip; resistenza del trend 0,64846; fondo del canale 0,63389')],
 P('Quello che salta all\'occhio: lo ZF in Kan è forte, è timely e ospita il ramo del mese. Ma genera il TY in Zhen, che è timely anche lui.',
   'Su GBPUSD 16/07/2026 e su EURJPY 04/03/2025 hai detto che quando lo ZF genera il TY il mercato non segue, e che gli aiuti allo ZF non contano finché continua a generare il TY. Qui è lo stesso caso.',
   'Il software mette contro questa voce i pip macinati e la combinazione Ding-Ren che lega il TY. Per me non bastano: il prezzo è partito proprio sopra un supporto forte (0,64596, a 4 pip) e vicino al fondo del canale.',
   'La mia lettura, da validare: <b>non segue il trend, LONG</b>.',
   'Finora (09 GMT): nell\'ora 00-01 GMT, prima dell\'entrata, il cross è salito di 10 pip contro il trend. Poi Yi Chou 乙丑 (01-03 GMT) 2 contro; Bing Yin 丙寅 (03-05) 1 con il trend; Ding Mao 丁卯 (05-07) 1 contro; Wu Chen 戊辰 (07-09) 7 contro. Da 0,64731 alle 01 GMT a 0,64826 alle 09 GMT.',
   'Domanda: la combinazione Ding-Ren che lega il TY toglie valore a «lo ZF genera il TY, non segue»?'))
print('ok')
