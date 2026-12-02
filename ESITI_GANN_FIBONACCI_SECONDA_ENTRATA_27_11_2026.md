# ESITI 27/11/2026 — qimen quando Lio è fermo, Gann, Fibonacci, seconda entrata sul ritracciamento

Chat del 27/11/2026 (aperta con "Trading - leggi ripartenza S78"). La seconda entrata è CABLATA e caricata (vedi punto 5 e
RIPARTENZA_27_11_2026_S79.md); il resto è solo misura. Script: gann_fibo/*.py, qmdj_lavoro/qimen_lio_fermo.js,
qmdj_lavoro/trend_consumato.js, misura_vivo_fermi.js. Periodi: 2020-23 · 2024-26 (storico fino al 16/10/2026).

## 1. 27/11: nessun trade, controllato
Lio fermo su tutti e nove: sette cross per "clash giorno/mese: la carta non scioglie" (giorno Yi Si nel mese Hai), USDJPY ed EURGBP
per EMA non consolidata. Rifatto il calcolo col feed ricostruito: stesso risultato. Già successo l'8, 9, 21/10 e il 2/11.

## 2. Edu: "Quando Lio è fermo dovrebbe agire il qimen per il quale il clash non è importante"
Misura (qimen = bilancia, da solo, sulle carte ferme di Lio; pip prima dello spread):
- clash giorno/mese: qimen giusto 52,8% (231, +724 pip) · 54,7% (234, +537); il mercato segue il trend 52,5% · 53,1%;
  scarto 1: 49,0% · 59,0%; scarto 2: 62,1% · 53,1%; scarto 3+: 49,3% · 47,2%.
- pareggio non sciolto: 51,0% (394) · 51,7% (302).
Il clash non disturba il qimen (va come gli altri giorni), ma resta intorno al 50%: NON mandato all'EA. Proposto: scrivere il
verdetto del qimen nel registro in avanti anche quando Lio è fermo. In attesa di Edu.
Verdetti del qimen del 27/11 (Edu li ha tradati A MANO verso le 07 GMT): EURUSD SHORT (segue, 5 a 2), GBPUSD LONG (2 a 1),
USDCHF LONG (2 a 1); AUDUSD, USDCAD, NZDUSD, EURJPY fermi. ESITO DA GUARDARE (chiusura 21:00 GMT).

## 3. Gann (un amico trader di Edu lo usa)
Circa 40 regole sul verso della giornata (00:00 -> 21:00): metà del campo, ottavi, angoli 2x1/1x1/1x2, cicli di tempo, quadrato
del 9, swing, ritracciamenti, combinazioni col trend EMA: tutte fra 47% e 52%. Ancorato all'inizio del nostro trend (idea di Edu):
uguale. Unica cosa che tiene: TREND CONSUMATO (oltre 360° sul quadrato del 9 dal giorno del giro dell'EMA, o trend di 22+ giorni):
il mercato segue 48,1% (636) · 43,8% (347). Su Lio contro il trend 70,4% · 68,8% (altri giorni 66,2% · 64,5%); qimen "non segue"
a trend consumato 54,8% (259) · 60,1% (148). Nella bilancia come 1 punto: 52,0% -> 52,1% · 52,1% -> 52,6%. Edu: "Non sono convinto".

## 4. Fibonacci (entrata sul livello durante il giorno, nel verso del trend; gamba dall'inizio del trend)
Livelli di Fibonacci 47,9% · 46,9%, circa -1 pip netto; livelli qualunque 47,8% · 47,5%: UGUALI. Stop e obiettivo, età del trend,
giorni di Fibonacci: niente. ATTENZIONE AL METODO: coi soli prezzi orari l'entrata "sul livello" conta solo i tocchi finiti oltre e
dà un falso -9 pip; si entra al prezzo orario in cui il livello risulta raggiunto.

## 5. SECONDA ENTRATA sul ritracciamento nei trade di Lio (l'unica cosa buona di oggi)
Se durante il giorno il prezzo va CONTRO Lio di X volte il campo medio giornaliero (20 giorni), seconda entrata al prezzo orario,
uscita 21:00, 1,5 pip di spread:
- X 0,2: 68,3% (1.399), +18,6 pip a trade · 61,3% (1.267), +11,9. X 0,3: 66,4% · 60,6%. X 0,5: 61,9% · 55,3%. X 1,0: 54,7% · 54,2%.
- Prima entrata di Lio: 66,4%, +19,7 · 63,0%, +15,3. Cioè dopo il ritracciamento la previsione di Lio vale quanto all'apertura.
- Per forza (X 0,2): forte 80,7%, +32,8 · 66,4%, +18,2; media 65,7% · 59,7%; debole 55,2% · 56,1% (+4: non vale).
- Per ora (X 0,2): raggiunto entro le 07 GMT 68,4%, +22,3 · 62,5%, +16,5; dopo le 16 GMT +6 · +2.
- Col trend o contro il trend: uguale. EURGBP, GBPUSD, NZDUSD deboli nel 2024-26.
- Totale pip: sola 00:00 48.743 · 35.256; 00:00 + seconda a 0,2: 74.774 · 50.293. UNO STOP COSTA SEMPRE: stop a 0,5 del campo
  37.624 · 29.320.
- DAL VIVO (23/10-26/11, 68 trade di Lio, +410 pip): seconda entrata a 0,2: 46 trade, 33 vinti, +346 pip; entro le 07 GMT 22 trade,
  19 vinti, +278. Forti: prima entrata 19 su 33, +29 pip; seconda entrata 19 su 25, +185.
LIMITI: è esposizione doppia nei giorni in cui Lio sbaglia; lo storico di Lio è più alto del vivo (voci per forma); pochi casi dal vivo.

REGOLA ESATTA CABLATA (Edu: "Procedi"): solo Lio forte e medio, controllo a ogni ora piena dalle 02 alle 07 GMT, X 0,2, lotto 0,01.
Misura della regola esatta (gann_fibo/lio_seconda_ea.py): seconda entrata 73,1% (572), +28,2 pip · 63,8% (538), +19,5;
prima entrata degli stessi forti e medi 71,7%, +25,3 · 64,9%, +17,7; totale pip 47.570 -> 63.727 · 31.273 -> 41.772.
Con X 0,15: 74,2% · 62,9%; 0,25: 73,9% · 63,1%; 0,30: 72,8% · 63,8% (la soglia conta poco).
Dal vivo (forti e medi, 53 trade, 30 vinti, +327 pip): seconda entrata 14 trade, 13 vinti, +216 pip.
Il campo medio oggi: EURUSD 57 pip, USDCHF 51, USDCAD 59, USDJPY 67, EURGBP 19 (0,2 = 11, 10, 12, 13, 4 pip).

## 6. Fibonacci dall'apertura delle 00:00 e sulle svolte dello zig-zag (chiesti da Edu dopo la seconda entrata)
- Dall'apertura delle 00:00 (gann_fibo/fibo_apertura.py; seconda entrata, forti e medi, ore 02-07, distanza in frazione del campo
  medio): 0,236 73,8% · 63,9% (+31 · +20 pip); 0,20 73,1% · 63,8%; 0,30 72,8% · 63,8%; 0,382 73,2% · 60,5%; 0,45 68,8% · 62,3%;
  0,618 63,5% · 64,6% (+40 · +32, 63 e 65 casi); 0,70 62,5% · 60,5%. Curva regolare, nessun salto sui numeri di Fibonacci. Col campo
  del giorno prima al posto della media: uguale. Più vicino il livello, più casi con la stessa percentuale (0,10: 913 · 823 trade,
  73,8% · 64,3%): LA SECONDA ENTRATA RENDE QUANTO LA PRIMA (28 contro 25 pip · 20 contro 18), è soprattutto più esposizione su Lio.
- Svolte dello zig-zag (gann_fibo/fibo_zigzag.py; Edu: "Di solito il Fibonacci parte da un importante reverse del trend"): svolta =
  ritorno di 0,5 / 1 / 1,5 / 3 campi medi; gamba fra le ultime due svolte; entrata nel verso della gamba al livello, prezzo orario.
  Uscita alle 21:00: Fibonacci 49,0% · 48,6% (svolta 0,5), 49,1% · 48,4% (1), 51,2% · 49,2% (1,5), 51,9% · 48,8% (3);
  rapporti qualunque 48,8% · 48,0%, 49,5% · 47,3%, 50,0% · 48,3%, 50,8% · 52,7%. UGUALI, intorno al 50%.
  Con obiettivo (ritorno alla svolta) e stop, svolta di 3 campi: Fibonacci +5,0 · +2,9 pip a trade (594 · 441), qualunque +4,5 · +1,0:
  un piccolo effetto di ripresa dopo le svolte grandi, non legato ai numeri di Fibonacci.
  Con Lio nello stesso verso della gamba (svolta 1,5): 68,5% (203) · 65,1% (169); Lio nel verso opposto 43,3% · 46,4%: è Lio, non il livello.
CONCLUSIONE: Fibonacci non aggiunge niente, comunque lo si agganci. Strada chiusa salvo regole precise di un trader.

## 7. Fibonacci agganciato ai JieQi (Edu: "Se lo agganciano ai JieQi?") — gann_fibo/fibo_jieqi.py
Ancora = prezzo orario all'istante del JieQi (GMT). Due serie: i 24 termini e i soli 12 Jie.
- Gamba dal JieQi al prezzo più lontano raggiunto, entrata sul ritracciamento nel verso della gamba, uscita 21:00:
  24 termini Fibonacci 47,9% · 47,1% (-2,3 pip), qualunque 47,8% · 47,7%; 12 Jie Fibonacci 48,6% · 47,5%, qualunque 48,4% · 47,4%. UGUALI.
  Con Lio nello stesso verso 61,0% · 60,9%; nel verso opposto 39,4% · 40,9%: decide Lio.
- Livelli dal prezzo del JieQi misurati col campo del termine precedente (A ± r × campo), attraversamento: prosegue 47-51% sia coi
  rapporti di Fibonacci sia coi qualunque.
- Giorno del JieQi: il mercato segue il trend EMA 46,9% · 46,7% nel giorno del Jie (414 · 306), 46,1% · 51,2% nel giorno del Qi;
  Lio nel giorno del Jie 70,1% (154) · 68,3% (101), negli altri giorni 66,5% · 64,3%. Giorni di Fibonacci dal Jie (5, 8, 13, 21): 50,8% · 51,1%.
CONCLUSIONE: nemmeno agganciato ai JieQi. Unico spunto, debole: nel giorno del Jie il mercato segue il trend un po' meno (47%).

## 8. Un numero ricorrente in ore dentro il trend? (Edu: "a distanze di 17 o 27 ore c'è un ritracciamento?") — gann_fibo/ritmo_ore.py
Barre orarie, movimento nel verso del trend EMA12 diviso per il campo medio. NESSUN RITMO che tenga nei due periodi.
- Ora del giorno (GMT): nessuna ora va contro (o col) trend in tutti e due i periodi.
- Ore dall'inizio del trend (1-312): 2 ore "significative" nei due periodi (la 7ª col trend, la 199ª contro) su 312 guardate: caso.
  Ora 17: -2,0 · -2,3 millesimi di campo (t -0,5); ora 27: -5,2 · -1,2 (t -1,4 · -0,3): niente.
- Autocorrelazione a 1-120 ore: nessuna distanza sopra la soglia nei due periodi (17 ore: -2,3 · +1,4; 27 ore: +1,7 · -2,9 millesimi).
- Distanza fra l'inizio di un ritracciamento (ritorno di 0,3 campi) e il successivo: mediana 25 ore in tutti e due i periodi
  (2.696 · 2.104 ritracciamenti), ma distribuzione larga, senza picchi: 17 ore 2,4% · 1,9%, 27 ore 2,1% · 1,2%, come le vicine.

## 9. Le ore cinesi dentro il trend (Edu: "Sì, pensavo alle ore cinesi") — gann_fibo/ritmo_ore_cinesi.py
Pilastro dell'ora in GMT (Zi = 23-01). Movimento dell'ora nel verso del trend EMA12, millesimi di campo medio; ampiezza rispetto
alla media di quell'ora dell'orologio. Relazioni SINGOLE, una per volta (limite: Edu vuole le indicazioni lette insieme).
- Ramo dell'ora: solo Zi (23-01 GMT) va col trend nei due periodi (+4,3 · +3,4 millesimi, t +3,8 · +2,5): circa un quarto di pip, inutile.
- Ramo dell'ora col ramo del giorno (clash, liu he, san he, penalità, danno, stesso): niente (clash +1,9 · +0,2).
- Ramo dell'ora nel vuoto del giorno: -0,3 · -4,0 (solo il secondo periodo). Col ramo del mese: clash -0,9 · -3,4; niente che tenga.
- Stelo dell'ora con lo stelo del giorno: niente che tenga nei due periodi (ora genera il giorno -1,6 · -4,5; giorno genera l'ora -2,3 · +3,4).
- Ramo dell'ora col ramo del seme del cross: niente (tutto fra -1 e +1).
- Ampiezza: nessuna relazione muove il prezzo più del normale (tutte fra 0,95 e 1,06).
Le ore dello schema del Commander (qimen) erano già state misurate il 28/10/2026 (S63): in media come le ore normali; tiene solo
"fu yin + ramo opposto" (36-38% col trend). Strada ancora aperta: le carte con lo schema completo, lette una per una con Edu.

## 10. L'ora del qimen per scegliere QUANDO fare la seconda entrata (Edu 27/11: "Ore qimen") — qmdj_lavoro/ore_seconda.js
Trade di Lio forti e medi (1.877 · 1.779). Seconda entrata all'apertura della prima ora dello schema del Commander (qmdj_ore.js), nel verso di
Lio, uscita 21:00, 1,5 pip di spread. Confronto: l'attesa della stessa ora dell'orologio su tutti i trade (entrare piu' tardi rende meno:
ore 02 +23,5 · +16,1; ore 07 +20,7 · +12,9; ore 12 +12,6 · +8,3).
- Schema completo (stelo dell'ora col Commander, ramo opposto/identico/che genera, carta normale, mese non opposto), ore 02-07:
  70,2% (904), +20,9 pip · 63,1% (884), +15,5; attesa di quelle ore +22,1 · +14,6. UGUALE a un'ora qualunque.
- Con lo stelo del giorno positivo: +20,4 · +16,5 (attesa +22,2 · +14,6). Ramo opposto: +20,9 · +15,3. Ramo identico: +20,8 · +17,6.
  Ora propria del Commander: +20,9 · +11,9. Schema largo 02-16: +22,0 · +14,0. Niente si stacca nei due periodi.
- Ritracciamento raggiunto (regola cablata) e poi un'ora dello schema: entrare SUBITO +24,4 · +21,9; ASPETTARE l'ora +23,1 · +19,3. Aspettare costa.
- Ritracciamento raggiunto dentro un'ora dello schema completo: 67,8% (146), +26,4 · 57,1% (154), +15,0; fuori: 75,2%, +28,5 · 66,8%, +20,5.
- Movimento dentro l'ora (due barre) nel verso di Lio, millesimi di campo: schema completo +28 · +27; ore normali +38 · +29. L'ora non spinge verso Lio.
- Diviso per il verdetto del qimen (bilancia): qimen con Lio, ora dello schema +23,9 · +15,8 (attesa +24,4 · +15,2); contro Lio +16,8 · +12,8
  (attesa +19,0 · +12,3); fermo +19,0 · +17,4 (attesa +20,5 · +15,4). Uguale.
- Cio' che conta resta il PREZZO: all'ora dello schema col prezzo contro Lio di 0,2 o piu' +28,5 · +16,9; gia' a favore di Lio +16,3 · +10,4.
CONCLUSIONE: lo schema dell'ora del Commander, cosi' com'e' nel codice, non dice quando fare la seconda entrata. Resta la regola del
ritracciamento. LIMITE: lo schema nel codice e' largo (un'ora dello schema c'e' quasi ogni giorno); le regole OAP lette da Edu sulle carte
(S66, OAP_S69.md: stelo e ramo dell'ora nel palazzo che decide) non sono nel codice e non sono misurate qui.

## 11. Le ore OAP (l'ora che accende il palazzo che decide) per la seconda entrata (Edu 27/11: "Ok") — ore_seconda.js, voci 8 e 9
Palazzo che decide = palDecide di lettura() (ZFTY, se tace DsHs): la bilancia NON indica un palazzo. Stessi trade forti e medi, seconda entrata
all'apertura della prima ora OAP (03-15 GMT) nel verso di Lio, uscita 21:00. Tre forme dalle regole lette da Edu (S66):
- V1 stelo e ramo dell'ora nel palazzo che decide (ramo anche nascosto nel 六仪): 65,2% (859), +15,5 · 60,8% (842), +11,9;
  attesa della stessa ora dell'orologio +16,8 · +11,1. UGUALE.
- V2 ramo nel palazzo, stelo dentro o in un palazzo che lo genera: +15,6 · +12,1 (attesa +17,1 · +11,2). V3 stelo nel palazzo e ramo che
  clasha il palazzo: +16,9 · +11,3 (attesa +17,7 · +12,0). UGUALI.
- Carta d'accordo con Lio: V1 +17,8 · +14,0, V2 +18,2 · +14,9 (attesa +17 · +11); carta contro Lio +12,9 · +9,6 e +12,8 · +9,4. La differenza
  e' quella gia' nota fra qimen con Lio e qimen contro (vale gia' dalle 00:00), non viene dall'ora.
- Ritracciamento gia' raggiunto e poi un'ora OAP: entrare SUBITO +28,4 · +21,2 (V1); ASPETTARE l'ora +17,9 · +13,5. Aspettare costa 8-10 pip.
- Ampiezza dell'ora OAP (qualunque verso): 187 · 191 millesimi di campo; tutte le ore 191 · 182. Non si muove di piu'.
CONCLUSIONE: nemmeno le ore OAP, cosi' come si possono scrivere oggi, scelgono il momento della seconda entrata. Conferma le misure di S65-S68
(entrare all'ora invece che a mezzanotte: pari o peggio). Resta la regola del ritracciamento sul prezzo.

## 12. Carte per le ORE, una alla volta (Edu 27/11: "fammi vedere una alla volta delle carte qimen di giorni con significativi movimenti del cross a ore specifiche")
CARTA ORE 1 — USDCAD 10/11/2026 (seme 141, Geng Shen, yin 9; trend LONG, salito 70: SEGUE; Lio LONG debole giusto; bilancia 2 a 2 ferma; ZFTY cascata
"non segue" sbagliata). ZF in Dui (Gui sopra Geng), TY in Gen (Geng sopra Ji), DS Wu in Qian con View, HS Geng in Gen. Vuoti del giorno Wu Wei, dell'ora Zi Chou.
Ore: fermo fino alle 13 GMT; Ji Wei 13-15 32 pip con il trend; Geng Shen 15-17 34 con; Xin You 17-19 12 contro.
Lettura di Claude (catena Li -> Gen -> Dui accesa dalle due ore): NON e' quella di Edu.
LETTURA DI EDU: "Qui e' abbastanza chiaro: TY genera ZF e l'ora Ji Wei e Geng Shen autoclashano il TY."
  (Gen ha i rami Chou e Yin: Ji sta in Gen nella terra e Wei clasha Chou; Geng sta in Gen nel cielo e Shen clasha Yin.)
CABLATO in trading/qmdj_ore.js (solo indicazione, non decide): campi autoTY, autoTYgenera, autoTYMotivo nelle ore di ore(): stelo dell'ora nel
palazzo del TY (cielo o terra) e ramo dell'ora che clasha un ramo di quel palazzo. Sulla carta scatta proprio su Ji Wei e Geng Shen.
MISURA (qmdj_lavoro/ty_autoclash.js, tutte le carte con trend, ore 01-19 GMT, 2020-23 · 2024-26; movimento dell'ora nel verso del trend in
millesimi di campo medio): TY genera ZF, tutte le ore 49,7%, +0,4 · 50,6%, +7,0. Con autoclash del TY: 51,8% (141 ore), -3,7 · 50,7% (136), +17,0;
ampiezza 0,94 · 1,01; ora piu' forte del giorno 13,5% · 11,8% (caso 11%). Stelo dell'ora nella terra del TY: 54,8% (84), +14 · 51,7% (87), +30;
nel cielo 47,4% (57) · 49,0% (49). Autoclash dello ZF col TY che genera lo ZF: 58,7% (150), +16 · 55,6% (169), +23.
Giorni col TY che genera lo ZF e DUE ore di autoclash del TY (come questa carta): 11 · 11 giorni soltanto.
Da sola l'indicazione non separa e i casi sono pochi: va raccolta con le altre, carta per carta. Pagina "Carte OAP": carta in cima.

CARTA ORE 2 — EURJPY 24/09/2026 (seme 180, Ji Hai, yin 1; trend LONG, salito 54: SEGUE; Lio LONG media giusto; bilancia LONG 5 a 1 giusta).
ZF in Li (Xin sopra Ji), TY in Zhen (Ji sopra Bing), DS Xin in Li con lo ZF (e nella terra di Dui), HS Ji in Zhen col TY. Vuoti Chen Si. Mese You in Dui,
di fronte al TY. Ore: Wu Zi 00-01 27 contro; Xin Mao 05-07 66 pip con il trend (tutta la giornata); Jia Wu 11-13 (ora propria del Commander) 6 contro;
Yi Wei 13-15 25 con. Lettura di Claude, DA VALIDARE: TY genera ZF; Xin Mao clasha il TY al rovescio (ramo Mao nel palazzo del TY, stelo Xin nel palazzo
opposto Dui e con lo ZF). DOMANDA A EDU, IN ATTESA: e' anche questo un autoclash del TY o conta che Xin e' il DS e sta con lo ZF?
Portata in pagina "Carte OAP" in cima. Strumento nuovo: qmdj_lavoro/carta_dump.js CROSS data (dati della carta per i giorni prima del registro).
Prossime candidate (un'ora sola, mai lette, da /tmp/cand.js rifacibile): USDJPY 11/09 (Wu Wu 46 con), EURUSD 01/10 (Geng Shen 46 con), EURJPY 14/10
(Jia Wu 47 con), USDCAD 14/10 (Jia Wu 52 con), EURJPY 02/10 (Xin Wei 78 contro), EURUSD 15/10 (Xin Chou 46 contro), AUDUSD 16/09 (Xin You 40 con, giorno fermo).
RISPOSTA DI EDU sulla carta ore 2: "Anche EURJPY 24/09/2026 ha un autoclash nell'ora Xin Mao." -> l'autoclash del TY vale nei DUE MODI:
a) stelo dell'ora nel palazzo del TY e ramo dell'ora che clasha il palazzo (USDCAD 10/11: Ji Wei, Geng Shen);
b) ramo dell'ora nel palazzo del TY e stelo dell'ora nel palazzo di fronte (EURJPY 24/09: Mao in Zhen, Xin nella terra di Dui).
CABLATO in trading/qmdj_ore.js: autoTY nei due modi, campo autoTYlato 'stelo' | 'ramo'. Solo indicazione.
MISURA dei due modi insieme (ty_autoclash.js, voci 8 e 9): TY genera ZF, ore di autoclash: con il trend 49,2% (307), -16,5 · 50,0% (314), +17,2;
ampiezza 1,01 · 0,92; ora piu' forte del giorno 12,7% · 10,5% (caso 11%). Solo al rovescio: 47,0% (166) · 49,4% (178). Su tutte le carte 46,2% · 51,0%.
Nei giorni che hanno seguito l'ora va con il trend 64% · 62%, in quelli che non hanno seguito 34% · 36%: l'ora va dove va la giornata, come ogni ora.
Scritta cosi' larga NON separa e non muove di piu': manca cio' che la restringe (un'ora di autoclash del TY c'e' in circa un giorno su tre).
PROSSIMO PASSO PROPOSTO: una carta col TY che genera lo ZF e l'autoclash del TY dove nell'ora NON succede niente, per trovare cosa lo spegne.

RIMPROVERO DI EDU (27/11): "Uffa continui a dire che non fa nulla e intanto i primi due casi che mi hai fatto vedere invece fa." -> NON ripetere
che la regola "non separa" (gia' detto in S64). NON proporre carte dove non succede niente: Edu vuole le carte coi movimenti grandi.
La misura giusta parte DAI MOVIMENTI: quante delle ore grandi sono spiegate dalle regole raccolte (qmdj_lavoro/ora_grande.js).
Oggi: giorni con un'ora che domina (>= 40 pip e >= 2,2 volte la terza), TY genera ZF: l'ora grande e' un autoclash del TY in 8 giorni su 72
(2020-23) e 6 su 44 (2024-26); il caso darebbe 9% e 11%. Le altre ore grandi aspettano le loro regole: si raccolgono carta per carta e si riconta.

CARTA ORE 3 — EURUSD 01/10/2026 (seme 113, Bing Chen, yin 4; trend SHORT, sceso 85: SEGUE; Lio SHORT forte giusto; bilancia SHORT 3 a 1 giusta).
ZF in Qian (Gui sopra Bing, Birth, ZS), TY in Kun (Bing sopra Geng e Yi, Open): TY genera ZF. DS Wu in Gen, HS Bing in Kun col TY (e terra di Qian).
Vuoti del giorno Yin Mao, dell'ora Zi Chou. Ore: Bing Chen 07-09 27 con; Ji Wei 13-15 20 con; Geng Shen 15-17 46 con; Xin You 17-19 17 contro.
Lettura di Claude, DA VALIDARE: Geng Shen = stelo (terra di Kun) e ramo (Shen di Kun) tutti e due nel palazzo del TY (configurazione identica, non
clash); Bing Chen = autoclash dello ZF (Bing nella terra di Qian, Chen clasha Xu); Ji Wei non spiegata. DOMANDA A EDU IN ATTESA. In pagina in cima.
LETTURA DI EDU della carta ore 3 (EURUSD 01/10/2026): "Bing Chen e' di nuovo un autoclash mentre Geng Shen e' invece completo in TY che genera ZF."
CABLATO in trading/qmdj_ore.js (indicazioni, non decidono): autoZF (autoclash sul palazzo dello ZF, due modi, campo autoZFlato), completoTY
(stelo dell'ora, cielo o terra, e ramo dell'ora nel palazzo del TY; completoTYgenera se il TY genera lo ZF), completoZF (la "identica" del 28/10,
qui anche con lo stelo nella terra: estensione di Claude). Sulle tre carte di oggi segnano le ore grandi: USDCAD 10/11 Ji Wei e Geng Shen (autoclash
TY), EURJPY 24/09 Xin Mao (autoclash TY al rovescio), EURUSD 01/10 Bing Chen (autoclash ZF) e Geng Shen (completa nel TY).
CONTO DALLE ORE GRANDI (ora_grande.js; ora >= 40 pip e >= 2,2 volte la terza; TY genera ZF): l'ora grande e' una delle tre forme dettate in 15
giorni su 72 (20,8%, il caso 17,0%) · 12 su 44 (27,3%, il caso 20,7%). Su tutte le carte 14,8% (caso 14,4%) · 14,3% (15,9%).
Conferma senza portarla a Edu: USDJPY 11/09/2026 (TY genera ZF, trend SHORT, 92 con): l'ora grande Wu Wu 11-13, 46 pip con il trend, e' un autoclash
dello ZF al rovescio (Wu ramo di Li dove sta lo ZF, stelo Wu nel cielo di Kan di fronte).
Ore grandi del 2026 mai lette e NON segnate dalle forme di oggi (da agosto): EURJPY 22/09 (Wu Chen 65 contro), USDJPY 22/09 (Wu Chen 50 contro),
USDCAD 07/10 (Geng Wu 42 con), USDJPY 14/10 (Ding You 59 contro), EURJPY 02/10 (Xin Wei 78 contro), EURUSD 15/10 (Xin Chou 46 contro),
EURJPY 14/10 e USDCAD 14/10 (Jia Wu, ora del Commander).

CARTA ORE 4 — USDCAD 07/10/2026 (seme 142, Gui You, yin 1; trend LONG, salito 44: SEGUE; Lio LONG forte giusto; bilancia LONG 1 a 0 giusta).
ZF in Kun (Wu sopra Yi e Gui, Death), TY in Zhen (Yi e Gui sopra Bing, Injury): il TY CONTROLLA lo ZF. Giorno Jia Yin (Jia sotto Gui = stelo dell'ora),
Gui in Zhen e nella terra di Kun. Vuoti del giorno Zi Chou, dell'ora Xu Hai. Ore: fermo fino alle 11; Geng Wu 11-13 42 pip con il trend; Xin Wei
13-15 21 contro. L'ora grande NON e' autoclash ne' completa. Lettura di Claude, DA VALIDARE: Geng (cielo di Dui, palazzo del mese, di fronte al TY)
controlla il TY; Wu (Li, View) genera lo ZF. DOMANDA A EDU IN ATTESA: "Geng Wu come la leggi?". In pagina in cima.

CORREZIONE DI EDU su Bing Chen (EURUSD 01/10/2026), 27/11 pomeriggio: "Sai perche' Bing Chen in questa carta e' un autoclash?" Claude aveva detto:
Bing nella terra di Qian sotto lo ZF, Chen clasha Xu. EDU: "Bing e' opposto a Delusion che contiene Chen (anche Assistant). Ieri abbiamo detto che
anche stelle e porte contengono i rami. Si possono usare nell'interpretazione se rilevanti." (Bing nel cielo di Kun col TY; in Gen, di fronte, la
porta Delusion e la stella Assistant, di casa in Xun, contengono Chen: autoclash sul palazzo del TY.)
CABLATO in trading/qmdj_ore.js: autoclash PORTATO (autoTYlato/autoZFlato = 'portato', autoTYvia/autoZFvia = quale porta o stella): lo stelo dell'ora
in un palazzo e il ramo dell'ora contenuto nella porta o nella stella del palazzo di fronte (e il rovescio). Tenuto SEPARATO dalle altre forme
perche' Edu ha detto "se rilevanti": contato sempre segna circa un'ora su cinque in piu' (ora_grande.js, voci 7 e 8: col TY che genera lo ZF l'ora
grande e' una delle forme, portato compreso, in 22 giorni su 72 e 19 su 44; il caso 32% e 35%). DA CAPIRE CON EDU: quando una porta o una stella
e' "rilevante" (in Bing Chen: e' il pilastro della carta, Bing e' l'HS e sta col TY, e Delusion e Assistant portano Chen tutte e due).
RICHIAMO: quando Claude cerca dove sta un ramo deve guardare anche porte e stelle (gia' detto il 26/11 e il 28/10), non solo i rami del palazzo.

ESITO DEI TRE TRADE A MANO DEL 27/11 (verdetti del qimen con Lio fermo; Edu 28/11: "sono andati benino, solo uno negativo"). Dai prezzi orari,
dall'apertura delle 07 GMT alla chiusura delle 21 GMT, prima dello spread: EURUSD SHORT 43 pip vinto; USDCHF LONG 24 pip vinto; GBPUSD LONG 27 pip
perso. Totale 40 pip, 2 su 3. (Dalle 00:00: 35, 17, -9.) Un giorno solo: non cambia la misura (qimen con Lio fermo 52,8% · 54,7%).
Resta in attesa di Edu: scrivere il verdetto del qimen nel registro in avanti anche quando Lio e' fermo.

## 13. 28/11/2026 — il qimen va all'EA; GBPUSD 27/11/2026 e l'ora Gui Wei (View Zhi Shi che clasha l'HS)
- Edu: "Voglio mandare il Qimen ALL'EA, e che quindi diventa operativo a tutti gli effetti". CABLATO (raccolta_notturna.js): i cross dove Lio e'
  fermo e la bilancia ha un verdetto entrano in "trades" di segnali.json con forza "qimen" (l'EA da' 0,01), senza seconda entrata; esiti veri
  in qmdj_live.json, campo "ea" del fermo. App: "LIO FERMO · decide il qimen (entra su MetaTrader a 0,01)".
- L'ora del grafico di MetaTrader (ThinkMarkets) e' GMT+2 d'inverno: le "15" del grafico sono le 13 GMT (controllato sulle barre del 27/11).
CARTA ORE 5 — GBPUSD 27/11/2026 (seme 131, Bing Xu, yin 2; trend SHORT, sceso 9 fra le 00 e le 21, 38 dalle 13 GMT: SEGUE; Lio fermo per clash
giorno/mese; bilancia LONG 2 a 1 SBAGLIATA: e' il trade a mano perso). ZF in Xun (Geng sopra Bing, Birth), TY in Zhen (Bing sopra Yi, Rest):
paralleli (legno) -> DsHs. DS Yi in Gen (cielo) e terra di Zhen; HS Bing in Zhen (cielo) e terra di Xun. View in Dui con lo Zhi Shi (Gui sopra
Ren, Heart). Vuoti del giorno Yin Mao (Zhen tutto, Gen a meta'), dell'ora Wu Wei. Ore: Ding Chou 01-03 30 contro; Gui Wei 13-15 17 con (minimo 25);
Jia Shen 15-17 11 con; Yi You 17-19 10 con. Voci della bilancia: "l'ora controlla il giorno" e "Qing Long Tao Zou (Yi sopra Xin in Gen)" non
segue; "View clasha la controparte" segue.
LETTURA DI EDU: "Io direi che quello che conta di piu' e' View in quanto Zhi Shi che clasha la HS, Clash che si e' attivato proprio all'ora Gui".
CABLATO (trading/qmdj.js, bilancia): se la porta View e' lo Zhi Shi e il suo palazzo sta di fronte al palazzo dell'HS, la voce "View clasha la
controparte" pesa 3 (QMDJ_BIL_VIEW_ZS_PESO; il numero 3 e' di CLAUDE, Edu ha detto "conta di piu'"; QMDJ_BIL_VIEW_ZS=false spegne). La carta ora:
SHORT 3 a 2, giusta. In qmdj_ore.js indicazione viewZS: lo stelo dell'ora nel CIELO del palazzo di View-Zhi Shi di fronte all'HS (segna Gui Wei;
con la terra segnerebbe anche Ren Wu 11-13, 5 contro: lasciata fuori).
MISURA (qmdj_lavoro/view_zs.js, 2020-23 · 2024-26): carte con View Zhi Shi che clasha l'HS e la voce presente: 27 · 26; il mercato segue il trend
59,3% · 73,1%; li' la bilancia prima 68,2% (22) · 75,0% (16), dopo 64,0% (25) · 82,6% (23); Lio li' 79,2% · 75,0%. Tutte le carte: bilancia
52,3% +5.481 · 52,1% +4.623 -> 52,2% +5.515 · 52,3% +4.800. POCHI CASI.
DOMANDE APERTE A EDU: un HS in un palazzo vuoto del giorno puo' controllare il DS? (qui Zhen tutto vuoto); Gui in Wei e' in tomba come Ding in Chou?

## 14. 30/11/2026 — il Tai Sui come portatore dei "fondamentali" nella carta (idea di Edu)
- 30/11: l'EA e' entrato regolarmente (5 trade di Lio, tutti LONG; nessun trade del qimen: unico fermo NZDUSD, bilancia 2 a 2). L'allarme dato da
  Claude alle 04 era SBAGLIATO: /stato-ea dice "visto:false" solo perche' sul VPS gira l'EA vecchio. Non dare l'EA per fermo senza la foto di MetaTrader.
- Edu: "Sarei piu' interessato a trovare i fondamentali che possono alterare il mercato dentro la carta qimen. Il miglior candidato dovrebbe essere
  il Tai Sui" (Tai Sui = stelo dell'anno, 22/11). Gia' in archivio: OAP 10 (12/11, "E' giusta"): l'ora uguale al pilastro dell'anno con lo stelo
  accanto a Birth muove nel verso della carta.
- PRIMO CONTO dalle ore grandi (qmdj_lavoro/taisui_ore.js; ora >= 40 pip e >= 2,2 volte la terza; 406 · 266 giorni), relazioni SINGOLE fra l'ora
  grande e il Tai Sui: stelo dell'ora = Tai Sui 12,8% (caso 12,4%) · 13,5% (10,7%); stelo dell'ora nel palazzo del Tai Sui 23,9% (25,0%) · 25,9%
  (22,2%); autoclash sul palazzo del Tai Sui 6,9% (5,9%) · 5,3% (6,9%); ora = pilastro dell'anno 0,5% (1,9%) · 1,5% (2,0%). Il ramo dell'anno e'
  legato all'ora dell'orologio (un ramo = sempre le stesse due ore GMT), quindi non si puo' contare cosi'. LIMITE: una relazione per volta e solo
  sull'ora; non guarda lo STATO del Tai Sui nella carta (palazzo, vuoto, clash, chi lo tocca) ne' la giornata intera.
- SPUNTO: nel 2026 (anno Bing Wu) varie ore grandi mai spiegate sono ore Wu, il ramo dell'anno: USDCAD 07/10 Geng Wu (42 con, carta ore 4 in
  attesa), USDCAD 14/10 e EURJPY 14/10 Jia Wu, USDJPY 11/09 Wu Wu. Le 11-13 GMT sono anche l'ora dei dati americani d'estate (12:30 GMT).

## 15. 01/12/2026 (S87) — Edu torna alle carte per le ORE ("ho trovato corrispondenze fra le ore dentro la carta qimen e il push dello Short e del Long")
CARTA ORE 6 — EURJPY 22/09/2026 (seme 180, Yi Hai, yin 3; trend LONG, sceso 23: NON SEGUE; Lio SHORT debole giusto; bilancia SHORT 6 a 3 giusta).
Bazi: ora Yi Hai, giorno Ji Hai, mese Ding You, anno Bing Wu. ZF in Xun (Ji e Bing sopra Yi, Rice e Fowl, Rest in tomba; Ji = Jia Xu clasha Xun),
TY in Gen (Yi sopra Ren, Assistant, Shocking; autopenalita' Chen-Chen). DS Ji in Xun con lo ZF, HS Yi in Gen col TY. Zhi Shi Death in Kan (Wu sopra
Geng). View in Qian di fronte allo ZF. Vuoti del giorno Chen Si (Xun TUTTO vuoto), dell'ora Shen You.
Ore: Yi Chou 01-03 16 con; Bing Yin 03-05 10 con; WU CHEN 07-09 65 CONTRO; Geng Wu 11-13 17 con; Xin Wei 13-15 27 contro; Ren Shen 15-17 14 con.
Nessuna forma di qmdj_ore.js segna Wu Chen. Nella stessa ora USDJPY 22/09 fa 50 contro il suo trend LONG (movimento dello yen).
Lettura di Claude, DA VALIDARE: Chen e' il ramo di Xun (palazzo dello ZF, vuoto): riempie il vuoto e clasha lo Xu del Commander (Jia Xu Ji), cioe'
fa scattare il clash di Ji col suo palazzo gia' scritto nella carta; lo stelo Wu sta nel cielo di Kan con lo Zhi Shi Death, il palazzo che genera
Xun. Contro: Chen sta anche nella stella Assistant in Gen col TY (autopenalita' con Ren). DOMANDA A EDU IN ATTESA: "Wu Chen la leggi cosi'?".
In pagina "Carte OAP" in cima (versione 1796140246-3bc9). Candidate rimaste: USDJPY 14/10 (Ding You 59 contro, giornata 2 pip), EURJPY 02/10
(Xin Wei 78 contro e Wu Chen 44 con, giornata 4 pip), EURUSD 15/10 (Xin Chou 46 contro), USDJPY 22/09 (Wu Chen 50 contro, giornata 1 pip).
LETTURA DI EDU della carta ore 6 (01/12/2026, ore 17:01; "Il tuo commento e' scritto molto bene"): "Wu Chen elimina il Commander Ji (Xu) di un
palazzo senza forza, vuoto e untimely. Non c'e' effetto di TY perche' Chen li' combinerebbe con You dentro Shocking."
CABLATO in trading/qmdj_ore.js (indicazioni, non decidono):
- eliminaCmd (+ eliminaCmdMotivo): il ramo dell'ora e' un ramo del palazzo dello ZF e clasha il ramo portato dallo stelo del Commander (六仪),
  col palazzo dello ZF vuoto coi vuoti del GIORNO e untimely nel mese. Sulla carta scatta solo su Wu Chen.
- autoclash PORTATO: il ramo dell'ora portato da una stella (o porta) non conta se nello stesso palazzo la porta (o stella) contiene il ramo
  che si combina con lui (六合; QMDJ_ORE_COMBINA=false spegne). NOTA: sulla carta resta segnata Ji Si "autoclash TY portato stella Assistant"
  (Si non si combina con You): non toccata.
MISURA (qmdj_lavoro/elimina_cmd.js, ore 01-19 GMT, prima del 2024 · dal 2024): ore che eliminano il Commander 21 · 23; contro il trend 62% · 57%
(tutte le ore 49% · 47%); media dell'ora -3,0 · -3,7 pip (tutte -0,3 · -0,1); da li' alle 21 GMT -12,6 · -11,0 pip (tutte -2,0 · -0,4); ora piu'
forte del giorno 5% · 13% (tutte 12%). POCHI CASI, stesso verso nei due periodi. Nel 2026: USDCAD 05/01 Geng Shen 30 con, NZDUSD 16/02 Wu Yin
1 contro, EURUSD 11/03 Geng Shen 17 con, NZDUSD 02/04 Wu Yin 10 con, EURJPY 22/09 Wu Chen 65 contro.
NON PUSHATO: in questa sessione il push su trading e storico-trading e' rifiutato (repo non autorizzati nella sessione). Il cambio a
qmdj_ore.js e' solo nella copia locale: VA RIFATTO O PUSHATO nella prossima chat.

CARTA ORE 7 — EURUSD 15/10/2026 (seme 111, Ren Yin, yin 3; trend SHORT, salito 24: NON SEGUE; Lio LONG forte giusto; ZFTY "segue" sbagliato).
Bazi: ora Ren Yin, giorno Ren Xu, mese Wu Xu, anno Bing Wu. ZF in Gen (Xin sopra Ren, Hero, Death; Xin = Jia Wu), TY in Dui (Ren sopra Gui,
Official, Injury) con DS e HS (tutti e due Ren). Zhi Shi = View in Kan (Yi sopra Geng, Assistant). Vuoti del giorno Zi Chou (Kan tutto), dell'ora
Chen Si. Ore: XIN CHOU 01-03 46 CONTRO; Ren Yin 03-05 24 con; Gui Mao 05-07 8 con; poi niente sopra 10.
Lettura di Claude, DA VALIDARE: ZF genera TY (il TY drena lo ZF, come EURUSD 05/10), DS e HS col TY; il flusso verso View non arriva perche' Kan
e' vuoto e untimely; Xin Chou e' l'ora propria del Commander completa nel suo palazzo (stelo nel cielo di Gen, ramo di Gen): lo accende e lui
versa nel TY. Ren Yin (ritorno di 24): non spiegata. DOMANDE A EDU IN ATTESA: "Xin Chou la leggi cosi'? E il ritorno di Ren Yin?".
In pagina "Carte OAP" in cima.
CORREZIONE DI EDU (01/12, 17:14) a "Gen vuoto a meta'": "Intanto chiariamo che non esiste 'vuoto a meta'' nel qimen. Quando un palazzo ha due
rami di cui uno e' vuoto e l'altro no, per sapere se l'intero palazzo e' vuoto o no si vede lo stelo nel dipan. Se corrisponde come Yin e yang al
ramo vuoto allora l'intero palazzo e' vuoto."
GIA' IN ARCHIVIO: vuoto() di qmdj.js (ZFTY e DsHs, vuoti dell'ora) lo faceva gia'. NON lo facevano: la voce della bilancia "ZF toccato dai vuoti del
giorno" (contava ogni ramo vuoto) e vuotoP di qmdj_ore.js. NON SCRIVERE PIU' "vuoto a meta'" nelle carte: dire vuoto o non vuoto con la regola.
CABLATO (pushato): qmdj.js (uguale nei due repo): la voce diventa "ZF vuoto del giorno ... (lo stelo del di pan ha la polarita' del ramo vuoto)"
e c'e' solo se la polarita' corrisponde (QMDJ_BIL_VUOTO_DIPAN=false rimette la vecchia); qmdj_ore.js: palVuoto() usata da vuotoP e da eliminaCmd
(QMDJ_ORE_VUOTO_DIPAN=false). EURUSD 15/10: Gen ha Chou (yin) vuoto e Ren (yang) nel di pan -> NON vuoto; bilancia da LONG 2 a 1 a PARITA' 1 a 1.
MISURA (qmdj_lavoro/vuoto_dipan.js, prima del 2024 · dal 2024): bilancia su tutte le carte 52,6% +6.357 · 52,7% +5.348 -> 52,7% +6.908 · 52,6%
+5.534. ZF con un ramo vuoto e di pan di polarita' DIVERSA (non vuoto): il mercato segue 49,6% (127) · 49,0% (96): neutro, come deve. ZF TUTTO vuoto:
segue 45,0% (262) · 46,8% (267). ZF con un ramo vuoto e di pan della STESSA polarita' (vuoto per la regola): segue 55,6% (135) · 51,9% (154): NON
si comporta come il tutto vuoto. Detto a Edu. Le ore che eliminano il Commander, con la regola del di pan, scendono da 21 · 23 a 16 · 17: contro il trend 69% · 53%, da li' alle 21 GMT -23,3 · -16,4 pip (tutte le ore -2,0 · -0,4).
LETTURA DI EDU della carta ore 7 (01/12, 17:23): "Quindi Xin Chou attiva il commander che genera il TY." (conferma la lettura di Claude; il ritorno
dell'ora Ren Yin resta NON spiegato: Edu non ne ha parlato.)
CABLATO in trading/qmdj_ore.js (indicazioni, pushato): attivaCmdGeneraTY = lo stelo dell'ora e' lo stelo del Commander nel cielo del palazzo dello
ZF, il ramo dell'ora e' un ramo di quel palazzo, e lo ZF genera il TY. attivaCmdGeneraTYdshs (PROVA DI CLAUDE, non dettata) = in piu' DS e HS nel
cielo del palazzo del TY, come nella carta.
MISURA (qmdj_lavoro/ora_campo.js con CAMPO=..., ore 01-19 GMT, prima del 2024 · dal 2024): attivaCmdGeneraTY 56 · 50 ore, contro il trend 50% · 50%,
media dell'ora -2,8 · +0,3 pip: da sola neutra. Con DS e HS col TY: 5 · 4 ore, contro il trend 80% · 75%, media dell'ora -20,0 · -8,5 pip.
POCHISSIMI CASI: da raccogliere con altre carte, non da usare.
LETTURA DI EDU sul ritorno di Ren Yin (01/12, 17:31): "Xin e' lo stelo del Tien Pan quindi e' attivo. Ren Yin invece e' passivo tiene a se' e
richiama." -> lo stelo dell'ora nel CIELO (tian pan) del palazzo dello ZF e' ATTIVO (agisce: qui versa nel TY, contro il trend); lo stelo dell'ora
nel DI PAN del palazzo dello ZF e' PASSIVO (trattiene e richiama: qui torna col trend). Vale per leggere ogni ora: guardare in quale piano sta lo stelo.
CABLATO in trading/qmdj_ore.js (indicazione, pushato): richiamaCmd = stelo dell'ora nel di pan (non nel cielo) del palazzo dello ZF, ramo dell'ora
ramo di quel palazzo, ZF genera il TY. Sulla carta: Xin Chou "attiva", Ren Yin "richiama".
MISURA (prima del 2024 · dal 2024). richiamaCmd da sola (ora_campo.js): 76 · 92 ore, contro il trend 49% · 49%: neutra. attivo_passivo.js (ora dopo
un'ora di almeno 10 pip: torna indietro?): ogni ora 49% · 49%, ritorno medio 0,1 · 0,6 pip; ora PASSIVA 58% (36) · 38% (29), non stabile; ora PASSIVA
SUBITO DOPO l'ora ATTIVA: 6 · 2 casi, torna 67% · 100%, ritorno medio 17,0 · 18,0 pip (GBPUSD 29/06/2020, AUDUSD e USDCAD 26/02/2021, USDCAD e NZDUSD
27/01/2022, USDJPY 11/09/2023, USDCHF 01/04/2024, EURUSD 15/10/2026). POCHISSIMI CASI.

CARTA ORE 8 (S89, 01/12 sera) — EURJPY 15/10/2026 (seme 176, Ding Wei, yin 3; trend SHORT, salito 40: NON SEGUE; Lio LONG debole giusto;
bilancia SHORT 3 a 2 sbagliata; ZFTY e DsHs "segue" sbagliati). Bazi: ora Ding Wei, giorno Ren Xu, mese Wu Xu, anno Bing Wu.
ZF in Qian (Ren sopra Ding, Official, Delusion; Ren = Jia Chen clasha Qian; ramo del mese e del giorno Xu in Qian), TY in Kun (Ding sopra Ji e
Bing, Heart, Birth = Zhi Shi; ramo dell'ora Wei): TY genera ZF. DS Ren in Qian con lo ZF, HS Ding in Kun col TY. View in Kan (Wu sopra Geng).
Gen (di fronte al TY): Yi sopra Ren, Assistant, Death. Zhen: Xin sopra Wu, Hero, Shocking. Vuoti del giorno Zi Chou (Kan tutto; Gen NON vuoto:
Chou yin, Ren yang nel di pan), dell'ora Yin Mao (Zhen tutto; Gen vuoto: Yin yang, Ren yang).
Ore: XIN CHOU 01-03 41 CONTRO; Gui Mao 05-07 12 con; Ding Wei 13-15 10 contro; Wu Shen 15-17 15 contro. Nessuna forma di qmdj_ore.js segna Xin Chou.
Stesso giorno e stessa ora di EURUSD 15/10 (carta ore 7, Xin Chou 46 contro): i due cross dell'euro salgono insieme con due carte diverse.
Lettura di Claude, DA VALIDARE: l'ora colpisce il TY da fuori: Chou (ramo di Gen, di fronte) clasha Wei di Kun (ramo dell'ora della carta, pilastro
dell'HS); Xin nel cielo di Zhen (attivo), legno che controlla la terra di Kun. Colpito il TY che nutre lo ZF, lo ZF resta senza appoggio: contro il
trend. Non torna: Chou e' vuoto del giorno e Zhen e' vuoto dell'ora. DOMANDA A EDU IN ATTESA: "Xin Chou qui la leggi come il colpo al TY, o vedi
altro? E il vuoto di Chou e di Zhen conta?". In pagina "Carte OAP" in cima (versione 1796143407-863a). Niente cablato.
Candidate con la giornata sopra i 10 pip e l'ora grande non segnata (da /tmp/scan.js: ora >= 40 pip e >= 2 volte la terza): EURJPY 29/09/2026
(Bing Shen 15-17 54 con, Lio LONG debole sbagliato), USDCHF 01/10/2026 (Ji Wei 13-15 51 contro), GBPUSD 01/10/2026 (Bing Chen 07-09 53 con),
EURJPY 06/10/2026 (Bing Chen 07-09 54 contro; fu yin gia' letto da Edu per Jia Yin), USDJPY 24/09/2026 (Xin Mao 05-07 56 con).
LETTURA DI EDU della carta ore 8 (01/12, 17:51): "Vedo il commander impegnato in una combinazione nel suo stesso palazzo, Xin Chou attiva il
palazzo contrario Kun." -> in Qian Ren (cielo, stelo del Commander) si combina con Ding (terra): 丁壬, il Commander e' legato; Chou clasha Wei e
accende Kun, palazzo del TY: non segue. (Differenza con USDCAD 10/11, TY genera ZF e autoclash del TY -> segue: li' il Commander era libero.)
CABLATO in trading/qmdj_ore.js (indicazione, pushato): cmdLegatoAttivaTY = stelo del Commander nel cielo del suo palazzo in 五合 con uno stelo
del di pan dello stesso palazzo, e ramo dell'ora che clasha un ramo del palazzo del TY. Sulla carta segna Xin Chou (41 contro) e Ren Yin (4 con).
cmdLegatoAttivaTYattivo = PROVA DI CLAUDE (non dettata): in piu' stelo dell'ora nel cielo di un palazzo e diverso dallo stelo del Commander.
MISURA (ora_campo.js, prima del 2024 · dal 2024): cmdLegatoAttivaTY 301 · 257 ore, contro il trend 51% · 44% (tutte 49% · 47%); la prova di Claude
252 · 210 ore, 51% · 43%. Da sole non separano. Detto a Edu.

CARTA ORE 9 (S89, 01/12 sera) — EURJPY 29/09/2026 (seme 178, Ding You, yin 4; trend SHORT, sceso 51: SEGUE; Lio LONG debole sbagliato; bilancia
SHORT 4 a 0 giusta). Bazi: ora Ding You, giorno Bing Wu, mese Ding You, anno Bing Wu. ZF in Dui (Xin sopra Ding, Grass, Rest = Zhi Shi; Xin = Jia
Wu; ramo del mese e dell'ora You), TY in Li (Ding sopra Ren, Pillar, Shocking: Ding-Ren legato): TY controlla ZF. DS Bing nel cielo di Kun (Open,
Heart; Bing = anche Tai Sui), HS Ding nel cielo di Li col TY. View in Zhen. Vuoti del giorno Yin Mao (Zhen tutto; Gen non vuoto: Yin yang, Gui yin
nel di pan), dell'ora Chen Si (Xun tutto).
Ore: Ren Chen 07-09 32 con; Gui Si 09-11 12 con; Yi Wei 13-15 20 contro; BING SHEN 15-17 54 CON; Ding You 17-19 12 contro. Nessuna forma segna Bing Shen.
Lettura di Claude, DA VALIDARE: specchio della carta ore 8 (li' Commander legato e l'ora accende il TY: non segue). Qui il TY e' legato (Ding-Ren
in Li) e Bing Shen, ora del DS completa in Kun (Bing nel cielo, Shen ramo di Kun), accende il palazzo che genera lo ZF: segue. Non torna: Bing
si combina con Xin del Commander (Bing-Xin), e Ren Chen (32 con) non spiegata. DOMANDA A EDU IN ATTESA. In pagina "Carte OAP" in cima.

ESITO EURUSD 01/12/2026 (S89, 02/12 mattina; orario_live.json): trend SHORT, apertura 1,08836, 21 GMT 1,08590: 25 pip CON il trend (SEGUE).
Massimo 1,09259 alle 10 GMT (42 contro), minimo 1,08527 alle 15. Ore: Wu Chen 07-09 24 contro, Ji Si 09-11 6 contro, Geng Wu 11-13 13 con,
Xin Wei 13-15 23 con, Ren Shen 15-17 24 con, poi fermo. Bilancia della notte SHORT 5 a 2 GIUSTA; con le regole del fan yin di S85 (possibile giro
3 punti, pip fuori dai conti) LONG 6 a 3 SBAGLIATA. EA SHORT 01-21 GMT: circa +29 pip. Edu (02/12): "Ieri poi EURUSD ha continuato il trend
nonostante la carta fan yin sembrava dare la certezza di un pivot". Base del "possibile giro" (S85): 18 carte, segue 44% · 44%. Niente toccato.
DECISIONE DI EDU (02/12/2026, 09:00): "Credo dobbiamo annullare la regola del fan yin, non ha resistito alla prova dei fatti". SPENTE in qmdj.js
(uguale nei due repo, pushato): pip fuori dai conti nel fan yin (QMDJ_BIL_PIP_FANYIN=false la riaccende), possibile giro 3 punti (QMDJ_BIL_GIRO=true),
niente parita' nel fan yin (QMDJ_BIL_FY_PARI=true). Resta la vecchia voce da 1 punto "fan yin di stelle e steli". EURUSD 01/12: la carta da sola
3 a 3, coi pip macinati SHORT, come la bilancia della notte.
LETTURA DI EDU della carta ore 9 (02/12, 09:03): "Su EURJPY 29/09/2026 l'ora Bing Shen e' perfetta, Kun fa da ponte e genera lo ZF ancora di piu'."
CABLATO in trading/qmdj_ore.js (indicazione, pushato): attivaPonteZF = ora completa (stelo nel cielo, ramo del palazzo) in un palazzo P generato dal
TY e che genera lo ZF. attivaPonteZFlargo = PROVA DI CLAUDE senza la condizione sul TY.
MISURA (ora_campo.js, prima del 2024 · dal 2024): attivaPonteZF 52 · 41 ore, con il trend 46% · 56%: non stabile, pochi casi. Largo 495 · 451 ore,
con il trend 45% · 53%. Ren Chen (07-09, 32 con) resta da spiegare.
LETTURA DI EDU su Ren Chen della carta ore 9 (02/12, 09:07): "Ren dal palazzo Zhen che non e' vuoto a causa del Clash interno, clasha lo ZF su Dui
ma poiche' lo ZF sta in un palazzo molto timely l'effetto e' di sollecitare lo ZF ancora di piu'." (Zhen: Ren = Jia Chen sopra Ji = Jia Xu, clash
Chen-Xu; Dui metallo nel mese You.)
CABLATO in trading/qmdj_ore.js (pushato): palVuoto() -> un palazzo con clash interno non e' mai vuoto anche nelle ore (QMDJ_ORE_CLASH_PIENO=false
spegne; in qmdj.js era gia' acceso per ZFTY e DsHs dal 27/10); indicazione sollecitaZF = stelo dell'ora nel cielo del palazzo di fronte allo ZF,
quel palazzo non vuoto coi vuoti del giorno, palazzo dello ZF dello stesso elemento del mese. Sulla carta segna solo Ren Chen.
MISURA (ora_campo.js, prima del 2024 · dal 2024): 504 · 550 ore, con il trend 47% · 51%; ora piu' forte del giorno 14% · 15% (tutte 12%).
NON rimisurate le altre indicazioni (eliminaCmd ecc.) dopo il cambio di palVuoto.
