# RIPARTENZA S89 — CARTE PER LE ORE, una alla volta (chat del 01-02/12/2026)

Leggere prima: questo file, poi RIPARTENZA_01_12_2026_S88.md (carte ore 6-7, letture di Edu) e S87 (avvio, base dei conti). La frase per la chat
nuova comincia con "Trading". Pagina "Carte OAP": slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44, versione aggiornata il 02/12 mattina.
AVVIO: chiedere chiave.txt se manca; aggiungere i due repo alla sessione (add_repo, accesso push) come ha chiesto Edu in S88 e S89: cosi' il push
passa. Clonare in /home/claude/storico-trading e /home/claude/trading; link /home/claude/qm -> storico-trading/qmdj_lavoro. Base dei conti:
dalla cartella storico-trading NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi> (3 minuti),
poi cp /tmp/dumpc.json /tmp/dump.json. Carta: node qmdj_lavoro/carta_dump.js CROSS data; disegno: node qmdj_lavoro/render.js data stelo ramo ju dun
(stelo e ramo dell'ora della carta); immagine: python3 carta_png.py index.html 1 uscita.png con finestra alta 3300. Candidate:
NODE_PATH=node_modules node qmdj_lavoro/ore_candidate.js 2026-08-01 (giornate sopra 10 pip con un'ora grande).
Tutto pushato; i dettagli sono in ESITI_GANN_FIBONACCI_SECONDA_ENTRATA_27_11_2026.md, in fondo.

## FATTO IN S89
1. CARTA ORE 8, EURJPY 15/10/2026 (Xin Chou 41 contro, non segue). LETTURA DI EDU: "Vedo il commander impegnato in una combinazione nel suo stesso
   palazzo, Xin Chou attiva il palazzo contrario Kun" (Ren sopra Ding in Qian = Ding-Ren legato; Chou clasha Wei e accende Kun, palazzo del TY).
   Cablato in trading/qmdj_ore.js come indicazione: cmdLegatoAttivaTY (+ cmdLegatoAttivaTYattivo, prova di Claude). Da sola neutra: 301 · 257
   ore, contro il trend 51% · 44%. Segna anche Ren Yin (4 pip). Detto a Edu.
2. CARTA ORE 9, EURJPY 29/09/2026 (Bing Shen 15-17 54 con, segue; Lio LONG sbagliato, bilancia SHORT 4 a 0 giusta). Specchio della carta 8: TY
   legato (Ding-Ren in Li), Bing Shen ora del DS completa in Kun che genera lo ZF. LETTURA DI EDU (02/12): "l'ora Bing Shen e' perfetta, Kun fa
   da ponte e genera lo ZF ancora di piu'". Cablato in qmdj_ore.js: attivaPonteZF (ora completa nel palazzo ponte TY -> P -> ZF), 52 · 41 ore,
   con il trend 46% · 56%: non stabile. Ren Chen (07-09, 32 con), EDU: "Ren dal palazzo Zhen che non e' vuoto a causa del
   Clash interno, clasha lo ZF su Dui ma poiche' lo ZF sta in un palazzo molto timely l'effetto e' di sollecitare lo ZF ancora di piu'".
   Cablato: sollecitaZF (504 · 550 ore, con il trend 47% · 51%, ora piu' forte 14% · 15%) e clash interno che riempie il vuoto anche nelle ore
   (palVuoto di qmdj_ore.js). Da rimisurare eliminaCmd e le altre indicazioni che usano palVuoto.
3. EURUSD 01/12/2026: HA SEGUITO (25 pip con il trend; giro solo al mattino, 42 contro alle 10 GMT, poi Xin Wei 23 e Ren Shen 24 con). La bilancia
   della notte SHORT 5 a 2 era giusta; con le regole del fan yin di S85 LONG 6 a 3 sbagliata.
   DECISIONE DI EDU (02/12): "Credo dobbiamo annullare la regola del fan yin, non ha resistito alla prova dei fatti". SPENTE in qmdj.js (due
   repo): pip fuori dai conti nel fan yin, possibile giro, niente parita' nel fan yin. Resta la vecchia voce da 1 punto del fan yin di stelle e steli.

## PROSSIME CARTE PER LE ORE (giornata sopra 10 pip, ora grande non segnata)
USDCHF 01/10/2026 (Ji Wei 13-15 51 contro), GBPUSD 01/10/2026 (Bing Chen 07-09 53 con), EURJPY 06/10/2026 (Bing Chen 07-09 54 contro; fu yin),
USDJPY 24/09/2026 (Xin Mao 05-07 56 con).

## PUNTI APERTI
Carta ore 4 (USDCAD 07/10, Geng Wu) ancora senza risposta.
- Quelli di S88, S87, S86, S85 (controlli del 02/12, fine del trend, Lio contro il trend sotto soglia, voce "fila", carte del 30/11) e prima.
