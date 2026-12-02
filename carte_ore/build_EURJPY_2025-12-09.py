import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
facts=[
('Le ore','Jia Chen 甲辰 (07-09 GMT) 39 con il trend. Yi Si 乙巳 (09-11) 28 contro. <b>Bing Wu 丙午 (11-13 GMT) 20 pip con il trend</b>. <b>Wu Shen 戊申 (15-17 GMT) 52 pip con il trend</b>: è l\'ora più forte. Ji You 己酉 (17-19) 17 contro. Le altre sotto i 15 pip'),
('Lo stesso giorno su GBPUSD','Stessa carta, stesso trend LONG, 28 pip contro. Fino alle 11 GMT i due cross fanno la stessa strada (Jia Chen con il trend, Yi Si contro). Si dividono a Bing Wu 丙午: GBPUSD 15 contro, EURJPY 20 con. A Wu Shen 戊申 GBPUSD resta fermo, EURJPY fa 52 con'),
('DS e HS','DS Ren 壬 nel cielo di <b>Gen</b> (stella Hero, porta Shocking). HS Geng 庚 nel cielo di <b>Zhen</b>, insieme al TY, e nella terra di Kun, sotto lo ZF'),
('ZF','in Kun: stella Grass, porta Injury (in tomba), Xin 辛 sopra Geng 庚 e Yi 乙. Xin è lo stelo del Commander (Jia Wu 甲午). Nel mese Zi 子 (acqua, inverno) Kun è untimely'),
('TY','la stella Rice, in Zhen: porta Open, Geng 庚 e Yi 乙 sopra Ji 己. Zhen (legno) controlla Kun (terra): il TY controlla lo ZF'),
('Il ponte','Li, con Bing 丙 sopra Ren 壬, la stella Heart e la porta Birth. Zhen genera Li, Li genera Kun: ponte dal TY allo ZF. Nel mese Zi il fuoco di Li è senza forza'),
('Di fronte allo ZF','Gen: stella Hero, che contiene Wu 午, porta Shocking, Ren 壬 sopra Gui 癸, con il DS'),
('Vuoti','del giorno Yin Mao 寅卯: <b>Zhen è tutto vuoto</b> (il palazzo del TY), ma d\'inverno è molto timely. Gen ha Yin 寅 (yang) vuoto e Gui 癸 (yin) nel di pan: coi vuoti del giorno <b>Gen non è vuoto</b>. Dell\'ora Chen Si 辰巳: <b>Xun è tutto vuoto</b>. <b>Kun e Li non sono vuoti</b>'),
('Bilancia','SHORT 5 a 1, sbagliata. Per «non segue»: l\'ora controlla il giorno, il giorno sopra Geng, la porta Injury in tomba, lo ZF sopra Geng, e le ore della carta (Bing Wu e Wu Shen). Per «segue»: la penalità nel palazzo del TY (Geng sopra Ji)'),
]
bz=[('庚','子','Geng Zi'),('壬','子','Ren Zi'),('戊','子','Wu Zi'),('乙','巳','Yi Si')]
com=P(
'Perché te la porto. È la stessa carta di GBPUSD 09/12/2025, che hai già letto tu: stesso giorno, stessa ora Geng Zi 庚子, stesso yin 4, stesso trend LONG. Su GBPUSD la tua lettura è giusta: 28 pip contro il trend. Su EURJPY la stessa carta fa 99 pip con il trend.',
'Le ore. La tua lettura di Bing Wu 丙午: «Lo ZF fa un autoclash con Wu contenuto dentro Hero nel palazzo opposto e Bing che da lì clasha e combina con Xin». Su GBPUSD l\'ora va contro il trend di 15 pip. Su EURJPY la stessa ora va con il trend di 20 pip. Wu Shen 戊申: Wu 戊 portato da Shen 申 in Kun clasha Xin 辛 del Commander (la tua lettura di USDJPY 30/07/2026, «il palazzo cede a favore del TY»). Su EURJPY fa 52 pip con il trend.',
'Cosa concludo. Dentro la carta non c\'è niente che distingua i due cross: palazzi, steli, vuoti, mese e giorno sono identici. Quindi questa carta non la spiego con il qimen, e non è la tua lettura a essere sbagliata: è il qimen che da solo non può dire quale dei due cross segue.',
'Quanto pesa. Ho contato nei sei anni le coppie di cross con la stessa carta nello stesso giorno, lo stesso trend e tutti e due sopra i 10 pip: 247 coppie. In 4 su 10 un cross segue e l\'altro no.',
'Chi li distingue. Lio, che legge il seme intero e non solo il suo ramo: su EURJPY (seme 181) diceva LONG media, giusto. Su GBPUSD (seme 133) era fermo. Per me in questi giorni il verso lo deve dare Lio e il qimen dice solo in quali ore si muove.',
'Domanda: quando due cross hanno la stessa carta e lo stesso trend, nel qimen c\'è qualcosa che li distingue?')
sec='<section class="card"><header><h2>EURJPY · 09/12/2025 · seme 181 · Geng Zi 庚子 · yin 4 · carta per le ORE</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Il mercato HA seguito il trend. Il trend EMA era LONG (al rialzo) e il prezzo è SALITO di 99 pip fra le 00 e le 21 GMT. L\'ora più forte: Wu Shen 戊申, 15-17 GMT, 52 pip con il trend.</p><p class="esito"><span>Trend LONG</span><span>99 pip con il trend</span><span class="good">segue</span><span class="good">Lio LONG media, giusto</span><span class="bad">Bilancia del qimen: SHORT 5 a 1, sbagliata</span></p><p>Carta per le ore Bing Wu 丙午 e Wu Shen 戊申: il software le segna tutte e due «non segue». Tutte e due vanno con il trend. Un trade contro il trend aperto alle 11 GMT avrebbe perso 65 pip fino alle 21.</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta conoscendo l\'esito)</h3>'+com+'</div></section>\n'
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('index.html','w',encoding='utf8').write('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><title>EURJPY 09/12/2025</title><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print(len(sec))
