# RIPARTENZA S92 — CARTE CHE SMENTISCONO LE FORME DELLE ORE, SEGUITO (chat del 02/12/2026, sera)

Frase per la chat nuova: "Trading - leggi ripartenza S92."

PRIMA COSA, SENZA CHIEDERE (Edu, 02/12/2026: "Uffa aggiungili tu"): aggiungere da soli alla sessione i repo edufengshui/storico-trading e
edufengshui/trading con add_repo (accesso push), clonarli, link /home/claude/qm, base dei conti misura_vivo.js (vedi S90). Poi riprendere:
le carte dove sbagliano le tre forme larghe delle ore (autoclash del TY, ZF sollecitato, ZF che cede), e dopo l'EA che entra nelle ore segnate.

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

## LETTURA DI EDU SU EURJPY 08/12/2025 (02/12/2026, 16:31) — e richiamo
Edu: "Non capisco perche' presenti la carta. Cosa non ti e' chiaro? Geng Yin attiva il palazzo Gen assorbendo il qi dal TY su Li che e' gia'
molto debole di suo e in piu' ha pure un clash interno. L'ora Xin Mao attiva ZF facendolo uscire dal vuoto."
-> La lettura di Claude su Xin Mao era giusta: andava cablata e basta, NON portata. Portare solo carte che non si spiegano.
CABLATO (trading/qmdj_ore.js, qmdj.js), ACCESO:
- riempieZFvuoto (ora del Commander compatta nello ZF vuoto coi vuoti del giorno e non untimely: esce dal vuoto, vota segue al posto di
  attivaCmdGeneraTY). QMDJ_ORE_RIEMPIE=false spegne.
- drenaTY (specchio di drenaZF: l'ora attiva un palazzo che il TY genera, TY untimely nel mese e con clash interno: segue; agisce anche con lo
  ZF vuoto). QMDJ_ORE_DRENATY=false spegne. Ore drenaTY sui sei anni: 337 · 348, da li' alle 21 +0,9 · +3,6 pip con il trend.
- Bilancia (bil_riempie_on_off.js, sopra 10 pip, prima del 2024 · dal 2024): spente 53,0% · 52,3%, 7.697 · 4.015 pip; accese 53,0% · 52,5%,
  7.619 · 4.548 pip. EURJPY 08/12/2025: LONG 3 a 2, giusta.

## LE ORE COME INGRESSO (Edu 02/12/2026: "Vorrei aprire le posizioni nelle ore indicate nelle carte OAP per tenerle fino alla fine")
- qmdj.js: oreCarta(c, trend) -> ore segnate (ora_gmt, pilastro, dir, forme) con gli stessi filtri della voce "ore della carta". FOR_ORE e
  TYVINCE_ORE portati fuori dalla bilancia (stesse forme). Misura: qmdj_lavoro/ore_ingresso.js (ingresso all'ora, uscita alle 21).
- Conto per forma: le forme vicine alle letture di Edu reggono (esce dal vuoto 10 ore +32 pip; Commander eliminato 29 +16; TY vuoto 21 +11;
  ponte ZF->TY 67 +10; View clasha 31 +8; ponte TY->ZF 73 +6). Quattro forme TROPPO LARGHE (detto a Edu, "Procedi"):
  autoTYgenera (USDCAD 10/11), sollecitaZF (EURJPY 29/09), portatoZF (USDJPY 30/07), rafforzaZF (EURJPY 09/12/2025).
- FATTO: rafforzaZF solo dopo un'ora ponte TY->ZF nella stessa giornata (parole di Edu; QMDJ_ORE_RAFFORZA_LARGA=true rimette la larga).
  Le altre tre: nessuna condizione delle carte di Edu le separa (stelo cielo/terra, tempo di TY e ZF, verdetto della carta senza ore): restano
  indicazioni ma NON votano nella bilancia e NON vanno alle ore d'ingresso (LARGHE_ORE in qmdj.js, QMDJ_ORE_LARGHE=true le rimette).
  Bilancia (bil_larghe_on_off.js): dentro 53,0% · 52,5%, 7.619 · 4.579 pip; fuori 53,3% · 52,0%, 9.228 · 3.864 pip.
  Ore d'ingresso: 2.086 · 1.918 trade, vinti 52,2% · 52,9%, +3,8 · +2,4 pip a trade (prima 1,3 · 1,5).
- DA FARE: leggere le carte dove le tre forme larghe sbagliano di piu' e restringerle. Poi EA: raccolta notturna (segnali.json "ore"),
  Worker (righe ORA;cross;dir;hh dopo i trade, l'EA vecchio le salta), LioEA 1.30 (0,01 all'ora segnata, chiude alle 21, commento "Ore",
  E_Lio per GiaFatto/ContaOggi/Seconda, 13a colonna negli esiti). Edu deve incollare il Worker su Cloudflare e caricare l'EA sul VPS.

## PUNTI APERTI
- Voce di bilancia "ZF tutto vuoto: non segue": quando il vuoto e' timely e arriva l'ora del Commander lo ZF esce dal vuoto (Edu); la voce
  resta, da rivedere con un'altra carta.
- EURJPY 14/10/2026 (seme 177, Bing Shen, yin 3; trend SHORT, 74 con; Jia Wu 47 con). CABLATO: oraNelTY non agisce nell'ora propria del
  Commander (forma 'identica'), dalla lettura di Edu del 28/10 su GBPUSD/USDCHF 14/10 (QMDJ_ORE_NELTY_CMD=false spegne). Bilancia della carta:
  da LONG 2 a 1 sbagliata a 2 a 2. Sei anni (bil_nelty_on_off.js): prima del 2024 uguale, dal 2024 4.579 pip invece di 4.548.
  PORTATA A EDU (artefatto e0a6a3b6-2a8b-4680-a4c2-992390f03a79, file carte_ore/EURJPY_2026-10-14.html), IN ATTESA: stessa carta di GBPUSD
  14/10/2026 (trend LONG, 68 contro); in Jia Wu scendono tutti e due (EURJPY 47 con il trend, GBPUSD 60 contro). Domanda: cosa decide il verso
  dell'ora Jia Wu in questa carta? Anche View in Dui ("il cross tende a salire") sbaglia su tutti e due.
- Ancora da leggere dalla lista: USDJPY 11/06/2026 (stimolaZF in Gui Si, 0 pip nell'ora; il crollo e' in Ding You 17-19, 51 contro, drenaZF),
  EURJPY 18/02/2026 (bilancia gia' giusta LONG 4 a 2; colpiscePonteTY in Gui Mao 15 con), EURJPY 03/07/2025 ora Xin Mao 05-07 (attivaPonteTY,
  -81 fino alle 21), EURUSD 30/03/2026, USDCAD 20/04/2026 (generaIntero).
- Tutti quelli di S91 (domanda sui voti separati dello ZFTY, conflitto Bing Wu EURJPY/GBPUSD 09/12/2025, drenaZFauto e bloccaZF neutri) e S90.
