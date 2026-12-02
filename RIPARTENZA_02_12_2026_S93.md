# RIPARTENZA S93 — LE ORE DELLA CARTA VANNO ALL'EA (chat del 02/12/2026, sera)

Frase per la chat nuova: "Trading - leggi ripartenza S93."

PRIMA COSA, SENZA CHIEDERE: aggiungere alla sessione i repo edufengshui/storico-trading e edufengshui/trading con add_repo (accesso push),
clonarli, link /home/claude/qm -> storico-trading/qmdj_lavoro, base dei conti misura_vivo.js (vedi S90). Se add_repo viene rifiutato,
riprovare: in S93 storico-trading e' passato al quarto tentativo. La chiave (chiave.txt) NON serve: il proxy rifiuta comunque i repo non
aggiunti alla sessione. Leggere prima: questo file, poi S92, S91, S90.

## FATTO IN S93
- Tre forme larghe delle ore (autoclash del TY che genera lo ZF, ZF sollecitato, ZF che cede al TY): da giugno 2025 155, 135 e 110 ore,
  vinte 23%, 17%, 21% nella lista delle fallite. Sui sei anni sono a 49-52% comunque le si divida: per ore che drenano lo ZF dopo
  (qmdj_lavoro/larghe_drena.js), per verdetto della carta senza ore (larghe_carta.js), per autoclash diretto o portato (autoty_lato.js).
  Lette le carte: USDCAD 30/01/2026 e USDJPY/EURJPY 30/07/2026 (la carta diceva gia' non segue: l'ora sollecitata muove poco nella sua
  ora, poi la giornata va contro); carta guida EURJPY 29/09/2026: il "clash" di Edu e' l'opposizione dei palazzi (Zhen-Dui), non il clash dei
  Sei Emblemi (Ren=Chen, Xin=Wu). Nessuna condizione delle sue dottrine le separa: restano FUORI da bilancia e ingressi (come S92).
  Da portare a Edu solo con una carta che non si spiega.
- EA NELLE ORE (Edu: "Vorrei aprire le posizioni nelle ore indicate nelle carte OAP per tenerle fino alla fine"), in storico-trading, pushato:
  - qmdj_registro.js: oreDi() scrive in qmdj_live.json per ogni trade e ogni cross fermo le ore segnate (Q.oreCarta, 01-19 GMT);
    segnaliOre() le raccoglie.
  - raccolta_notturna.js: segnali.json ha il campo "ore" (cross, dir, ora_gmt, pilastro, forme). Le righe degli esiti con la 13a colonna "Ore"
    vanno in qmLive[data].ore_ea, non nel trade di Lio.
  - worker_index.js: dopo i trade le righe ORA;CROSS;VERSO;HH (l'EA vecchio le salta).
  - ea/LioEA.mq4 1.30: all'inizio di ogni ora segnata (finestra 30 minuti) apre 0,01 col commento "Ore", chiude alle 21; GiaFatto,
    ContaOggi e Seconda guardano solo i trade di Lio (E_Lio); esiti con 13a colonna Lio/Lio2/Ore. Parametri OreCarta, LottoOre, MinutiFinestraOre.
  - DA FARE DA EDU: incollare worker_index.js su Cloudflare e caricare LioEA 1.30 sul VPS (EA NON compilato qui: controllare che MetaEditor
    lo compili senza errori).

## PUNTI APERTI
- FATTO DA EDU il 02/12 sera: Worker incollato, LioEA 1.30 compilato (0 errori) e sincronizzato sul VPS (20:47 ora di Vienna). EA_KEY
  cambiata: la vecchia aveva una "&" che rompe l'indirizzo (il Worker riceveva solo meta' chiave -> 403). Ora solo lettere e numeri;
  dopo le 20:47 nessun "ERRORE chiave" nel diario del VPS. Edu ha chiuso a mano GBPUSD e USDCHF del 02/12.
- DA CONTROLLARE il 03/12: entrate delle 01:00 GMT e prime entrate delle ORE (diario del VPS, esiti_ea con 13a colonna).
- /stato-ea risponde sempre {"visto":false}: il segno di vita non arriva nel KV (binding SEEDS? TG_TOKEN non c'e' fra i segreti):
  l'avviso "EA fermo" probabilmente non ha mai funzionato. Da guardare.
- Contare dal vivo i trade delle ore (qmdj_live.json ore_ea) e mostrarli nell'app accanto al verdetto.
- EURJPY 14/10/2026 portata a Edu in S92, senza risposta (verso dell'ora Jia Wu, stessa carta di GBPUSD 14/10/2026).
- Tutti quelli di S92, S91, S90.
