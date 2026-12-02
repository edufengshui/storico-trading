# RIPARTENZA S90 — LE ORE DELLA CARTA ENTRANO NEL SOFTWARE (chat del 02/12/2026)

Frase per la chat nuova: "Trading - leggi ripartenza S90. Aggiungi alla sessione i repo storico-trading e trading per poter pushare. Poi andiamo
avanti con le carte che smentiscono le forme delle ore."

Leggere prima: questo file, poi RIPARTENZA_02_12_2026_S89.md (avvio, base dei conti, comandi).

## AVVIO (come S89, cambiamenti in fondo)
- Aggiungere i due repo con add_repo (accesso push): il push passa da solo, chiave.txt non serve. Clonare in /home/claude/storico-trading e
  /home/claude/trading; link /home/claude/qm -> storico-trading/qmdj_lavoro.
- Base dei conti: dalla cartella storico-trading NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js
  2020-02-20 <oggi> (3 minuti), poi cp /tmp/dumpc.json /tmp/dump.json.
- Carta: node qmdj_lavoro/carta_dump.js CROSS data. Disegno: node qmdj_lavoro/render.js data stelo ramo ju dun (stelo e ramo dell'ora della
  carta). ATTENZIONE: la riga in fondo al disegno ("voids") usa il giorno di calendario; quando il motore usa il giorno prima (es. 11/03/2026:
  motore Gui Wei, calendario Jia Shen) va corretta a mano coi vuoti del giorno del motore.
- carta_png.py: finestra alta 3300 (cambiato oggi, pushato).

## COME PRESENTARE LE CARTE (Edu, oggi, tassativo)
- UNA CARTA = UN ARTEFATTO A SE' (publish_files da un file in /home/claude/carte/, titolo "CROSS gg/mm/aaaa"). Edu: "Ma no! Presentamele
  cosi'!!!!" mostrando la scheda dell'artefatto. NON l'immagine in chat, NON la pagina unica "Carte OAP" da scorrere (resta com'e', non si
  aggiunge piu' niente li').
- Formato della scheda SEMPRE uguale ("carta per le ORE"): titolo CROSS · data · seme · pilastro · dun ju · carta per le ORE; frase in testa
  (seguito o no, trend, pip, ora piu' forte con stelo e ramo); chip Trend / pip / segue / Lio / "Bilancia del qimen: ..."; facts (Le ore, DS e
  HS, ZF, TY, ..., Vuoti, Bilancia); bazi Ora Giorno Mese Anno; disegno; "Lettura di Claude"; poi "Lettura di Edu" aggiunta dopo. Modello:
  qmdj_lavoro/carta_ore_build.py (il generatore usato per tutte le carte di oggi: copiarlo, cambiare facts/bz/com/titolo, legge /home/claude/qm/carta.html; il CSS e' qmdj_lavoro/oap_pagina.css).
  Edu: "Eddai cambi di nuovo come mi presenti la carta?? Uffa".
- Nei vuoti scrivere sempre quando un palazzo NON e' vuoto (soprattutto se ospita il ramo del mese) e PERCHE' (regola del di pan, clash interno).
  Edu: "non e' vero che non e' vuoto perche' ospita il ramo del mese!".
- Quando la lettura c'e', concluderla e dirla, non girarla in domanda ("Non capisco cosa ti prende, non lo trovi da solo?").
- Le misure misurano le MIE traduzioni delle sue letture, non il metodo. Mai "non funziona": quando una regola sbaglia una carta, leggere prima
  la carta con tutte le sue dottrine, cablare la condizione mancante, e portare la carta solo se non si spiega. Edu: "devi spiegarmi perche'
  continui a portarmi carte che dimostrerebbero che il metodo non funziona quando in realta' dimostrano proprio il contrario".
- Cambiare chat: Edu trova che succede troppo spesso. La causa era il codice HTML delle carte passato in chat; con publish_files dal file
  la chat dura di piu'. Avvisare solo quando serve davvero.

## LETTURE DI EDU DI OGGI (tutte cablate in trading/qmdj_ore.js come indicazioni sulle ore; artefatti col nome della carta)
1. USDCHF 01/10/2026 (seme 83, Ji Wei 51 contro): "l'ora Ji Wei, compatta su Kun, fa da ponte e fa vincere il TY". attivaPonteTY (ponte
   ZF -> P -> TY, ora completa in P). "Ecco perche' molte carte qimen non sembrano dare i risultati sperati, non vengono lette le ore!"
2. USDJPY 21/12/2023 (stessa carta di USDCHF, mese Zi): "La carta e' la stessa ma il tempo e' diverso. In quest'ultima l'acqua e' fortissima
   quindi il TY e' debole. Il push scatta all'ora Gui Chou che corrisponde allo ZF (Commander con Gui e Official che contiene Chou) e Ji Wei che
   tecnicamente dovrebbe opporsi a Chou non puo' farlo perche' Chou invernale e' troppo forte". attivaPonteTY solo col TY forte nel mese e
   l'ora non clashata dal ramo del giorno della stagione del mese.
3. GBPUSD 01/10/2026 (seme 132, Gui Hai, fu yin, Bing Chen 53 con): "Nell'ultima ora del ciclo 60 (Gui Hai) non puoi ignorare il prossimo
   Commander Jia Zi Wu ... nell'ora Gui Hai si deve considerare effettivo lo ZF successivo che sta con Wu. L'ora Bing Chen pertanto non fa che
   attivarlo". In trading/qmdj.js oraria(): carta Gui Hai -> il Commander passa sul palazzo di Wu (anche nello ZFTY). QMDJ_GUIHAI=false spegne.
   Carte Gui Hai sopra 10 pip: bilancia decide 36 · 34 invece di 19 · 18, giuste 61% · 50% (prima 58% · 39%). (La regola del 25/10 sull'ora Gui
   valeva gia' nel DsHs.)
4. EURJPY 06/10/2026 (seme 177, fu yin, DS Gui Chou e HS Geng Shen in Kun, Bing Chen 54 contro): "Il DS e' autopunito dal suo stesso ramo,
   mentre l'ora Geng Shen al contrario e' compatta su Kun. Basta questo a capire chi vince. L'ora Bing genera Kun e favorisce chi e' intero la'
   dentro". qmdj.js giornoOraBase: DS e HS nello stesso palazzo, steli DIVERSI, ora intera e ramo del giorno che clasha/punisce un ramo del
   palazzo -> vince l'ora (QMDJ_STESSO_INTERO). generaIntero nelle ore.
5. USDJPY 11/03/2026 (DS e HS lo stesso Gui in Gen; Bing Chen 39 con): "TY genera ZF e Bing Chen semplicemente lo stimola". stimolaZF (ora
   completa di fronte allo ZF, TY che genera lo ZF). La regola dell'intero ristretta agli steli diversi per questa carta.
6. USDJPY 24/09/2026 (seme 158, Xin Mao 56 con): "Xin Mao hour punished the View door bridge helping the TY"; correzione: "No aspetta, Xin Mao
   si autoclasha. Xin sta in Gen e Aggressor (che contiene Mao) sta in Kun. L'autoclash rende il ponte di View inoperativo". colpiscePonteTY =
   autoclash sull'asse del ponte View (ZF -> ponte -> TY).
7. EURJPY 02/09/2026 (seme 185, Yi Mao 70 e Ji Wei 82 contro): "Kun non e' vuoto ... Kun e' attivato ben tre volte: 1. Il giorno Wu Yin auto
   clasha 2. L'ora Yi Mao clasha da Gen con Yi e Mao contenuto in Aggressor 3. L'ora Ji Wei. La forte attivazione di Kun sottrae energia allo ZF
   piu' di quanto il TY possa rifornire da Xun". drenaZF / drenaZFgiorno / drenaZFgiornoMese (palazzo che lo ZF genera).
8. EURJPY 30/10/2025 (Ren Yin 73 con): "Il TY e' vuoto e Ren Yin e' compatto con lo ZF". attivaCmdTYvuoto (segue).
9. GBPUSD 28/04/2025 (mese Chen, Ren Yin 27 con, giornata 146 con): "Doveva seguire ma Dui e' debole nel mese Chen e il Giorno Ding Mao lo
   colpisce da un forte Zhen. A finire la storia c'e' l'ora Ren Yin che rende lo ZF potente". attivaCmdTYdebole (TY debole nel mese o nella
   stagione E colpito dal ramo del giorno).
10. USDJPY 28/01/2026 (Bing Shen 83 contro): "L'ora Bing Shen, compatto su Kun con View clasha lo ZF che non riesce piu' a controllare il TY".
    clashaZFView (toglie sollecitaZF nella stessa ora).
11. EURJPY 03/07/2025 (Bing Wu 58 con, ZF Kan molto untimely d'estate): "nell'ora Bing Wu lo ZF si accende perche' Hero contiene il ramo Wu e
    'si porta appresso' Bing che si combina con Xin. Questo crea un legame forte che da' un push favorevole allo ZF per vincere".
    portaCombinaZF (+ Ctl con lo ZF che controlla il TY: 62% · 66% vinti in due ore, senza la condizione 45% · 50%).
12. GBPUSD 09/12/2025 (Bing Wu contro): "Lo ZF fa un autoclash con Wu contenuto dentro Hero nel palazzo opposto e Bing che da li' clasha e
    combina con Xin. Il TY e' vuoto ma il palazzo e' molto timely". colpisceZFopposto (+Ctl col TY che controlla lo ZF); tyTimelyForte: TY
    vuoto ma molto timely non conta come vuoto. La mia lettura (blocco d'inverno Zi-Wu) era SBAGLIATA: l'estensione del blocco a tutte le
    forme e' SPENTA (QMDJ_BIL_ORE_BLOCCO=true per riaccenderla).
13. GBPUSD 13/11/2025 (Jia Wu 26 e Ren Chen 48 contro): "ZF genera il TY. Ren Chen esiste in Gen in quanto contenuti nella porta Delusion (Ren
    e' anch'esso Jia Chen Ren)". Il TY debole conta solo se il giorno lo colpisce; oraNelTY (ramo dell'ora nella porta/stella del TY e stelo
    che porta lo stesso ramo, con lo ZF che genera il TY: non segue). NB: in Li c'era un clash interno -> non vuoto (la mia lettura "ZF vuoto"
    era sbagliata).
14. GBPUSD 25/11/2025 (fan yin totale, Ji Wei 44 e Xin You 34 contro, Ren Xu 46 con): "Wei e' contenuto dentro Rice in Gen, nello stesso palazzo
    c'e' lo stelo del giorno Wu e lo stelo dell'ora ... Xin You. Quindi e' questo Gen attivato tre volte ad impedire la vittoria dello ZF. Un
    recupero parziale lo vediamo con l'ora Ren Xu. Ren clasha Ji in Qian e pure Xu potenzia Qian che fa da ponte fra Gen e lo ZF".
    attivaNemicoZF / ponteNemicoZF nelle ore; in bilancia voce di GIORNATA "palazzo nemico attivato tre volte" (giorno + almeno 2 ore):
    679 · 573 giornate, non segue 54% · 49% -> traduzione ancora troppo larga, DA RESTRINGERE con altre carte.
- Altre decisioni: "Bisognerebbe aprire una posizione in quelle ore" (Edu vuole usare le ore segnate come ingresso); "Allora? Iniziamo con le
  modifiche del software o lasciamo tutto per aria?".

## IL SOFTWARE CHE DECIDE (trading/qmdj.js, copiato in storico-trading per la raccolta notturna)
- bilancia(): voce "ore della carta" (peso 1, verso della somma) con le forme dettate da Edu, ore 01-19 GMT, ognuna una volta. Elenco FOR in
  qmdj.js. Le forme "segue" non agiscono con lo ZF vuoto coi vuoti del giorno (zfVuotoGiorno) e nel fan yin totale (Edu, EURJPY 05/10:
  nell'ora dello schema il fan yin va all'opposto). Spegnimenti: QMDJ_BIL_ORE, QMDJ_BIL_ORE_ZFVUOTO, QMDJ_BIL_ORE_FANYIN, QMDJ_BIL_NEMICO3.
- Ultima misura (qmdj_lavoro/bil_ore_on_off.js, sei anni, giornate sopra 10 pip, prima del 2024 · dal 2024): senza ore 53,1% · 52,3% giusti,
  7.645 · 4.353 pip; con le ore (prima della voce "nemico tre volte") 52,7% · 53,3%, 7.338 · 7.142 pip; con la voce nemico 52,8% · 52,9%,
  7.419 · 6.888. Da stanotte la raccolta notturna usa questa bilancia (anche per il qimen all'EA quando Lio e' fermo).
- Gui Hai e "vince chi e' intero" cambiano anche ZFTY/DsHs.

## TRADE NELLE ORE (qmdj_lavoro/ore_trade.js; env BLOCCO, ZFV, FYT per le condizioni)
- Chiudere dopo due ore: tutte le forme insieme circa zero. Entrare all'ora e tenere fino alle 21 GMT rende con: eliminaCmd, attivaCmdTYvuoto,
  attivaCmdGeneraTY, attivaPonteTY, attivaPonteZF, clashaZFView, portaCombinaZFctl (pochi casi, 15-60 per forma).
- attivaCmdTYdebole: la giornata segue ma nelle due ore stesse il cross va spesso contro: la spinta arriva DOPO l'ora. Da guardare con una carta.
- PROPOSTO, NON FATTO: la raccolta notturna scrive ogni giorno le ore di queste forme come trade di prova nel registro (cross, ora, verso),
  senza EA. Edu non ha ancora detto si'/no (ha chiesto prima le carte che smentiscono).
- PROPOSTO, NON FATTO: mostrare nell'app, accanto al verdetto, le ore segnate con verso e motivo (qmdj_ore.js oggi non e' caricato da index.html).

## CARTE DA VEDERE (le forme delle ore che sbagliano di piu', dall'estate 2025; lista: /tmp/fallite.js, si ricostruisce da ore_trade.js)
- EURUSD 05/01/2026, seme 117, Wu Wu 11-13 portaCombinaZFctl, trade -33 (il ramo del mese Zi clasha Wu).
- AUDUSD 04/03/2026, seme 70, Jia Wu 11-13 attivaCmdTYdebole, trade -31.
- NZDUSD 02/09/2025, seme 59, Ji Wei 13-15 attivaPonteTY, trade -23.
- USDCAD 16/10/2025, seme 140, Jia Yin 03-05 attivaCmdGeneraTY, trade -23.
- GBPUSD 15/10/2026 Ding Wei portaCombinaZFctl -21; EURJPY 16/09/2026 Wu Wu attivaPonteZF -16; EURUSD 28/09/2026 Ding Chou clashaZFView -16.
- Prima di portarle: leggerle con TUTTE le regole (sopra e in memoria) e portare solo quelle che non si spiegano.
- Carte per le ore ancora in lista da S88/S89: EURJPY 07/09/2026 (Wu Chen 142 con, completoZF), USDCAD 07/10/2026 (Geng Wu 42 con, carta ore 4
  senza risposta), EURJPY 14/10/2026 (Jia Wu 47 con), GBPUSD 14/10/2026 (Yi Wei 49 contro).

## ARTEFATTI DI OGGI (una carta per pagina)
USDJPY 11/03/2026 8fb7f224-f371-430b-b368-cf9e491bf64a · USDJPY 24/09/2026 edd7d05f-b4eb-4135-a320-bed48a79d944 · EURJPY 02/09/2026
9eed948b-5ae6-41fa-b7b7-2b748fa7383c · EURJPY 30/10/2025 d27518fb-0a59-4819-9d9d-72f4c8994844 · GBPUSD 28/04/2025
289cde39-6abe-46a0-9f6a-1fb9ca090138 · USDJPY 28/01/2026 4ec2a110-6480-43ea-aac0-7e395aec4b86 · EURJPY 03/07/2025
78e6a85b-3ff7-4df4-9c68-0bd9b81c703b · GBPUSD 09/12/2025 d6afad8b-1c25-4dfb-a441-4d3e43ea6c07 · GBPUSD 13/11/2025
8b6116ce-a7b2-473a-bd70-9c3408b97ff2 · GBPUSD 25/11/2025 d197505e-1e77-4461-8676-99cfdcaccb21. Le carte USDCHF 01/10, USDJPY 21/12/2023,
GBPUSD 01/10, EURJPY 06/10 stanno nella pagina "Carte OAP" (slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44) con le letture di Edu.
I file HTML delle carte sono in storico-trading/carte_ore/: per aggiornare un artefatto si modifica il file e si ripubblica con publish_files (slug + base_version da get_artifact).

## SCRIPT NUOVI (storico-trading/qmdj_lavoro, pushati)
ponte_ore.js (CAMPO=<forma>: conto di una forma), guihai.js, stesso_intero.js, drena_zf.js, ore_bilancia.js, bil_ore_on_off.js, ore_trade.js,
nemico3.js.

## PUNTI APERTI
- Restringere "palazzo nemico attivato tre volte" con altre carte.
- attivaCmdTYdebole come ingresso: quando entrare (la spinta arriva dopo l'ora).
- Trade di prova nelle ore e ore nell'app: in attesa di Edu.
- Quelli di S89, S88, S87 (carta ore 4 USDCAD 07/10 senza risposta, fine del trend, Lio contro il trend sotto soglia, voce "fila").
