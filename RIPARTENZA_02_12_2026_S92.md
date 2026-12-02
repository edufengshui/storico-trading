# RIPARTENZA S92 — CARTE CHE SMENTISCONO LE FORME DELLE ORE, SEGUITO (chat del 02/12/2026, sera)

Frase per la chat nuova: "Trading - leggi ripartenza S92. Aggiungi alla sessione i repo storico-trading e trading per poter pushare. Poi andiamo
avanti con le carte che smentiscono le forme delle ore."

Leggere prima: questo file, poi RIPARTENZA_02_12_2026_S91.md e S90 (avvio, comandi, formato delle carte: UNA CARTA = UN ARTEFATTO).

## FATTO IN S92
- Lista delle ore fallite rifatta (fallite.js 2025-06-01 45). Lette senza portarle a Edu:
  - EURGBP 01/08/2025 (colpiscePonteTY "segue" in Xin Mao e Jia Wu, giornata 77 contro): la bilancia diceva gia' "non segue" 2 a 1, giusta. Nelle
    stesse ore c'e' drenaZF/drenaZFauto: il giorno Xin Chou e' compatto in Gen, palazzo di terra che lo ZF (Li) genera, e le ore Xin Mao e Jia Wu
    (= Xin) lo riattivano: e' la lettura di Edu di EURJPY 02/09/2026 (palazzo che lo ZF genera attivato piu' volte). Non e' una smentita.
- CARTA PORTATA: EURJPY 08/12/2025 (seme 180, Ji Hai, yin 4; trend LONG, 66 con; Xin Mao 05-07 27 con). Il software segnava Xin Mao
  "Commander attivo genera il TY: non segue" (attivaCmdGeneraTY) e la bilancia SHORT 3 a 2, sbagliata. Artefatto
  66ad84ce-faa8-4b0b-9227-9dee8ead2a84 (file carte_ore/EURJPY_2025-12-08.html, generatore carte_ore/build_EURJPY_2025-12-08.py).
  LETTURA DI CLAUDE, DA VALIDARE: ZF in Zhen tutto vuoto coi vuoti del giorno (Yin Mao) ma timely nel mese Zi; l'ora Xin Mao porta il ramo vuoto,
  riempie il vuoto, il Commander diventa reale e spinge col trend; il TY in Li e' debolissimo (mese Zi lo clasha, clash interno Ji-Ren).
  Appoggi nelle parole di Edu: 11/10 (vuoto timely esce dal vuoto, untimely mai), 29/10 USDJPY 10/09 (ZF vuoto e untimely: alla sua ora parte
  contro il trend), USDJPY 21/12/2023 (acqua fortissima, TY debole).
- NEL SOFTWARE (trading/qmdj_ore.js e qmdj.js, copia in storico-trading): indicazione riempieZFvuoto (ora del Commander compatta nello ZF che
  genera il TY, ZF vuoto coi vuoti del giorno e non untimely). PROVA DI CLAUDE, SPENTA: QMDJ_ORE_RIEMPIE=true la fa votare "segue" al posto di
  attivaCmdGeneraTY (anche con lo ZF vuoto). Accesa: EURJPY 08/12/2025 passa a LONG 3 a 2 giusta; sei anni (qmdj_lavoro/bil_riempie_on_off.js)
  prima del 2024 identico, dal 2024 4.169 pip invece di 4.015. Casi: 8 giornate sopra 10 pip, 7 seguono (gemelle: GBPUSD 20/12/2021 e
  EURJPY 15/12/2022, mese Zi, ZF Xun, TY Li; contraria EURUSD 16/10/2025). Il TY clashato dal mese DA SOLO non distingue (ZF non vuoto: 4 ore su 4
  contro il trend, come dice la forma di Edu).

## PUNTI APERTI
- IN ATTESA DI EDU: lettura di EURJPY 08/12/2025; se la conferma, accendere QMDJ_ORE_RIEMPIE di default e rivedere la voce "ZF tutto vuoto: non
  segue" quando il vuoto e' timely e arriva la sua ora.
- EURJPY 14/10/2026 (oraNelTY "non segue" in Jia Wu, 47 CON; bilancia LONG 2 a 1 sbagliata): Jia Wu = Xin, e Xin sta nel cielo di Kun col
  Commander, Wu e' nella stella Hero in Kun: e' la forma letta da Edu il 28/10 su GBPUSD e USDCHF 14/10/2026 (Jia sotto Xin col Commander, Wu in
  Hero: il trend accelera). Il software non la segna cosi' e segna invece oraNelTY: DA CABLARE (Jia come stelo nascosto + ramo portato dalla
  stella nello ZF) e poi vedere perche' GBPUSD lo stesso giorno accelera nel "non segue" e EURJPY nel "segue".
- Ancora da leggere dalla lista: USDJPY 11/06/2026 (stimolaZF in Gui Si, 0 pip nell'ora; il crollo e' in Ding You 17-19, 51 contro, drenaZF),
  EURJPY 18/02/2026 (bilancia gia' giusta LONG 4 a 2; colpiscePonteTY in Gui Mao 15 con), EURJPY 03/07/2025 ora Xin Mao 05-07 (attivaPonteTY,
  -81 fino alle 21), EURUSD 30/03/2026, USDCAD 20/04/2026 (generaIntero).
- Tutti quelli di S91 (domanda sui voti separati dello ZFTY, conflitto Bing Wu EURJPY/GBPUSD 09/12/2025, drenaZFauto e bloccaZF neutri) e S90.
