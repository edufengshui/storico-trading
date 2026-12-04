# RIPARTENZA S97 — SOLO VUOTI DEL GIORNO, SEME E VIEW VUOTI, CAVALLO NEL DISEGNO, EA FERMO PER L'AUTOTRADING (chat 03-04/12/2026)

Frase per la chat nuova: "Trading - leggi ripartenza S97."

PRIMA COSA, SENZA CHIEDERE: add_repo di edufengshui/storico-trading e edufengshui/trading (accesso push), clonarli, link
/home/claude/qm -> storico-trading/qmdj_lavoro, base dei conti misura_vivo.js (NODE_PATH=node_modules ORARIO=full1h.json
DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi>, poi cp /tmp/dumpc.json /tmp/dump.json; lanciarlo in primo piano con
timeout lungo, in background con & muore). Carte: copiare storico-trading/carte_ore/build_USDJPY_2024-02-13.py, disegno
node qmdj_lavoro/render.js data stelo ramo ju dun RAMO_DEL_GIORNO (sesto argomento nuovo: mette il cavallo postale sul bordo).
UNA CARTA = UN ARTEFATTO. Leggere prima: questo file, poi S96, S95, S90. Push: in S97 e' passato da solo.

## ATTENZIONE: I VUOTI SI CONTANO GIUSTI
In S97 ho sbagliato i vuoti di USDJPY 13/02/2024 (giorno Bing Wu: ho scritto Chen Si, giusti Yin Mao) ed Edu ha letto la carta sul mio
errore. Il giorno Bing Wu sta nella decade di Jia Chen. Prendere i vuoti SOLO dal software (vuotiDi), mai a mente; la riga "voids" del
disegno (render.js) qui era giusta.

## EA SUL VPS — PROCEDURA OBBLIGATORIA (Edu 04/12: "Pero' non puoi dimenticarti")
L'EA gira sul VPS MetaQuotes (VPS London LD6, dentro MT4 sul portatile di Edu). La sincronizzazione porta sul VPS anche lo stato
dell'AutoTrading: il 03/12 l'ho fatta fare con l'AutoTrading spento e il 04/12 l'EA non e' entrato. Ogni aggiornamento dell'EA:
1) AutoTrading VERDE sul portatile; 2) clic destro su VPS London LD6 1 -> Sincronizza esperti, indicatori; 3) AutoTrading ROSSO sul
portatile; 4) diario del VPS (Esperti): niente "AutoTrading spento". L'EA chiude alle 21 GMT SOLO i suoi trade (magic): quelli aperti a
mano Edu li chiude a mano.

## FATTO IN S97
1. Worker incollato su Cloudflare, LioEA 1.31 compilato (0 errori) e sincronizzato sul VPS (ma con AutoTrading spento, vedi sopra).
   04/12: Edu ha aperto a mano i 5 trade (EURUSD, GBPUSD, AUDUSD, NZDUSD SHORT; USDJPY LONG), tutti positivi la mattina. NON SAPPIAMO
   se ha rifatto la sincronizzazione con l'AutoTrading verde: CHIEDERGLIELO SUBITO.
2. VUOTI: Edu (03/12) "si devono togliere i vuoti dell'ora e lasciare solo quelli del giorno". Tutto il motore ora usa i vuoti del
   giorno (vuotiCarta default 'giorno', vuotoP in qmdj_ore.js, cavallo). QMDJ_VUOTI='ora' rimette i vecchi. Controllo sei anni sopra 10
   pip: 4.955 · 3.493 (prima 6.747 · 3.520). Solo controllo, accesa.
3. Edu (03/12, su USDJPY 13/02/2024, letto coi miei vuoti sbagliati): "Il seme e la porta View sono vuoti quindi non possono clashare lo
   ZF, nel frattempo il CP genera ZF". CABLATO, ACCESO: ramo del seme nei vuoti del giorno -> voce dell'ora del seme tace
   (QMDJ_BIL_SEME_VUOTO); View in palazzo vuoto non clasha, nella ZFTY/DsHs e nell'ora clashaZFView (QMDJ_VIEW_VUOTA). Su quella carta
   non agisce (Xun e' pieno). Non ancora misurato.
4. Cavallo postale disegnato sul bordo esterno della carta accanto al suo ramo (render.js, richiesta di Edu con l'esempio della sua app).
5. Statistica dal vivo (qmdj_live dal 24/11 al 03/12): qimen contro Lio 6 casi, 3 giusti, -134 pip per il qimen; d'accordo 15 trade,
   8 vinti, -73. Edu: "Sembra che il qimen stia dando seriamente una mano ... continuiamo a migliorare il qimen". Proposto (senza
   risposta): conto a parte dei trade decisi dal qimen (qimen-forza, qimen solo).

## CARTE
- USDJPY 13/02/2024 (artefatto d24daabd-b07d-42ac-a257-07fd0e222379, carte_ore/USDJPY_2024-02-13.html): trend LONG, 137 con, bilancia
  SHORT 6 a 3. Dato USA 13:30 GMT, Yi Wei 122 con. ZF Qian untimely, TY Xun timely, seme Ren Chen compatto nel TY di fronte allo ZF,
  cavallo Shen in Kun genera lo ZF, Li (controlla lo ZF) con porta Death, Tai Sui sotto Ren nella terra di Qian. DOMANDA APERTA A EDU:
  "con Xun pieno e timely, cosa ferma il seme Ren Chen e fa vincere lo ZF?"
- Prossima, letta in parte: USDJPY 10/04/2024 (seme 151, Wu Wu, yang 1; dato USA; trend LONG 122 con; bilancia SHORT 3 a 1). ZF in Kan
  (con ZS, Heart, Open, Gui sopra Wu = combinazione) untimely e in tomba nel mese Chen; TY in Gen (Grass, Rest, Wu sopra Bing) timely, il
  TY controlla lo ZF; View in Kun clasha il TY; cavallo Si in Xun col ramo vuoto. Ora del colpo Wu Wu 54 con (Wu = stelo del mese).
  Stesso schema di 13/02/2024: TY piu' pesante, il mercato segue lo ZF all'ora del dato. Poi: EURJPY 2025-07-03, USDJPY 2024-12-18,
  EURJPY 2026-01-13 (node qmdj_lavoro/seme_qid_sbaglia.js 'ora del seme' 100).

## PUNTI APERTI
- Chiedere a Edu se ha rifatto la sincronizzazione del VPS con AutoTrading verde (altrimenti l'EA resta fermo).
- Esiti di NZDUSD e GBPUSD 03/12 (Yi Wei e Jia Wu) da mettere nelle due carte.
- Misurare le voci S97 (seme vuoto, View vuota) e rileggere le carte toccate dal cambio dei vuoti.
- Quelli di S96 e S95.
