import re
frag=open('/home/claude/qm/carta.html',encoding='utf8').read()
frag=re.sub(r'<[^>]*onclick="document\.getElementById\(\'qimen-full-chart\'\)\.remove\(\)"[^>]*>[^<]*</[a-z]+>','',frag)
frag=re.sub(r' onclick="[^"]*"','',frag).replace('id="qimen-full-chart"','class="qm" data-qc="1"')
P=lambda *a:''.join('<p>%s</p>'%x for x in a)
facts=[
('Le ore','Fino alle 13 GMT quasi fermo: Gui Chou 癸丑 (01-03 GMT) 10 pip con il trend, Bing Chen 丙辰 (07-09) 14 contro, le altre sotto i 5 pip. <b>Ji Wei 己未 (13-15 GMT) 51 pip contro il trend</b>: è il movimento della giornata. Poi Geng Shen 庚申 (15-17) 18 con il trend, e fino a sera fermo'),
('DS e HS','DS Wu 戊 nel cielo di <b>Dui</b> (stella Assistant, porta Delusion), sopra Ding 丁, e nella terra di Xun. HS Ren 壬 nel cielo di <b>Qian</b>, insieme al TY, e nella terra di Li, sotto lo ZF'),
('ZF','in Li: stella Official, porta Birth, che è anche lo Zhi Shi. Gui 癸 sopra Ren 壬. Gui è lo stelo del Commander (Jia Yin 甲寅). In Li sta il ramo dell\'anno, Wu 午. Nel mese You 酉 (metallo) Li (fuoco) è untimely'),
('TY','in Qian: stella Hero, porta View, Ren 壬 sopra Bing 丙 (lo stelo dell\'anno, Tai Sui). In Qian sta il ramo dell\'ora della carta, Xu 戌. Li (fuoco) controlla Qian (metallo): lo ZF controlla il TY. Ma Qian nel mese You è timely. Ren (Jia Chen 甲辰) clasha Xu 戌 del suo palazzo: clash interno'),
('Il ponte','Fra i due sta Kun (terra): Li genera Kun, Kun genera Qian. In Kun: stella Aggressor, porta Injury, Ji 己 sopra Geng 庚 e Yi 乙, e il ramo del giorno, Shen 申'),
('Mese','Lo stelo del mese Ding 丁 sta nel cielo di Gen (porta Shocking) e nella terra di Dui, sotto il DS. Il ramo del mese You 酉 sta in Dui'),
('Vuoti','del giorno Yin Mao 寅卯: <b>Zhen è tutto vuoto</b> (Bing 丙 nel cielo, porta Open). Gen ha Yin 寅 (yang) vuoto e nel di pan Gui 癸 (yin): coi vuoti del giorno <b>Gen non è vuoto</b>. Dell\'ora Zi Chou 子丑: <b>Kan è tutto vuoto</b> (porta Death); Gen ha Chou 丑 (yin) vuoto e Gui (yin) nel di pan: coi vuoti dell\'ora <b>Gen è vuoto</b>. Li, Qian e Kun non sono vuoti'),
('Bilancia','LONG 2 a 0, sbagliata. Tutte e due per «segue»: lo ZF controlla il TY (con Birth); il clash interno nel palazzo del TY, che lo indebolisce'),
]
bz=[('壬','戌','Ren Xu'),('戊','申','Wu Shen'),('丁','酉','Ding You'),('丙','午','Bing Wu')]
com=P(
'In breve: è la carta di EURJPY 29/09 girata dall\'altra parte. Lì il ponte portava dal TY allo ZF e l\'ora nel ponte faceva seguire. Qui il ponte porta dallo ZF al TY: Li genera Kun, Kun genera Qian. L\'ora Ji Wei 己未 è completa in Kun e passa il qi dello ZF al TY: il cross va contro il trend.',
'La base della carta. Lo ZF controlla il TY, e per questo il software dice «segue». Ma lo ZF in Li è untimely nel mese You, mentre il TY in Qian è timely e ha con sé l\'HS e View. Un debole che controlla un forte: per me il controllo non riesce, e resta la strada lunga, quella che passa da Kun.',
'L\'ora. Ji 己 sta nel cielo di Kun (attivo, per la tua regola sul tian pan) e Wei 未 è un ramo di Kun: stelo e ramo dell\'ora nello stesso palazzo, il ponte. In più Ji è Jia Xu 甲戌: porta Xu 戌, che è un ramo di Qian ed è il ramo dell\'ora della carta. Lo stelo dell\'ora ha già dentro il ramo del TY.',
'Il ramo dell\'ora e lo ZF. Wei 未 si combina con Wu 午, il ramo di Li (Wu-Wei 午未): in quell\'ora il palazzo dello ZF è legato e tirato verso Kun.',
'L\'ora dopo. Geng Shen 庚申 (15-17 GMT) torna indietro di 18 pip con il trend. Shen 申 è ancora un ramo di Kun, ma Geng 庚 in Kun sta nel di pan: passivo, «tiene a sé e richiama», come Ren Yin nella carta di EURUSD 15/10.',
'Cosa non torna. Il software segna Bing Chen 丙辰 (07-09) come autoclash del TY: Bing sta nella terra di Qian e Chen 辰 clasha Xu 戌. Ha fatto solo 14 pip contro il trend. E per Ji Wei non ha nessuna forma: il ponte nel software c\'è solo nel verso TY → ZF.',
'Domanda: Ji Wei la leggi così, come l\'ora completa nel ponte, che qui porta il qi dallo ZF al TY? E la combinazione Wu-Wei con il palazzo dello ZF conta?')
sec='<section class="card"><header><h2>USDCHF · 01/10/2026 · seme 83 · Ren Xu 壬戌 · yin 4 · carta per le ORE</h2><p style="font-size:1.1rem;font-weight:600;margin:8px 0 0">Il mercato NON ha seguito il trend. Il trend EMA era LONG (al rialzo) e il prezzo è SCESO di 47 pip fra le 00 e le 21 GMT. La discesa sta tutta in un\'ora: Ji Wei 己未, 13-15 GMT, 51 pip contro il trend.</p><p class="esito"><span>Trend LONG</span><span>47 pip contro il trend</span><span class="bad">non segue</span><span class="good">Lio SHORT media, giusto</span><span class="bad">Bilancia del qimen: LONG 2 a 0, sbagliata</span></p><p>Carta per l\'ora Ji Wei 己未: il cross resta fermo per tutta la mattina, poi in due ore perde 51 pip e ne riprende 18 nell\'ora dopo. Il software non segna quest\'ora con nessuna forma.</p></header>\n<dl class="facts">'+''.join('<div><dt>%s</dt><dd>%s</dd></div>'%f for f in facts)+'</dl><div class="row"><table class="bz"><thead><tr><th>Ora</th><th>Giorno</th><th>Mese</th><th>Anno</th></tr></thead><tbody><tr>'+''.join('<td>%s</td>'%b[0] for b in bz)+'</tr><tr>'+''.join('<td>%s</td>'%b[1] for b in bz)+'</tr><tr>'+''.join('<td style="font-family:var(--body);font-size:.85rem">%s</td>'%b[2] for b in bz)+'</tr></tbody></table></div>\n<div class="chart">'+frag+'</div><div class="com"><h3>Lettura di Claude (scritta conoscendo l\'esito, da validare)</h3>'+com+'</div></section>\n'
open('sec.html','w',encoding='utf8').write(sec)
css=open('/home/claude/qm/oap_pagina.css',encoding='utf8').read()
open('index.html','w',encoding='utf8').write('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0}img{max-width:100%}'+css+'</style></head><body><main>'+sec+'</main></body></html>')
print(len(sec))
